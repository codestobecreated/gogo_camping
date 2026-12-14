import LegacyPage from "@/components/LegacyPage";
import SiteNav from "@/components/SiteNav";
import "@/styles/pages/rental.css";

export const metadata = {
  title: "4 Person Camping Tent - GOGOCamping | India's First Astronomy Camping Site",
  description: "Spacious, durable and easy to set up 4 Person Camping Tent - perfect for family trips, weekend getaways and outdoor adventures. Book now on GOGOCamping.",
};

export default function Page() {
  return (
    <>
      <SiteNav variant="solid" />
      <LegacyPage file="rental.html" />
    </>
  );
}
