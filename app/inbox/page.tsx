import type { Metadata } from "next";
import { Inbox } from "@/components/chat/Inbox";

export const metadata: Metadata = {
  title: "Team Inbox | SinoVorex",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};
export default function InboxPage() {
  return <Inbox />;
}
