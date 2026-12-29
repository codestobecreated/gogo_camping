import LegacyPage from "@/components/LegacyPage";
import "@/styles/pages/rental-cms-leads.css";
import "@/styles/site-nav.css";
import "@/styles/admin-nav.css";

export const metadata = {
  title: "Leads - GOGOCamping Admin",
  robots: { index: false },
};

export default function Page() {
  return <LegacyPage file="rental-cms-leads.html" />;
}
