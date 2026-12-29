import LegacyPage from "@/components/LegacyPage";
import "@/styles/pages/rental-cms.css";
import "@/styles/site-nav.css";
import "@/styles/admin-nav.css";

export const metadata = {
  title: "CMS Admin Dashboard & Analytics - GOGOCamping",
  description: "Admin CMS Dashboard and Analytics for GOGOCamping bookings, revenue tracking, gear inventory and customer details.",
};

export default function Page() {
  return <LegacyPage file="rental-cms.html" />;
}
