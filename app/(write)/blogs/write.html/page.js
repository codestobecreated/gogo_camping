import LegacyPage from "@/components/LegacyPage";
import SiteNav from "@/components/SiteNav";
import "@/styles/pages/blogs-write.css";

export const metadata = {
  title: "Write a Field Note – GOGOCamping",
  description: "Share your GOGOCamping experience in the pocket notebook.",
};

export default function Page() {
  return (
    <>
      <SiteNav variant="solid" current="blogs" />
      <LegacyPage file="blogs-write.html" />
    </>
  );
}
