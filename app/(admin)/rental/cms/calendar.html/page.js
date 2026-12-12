import LegacyPage from "@/components/LegacyPage";
import "@/styles/pages/rental-cms-calendar.css";

export const metadata = {
  title: "Calendar Control - GOGOCamping Admin",
  robots: { index: false },
};

export default function Page() {
  return <LegacyPage file="rental-cms-calendar.html" />;
}
