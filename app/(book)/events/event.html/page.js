import LegacyPage from "@/components/LegacyPage";
import "@/styles/pages/events-event.css";

export const metadata = {
  title: "Event - GOGOCamping",
  description: "GOGOCamping event – dates, price and booking.",
};

export default function Page() {
  return <LegacyPage file="events-event.html" />;
}
