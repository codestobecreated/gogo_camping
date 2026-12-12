import LegacyPage from "@/components/LegacyPage";
import "@/styles/pages/blogs-write.css";

export const metadata = {
  title: "Write a Field Note – GOGOCamping",
  description: "Share your GOGOCamping experience in the pocket notebook.",
};

export default function Page() {
  return <LegacyPage file="blogs-write.html" />;
}
