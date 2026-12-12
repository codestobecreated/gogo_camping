import LegacyPage from "@/components/LegacyPage";
import "@/styles/pages/rental-cms-legacy.css";

export const metadata = {
  title: "CMS Admin Dashboard & Analytics - GOGOCamping",
  description: "Admin CMS Dashboard and Analytics for GOGOCamping bookings, revenue tracking, gear inventory and customer details.",
};

export default function Page() {
  return <LegacyPage file="rental-cms-legacy.html" />;
}
