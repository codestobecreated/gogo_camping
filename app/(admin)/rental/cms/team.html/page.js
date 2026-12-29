import LegacyPage from "@/components/LegacyPage";
import "@/styles/pages/rental-cms-team.css";
import "@/styles/site-nav.css";
import "@/styles/admin-nav.css";

export const metadata = {
  title: "Team & Access - GOGOCamping Admin",
  robots: { index: false },
};

export default function Page() {
  return <LegacyPage file="rental-cms-team.html" />;
}
