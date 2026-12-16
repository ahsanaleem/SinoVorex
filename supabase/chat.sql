-- Run once in the Supabase SQL editor. Chat data is accessible only through server routes.
create table public.chat_conversations (
  id uuid primary key default gen_random_uuid(),
  channel text not null check (channel in ('web', 'whatsapp')),
  external_key text not null,
  name text not null default 'Visitor',
  contact text not null default '',
  status text not null default 'open' check (status in ('open', 'closed')),
  bot_enabled boolean not null default true,
  last_inbound_at timestamptz,
  updated_at timestamptz not null default now(),
  unique(channel, external_key)
);
create table public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.chat_conversations(id) on delete cascade,
  author text not null check (author in ('visitor', 'agent', 'bot')),
  body text not null check (length(body) between 1 and 4000),
  external_id text unique,
  request_key text unique,
  delivery text not null default 'received' check (delivery in ('received', 'pending', 'sending', 'sent', 'delivered', 'read', 'failed', 'unknown')),
  error text,
  created_at timestamptz not null default now(),
  claimed_at timestamptz
);
create index chat_messages_conversation on public.chat_messages(conversation_id, created_at);
create index chat_messages_pending on public.chat_messages(delivery) where delivery in ('pending', 'sending');
create table public.chat_settings (
  id integer primary key check (id = 1),
  enabled boolean not null default true,
  welcome text not null,
  pricing text not null,
  shipping text not null,
  moq text not null,
  handoff text not null
);
insert into public.chat_settings values (1, true,
  'Thanks for contacting SinoVorex. This is an automatic reply. Please share your product or service, quantity, destination and deadline. Our team replies within 24 hours. Type human to request a team member.',
  'Our sourcing commission depends on the product and order size. We confirm the fee and scope in writing before work starts. Please share your product, quantity and destination for a quote.',
  'We coordinate sea, air and rail freight with partner forwarders. Please share your destination, product, quantity and required delivery date so our team can check suitable options.',
  'Minimum quantities depend on the factory and product. Tell us your product and preferred quantity, and our team will check suitable suppliers.',
  'Your request has been passed to our team. Automatic replies are paused for this conversation. We reply within 24 hours.');
create table public.chat_rate_limits (key text primary key, hits integer not null, expires_at timestamptz not null);

alter table public.chat_conversations enable row level security;
alter table public.chat_messages enable row level security;
alter table public.chat_settings enable row level security;
alter table public.chat_rate_limits enable row level security;
revoke all on public.chat_conversations, public.chat_messages, public.chat_settings, public.chat_rate_limits from anon, authenticated;
grant all on public.chat_conversations, public.chat_messages, public.chat_settings, public.chat_rate_limits to service_role;

create function public.chat_rate_limit(p_key text, p_limit integer, p_seconds integer)
returns boolean language plpgsql set search_path = public as $$
declare n integer;
begin
  delete from chat_rate_limits where expires_at < now();
  insert into chat_rate_limits values (p_key, 1, now() + make_interval(secs => p_seconds))
  on conflict (key) do update set hits = chat_rate_limits.hits + 1 returning hits into n;
  return n <= p_limit;
end $$;

-- One transaction saves inbound messages and automatic replies. Webhook/client retries are deduplicated.
create function public.chat_receive(p_channel text, p_key text, p_name text, p_contact text,
  p_body text, p_request text, p_at timestamptz)
returns uuid language plpgsql set search_path = public as $$
declare c chat_conversations; s chat_settings; message_id uuid; reply text; first_message boolean;
begin
  insert into chat_conversations(channel, external_key, name, contact)
    values(p_channel, p_key, p_name, p_contact) on conflict(channel, external_key) do nothing;
  select * into c from chat_conversations where channel = p_channel and external_key = p_key for update;
  insert into chat_messages(conversation_id, author, body, request_key, created_at)
    values(c.id, 'visitor', p_body, p_request, least(p_at, now())) on conflict(request_key) do nothing returning id into message_id;
  if message_id is null then return c.id; end if;
  first_message := c.last_inbound_at is null;
  update chat_conversations set last_inbound_at = greatest(coalesce(last_inbound_at, least(p_at, now())), least(p_at, now())),
    updated_at = now(), status = 'open' where id = c.id;
  select * into s from chat_settings where id = 1;
  if lower(p_body) ~ '\m(human|agent|person|stop)\M' then
    update chat_conversations set bot_enabled = false where id = c.id;
    update chat_messages set delivery = 'failed', error = 'Automatic reply cancelled after human handoff.'
      where conversation_id = c.id and author = 'bot' and delivery = 'pending';
    if c.bot_enabled then reply := s.handoff; end if;
  elsif s.enabled and c.bot_enabled then
    if lower(p_body) ~ '\m(price|pricing|cost|fee|fees|quote)\M' then reply := s.pricing;
    elsif lower(p_body) ~ '\m(ship|shipping|freight|delivery)\M' then reply := s.shipping;
    elsif lower(p_body) ~ '\m(moq|minimum)\M' then reply := s.moq;
    elsif first_message then reply := s.welcome;
    end if;
  end if;
  if reply is not null and length(reply) > 0 then
    insert into chat_messages(conversation_id, author, body, request_key, delivery)
      values(c.id, 'bot', reply, 'bot:' || p_request, case when p_channel = 'web' then 'sent' else 'pending' end);
  end if;
  return c.id;
end $$;

create function public.chat_reply(p_conversation uuid, p_body text, p_request text)
returns uuid language plpgsql set search_path = public as $$
declare c chat_conversations; message_id uuid;
begin
  select * into c from chat_conversations where id = p_conversation for update;
  if c.id is null then raise exception 'Conversation not found'; end if;
  select id into message_id from chat_messages where request_key = p_request and conversation_id = c.id;
  if message_id is not null then return message_id; end if;
  if c.channel = 'whatsapp' and (c.last_inbound_at is null or c.last_inbound_at < now() - interval '24 hours') then
    raise exception 'WhatsApp reply window expired. Wait for the customer to send a new message.';
  end if;
  update chat_messages set delivery = 'failed', error = 'Automatic reply cancelled because a team member replied.'
    where conversation_id = c.id and author = 'bot' and delivery = 'pending';
  insert into chat_messages(conversation_id, author, body, request_key, delivery)
    values(c.id, 'agent', p_body, p_request, case when c.channel = 'web' then 'sent' else 'pending' end) returning id into message_id;
  update chat_conversations set bot_enabled = false, status = 'open', updated_at = now() where id = c.id;
  return message_id;
end $$;

create function public.chat_update(p_conversation uuid, p_bot boolean, p_status text)
returns void language plpgsql set search_path = public as $$
begin
  perform 1 from chat_conversations where id = p_conversation for update;
  update chat_conversations set bot_enabled = coalesce(p_bot, bot_enabled),
    status = coalesce(p_status, status) where id = p_conversation;
  if p_bot = false then
    update chat_messages set delivery = 'failed', error = 'Automatic reply cancelled because the bot was paused.'
      where conversation_id = p_conversation and author = 'bot' and delivery = 'pending';
  end if;
end $$;

-- Claims prevent concurrent webhook/worker requests from sending a message twice.
create function public.chat_claim(p_conversation uuid default null)
returns setof public.chat_messages language plpgsql set search_path = public as $$
begin
  update chat_messages set delivery = 'unknown', error = 'Send interrupted. Check WhatsApp delivery before sending again.'
    where delivery = 'sending' and claimed_at < now() - interval '2 minutes';
  return query update chat_messages set delivery = 'sending', claimed_at = now()
    where id in (select m.id from chat_messages m where m.delivery = 'pending'
      and (p_conversation is null or m.conversation_id = p_conversation)
      order by m.created_at limit 3 for update skip locked) returning *;
end $$;

create function public.chat_delivery(p_external text, p_message uuid, p_status text)
returns void language plpgsql set search_path = public as $$
begin
  if p_status not in ('sent', 'delivered', 'read', 'failed') then return; end if;
  update chat_messages set external_id = coalesce(external_id, p_external), delivery = p_status,
    error = case when p_status = 'failed' then 'WhatsApp reported delivery failure.' else null end
    where (external_id = p_external or id = p_message) and author <> 'visitor'
    and delivery <> 'read'
    and not (delivery = 'delivered' and p_status in ('sent', 'failed'))
    and not (delivery = 'failed' and p_status = 'sent');
end $$;

revoke execute on function public.chat_rate_limit(text,integer,integer), public.chat_receive(text,text,text,text,text,text,timestamptz),
  public.chat_reply(uuid,text,text), public.chat_update(uuid,boolean,text), public.chat_claim(uuid), public.chat_delivery(text,uuid,text) from public, anon, authenticated;
grant execute on function public.chat_rate_limit(text,integer,integer), public.chat_receive(text,text,text,text,text,text,timestamptz),
  public.chat_reply(uuid,text,text), public.chat_update(uuid,boolean,text), public.chat_claim(uuid), public.chat_delivery(text,uuid,text) to service_role;
