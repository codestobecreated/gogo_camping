import LegacyPage from "@/components/LegacyPage";
import SiteNav from "@/components/SiteNav";
import "@/styles/pages/blogs-jawadhu-hills.css";

export const metadata = {
  title: "Jawadhu Hills – GOGOCamping Field Notes",
  description: "Jawadhu Hills – forest roads, dark skies and around 87 types of butterflies after the monsoon.",
};

export default function Page() {
  return (
    <>
      <SiteNav variant="solid" current="blogs" />
      <LegacyPage file="blogs-jawadhu-hills.html" />
    </>
  );
}
