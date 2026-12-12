import LegacyPage from "@/components/LegacyPage";
import "@/styles/pages/rental-cms-events.css";

export const metadata = {
  title: "Events Manager - GOGOCamping Admin",
  robots: { index: false },
};

export default function Page() {
  return <LegacyPage file="rental-cms-events.html" />;
}
