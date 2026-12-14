import LegacyPage from "@/components/LegacyPage";
import SiteNav from "@/components/SiteNav";
import "@/styles/pages/events-event.css";

export const metadata = {
  title: "Event - GOGOCamping",
  description: "GOGOCamping event – dates, price and booking.",
};

export default function Page() {
  return (
    <>
      <SiteNav variant="solid" />
      <LegacyPage file="events-event.html" />
    </>
  );
}
