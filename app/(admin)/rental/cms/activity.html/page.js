import LegacyPage from "@/components/LegacyPage";
import "@/styles/pages/rental-cms-activity.css";
import "@/styles/site-nav.css";
import "@/styles/admin-nav.css";

export const metadata = {
  title: "Activity - GOGOCamping Admin",
  robots: { index: false },
};

export default function Page() {
  return <LegacyPage file="rental-cms-activity.html" />;
}
