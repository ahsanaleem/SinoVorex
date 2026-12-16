-- Run after chat.sql in a disposable database. All test records are rolled back.
begin;
do $$
declare c uuid; w uuid; m uuid; n integer;
begin
  c := public.chat_receive('web', 'qa-web', 'QA visitor', 'qa@example.invalid', 'Hello', 'qa-first', now());
  perform public.chat_receive('web', 'qa-web', 'QA visitor', '', 'Hello', 'qa-first', now());
  select count(*) into n from public.chat_messages where conversation_id = c;
  if n <> 2 then raise exception 'First message and retry must create one inbound and one greeting'; end if;

  perform public.chat_receive('web', 'qa-web', 'QA visitor', '', 'What are your fees?', 'qa-fees', now());
  if not exists(select 1 from public.chat_messages where conversation_id = c and author = 'bot' and body like 'Our sourcing commission%') then
    raise exception 'Pricing automation missing';
  end if;
  perform public.chat_receive('web', 'qa-web', 'QA visitor', '', 'human', 'qa-human', now());
  select count(*) into n from public.chat_messages where conversation_id = c and author = 'bot';
  perform public.chat_receive('web', 'qa-web', 'QA visitor', '', 'shipping', 'qa-after-human', now());
  if (select count(*) from public.chat_messages where conversation_id = c and author = 'bot') <> n then
    raise exception 'Bot must stop after handoff';
  end if;
  m := public.chat_reply(c, 'A team member can help.', 'qa-agent');
  if public.chat_reply(c, 'A team member can help.', 'qa-agent') <> m then raise exception 'Staff retry was not deduplicated'; end if;
  if (select delivery from public.chat_messages where id = m) <> 'sent' then raise exception 'Website reply should be available immediately'; end if;

  w := public.chat_receive('whatsapp', '15550000001', 'QA WhatsApp', '', 'Hello', 'qa-wa-first', now());
  select count(*) into n from public.chat_claim(w);
  if n <> 1 then raise exception 'WhatsApp greeting should enter the outbox'; end if;
  select count(*) into n from public.chat_claim(w);
  if n <> 0 then raise exception 'An outbox message must be claimed once'; end if;
  select id into m from public.chat_messages where conversation_id = w and author = 'bot';
  perform public.chat_delivery('qa-meta-id', m, 'read');
  perform public.chat_delivery('qa-meta-id', m, 'sent');
  if (select delivery from public.chat_messages where id = m) <> 'read' then raise exception 'Delivery status must not regress'; end if;
  m := public.chat_reply(w, 'QA response', 'qa-wa-agent');
  perform public.chat_delivery('qa-failed-meta-id', m, 'failed');
  perform public.chat_delivery('qa-failed-meta-id', m, 'sent');
  if (select delivery from public.chat_messages where id = m) <> 'failed' then raise exception 'An API acknowledgement must not overwrite a delivery failure'; end if;
  update public.chat_conversations set last_inbound_at = now() - interval '25 hours' where id = w;
  begin
    perform public.chat_reply(w, 'Expired reply', 'qa-expired');
    raise exception 'Expiry guard did not run';
  exception when others then
    if sqlerrm not like 'WhatsApp reply window expired.%' then raise; end if;
  end;
  w := public.chat_receive('whatsapp', '15550000002', 'QA queued', '', 'Hello', 'qa-wa-queued', now());
  perform public.chat_update(w, false, null);
  if exists(select 1 from public.chat_messages where conversation_id = w and author = 'bot' and delivery = 'pending') then
    raise exception 'Pausing automation must cancel queued bot replies';
  end if;
  w := public.chat_receive('whatsapp', '15550000003', 'QA takeover', '', 'Hello', 'qa-wa-takeover', now());
  perform public.chat_reply(w, 'A team member is here.', 'qa-takeover-reply');
  if exists(select 1 from public.chat_messages where conversation_id = w and author = 'bot' and delivery = 'pending') then
    raise exception 'Staff takeover must cancel queued bot replies';
  end if;
  if public.chat_rate_limit('qa-rate', 1, 60) <> true or public.chat_rate_limit('qa-rate', 1, 60) <> false then raise exception 'Rate limit failed'; end if;
  if has_table_privilege('anon', 'public.chat_messages', 'select') then raise exception 'Anonymous message access enabled'; end if;
  if has_function_privilege('anon', 'public.chat_receive(text,text,text,text,text,text,timestamptz)', 'execute') then raise exception 'Anonymous RPC access enabled'; end if;
end $$;
rollback;
