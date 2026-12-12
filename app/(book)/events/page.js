import LegacyPage from "@/components/LegacyPage";
import "@/styles/pages/events.css";

export const metadata = {
  title: "Events & Activities - GOGOCamping",
  description: "Pick the events and activities you'd like to join at GOGOCamping – astronomy nights, biker weekends and more.",
};

export default function Page() {
  return <LegacyPage file="events.html" />;
}
