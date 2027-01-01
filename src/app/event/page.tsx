import type { Metadata } from "next";
import { AgendaSection } from "@/components/home/AgendaSection";

export const metadata: Metadata = {
  title: "Agenda & Event — BojonegoroDev",
  description:
    "Jadwal kopdar, workshop teknis, sharing session, serta pendaftaran RSVP dan Call for Speakers BojonegoroDev.",
};

export default function EventPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAFAFA] dark:bg-[#070B14]">
      <AgendaSection />
    </div>
  );
}
