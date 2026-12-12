import LegacyPage from "@/components/LegacyPage";
import "@/styles/pages/rental-id-upload.css";

export const metadata = {
  title: "Upload Aadhaar - GOGOCamping",
  description: "Upload your Aadhaar card photo for campsite entry at GOGOCamping.",
  robots: { index: false },
};

export default function Page() {
  return <LegacyPage file="rental-id-upload.html" />;
}
