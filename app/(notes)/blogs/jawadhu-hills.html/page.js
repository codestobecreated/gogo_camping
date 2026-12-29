import LegacyPage from "@/components/LegacyPage";
import SiteNav from "@/components/SiteNav";
import "@/styles/pages/blogs-jawadhu-hills.css";

export const metadata = {
  title: "When the Hills Take Flight: The Fascinating Butterfly Migration of Jawadhu Hills – GOGOCamping",
  description: "Every year, nature sets millions of tiny travellers in motion. And sometimes, the Jawadhu Hills become part of their remarkable journey.",
};

export default function Page() {
  return (
    <>
      <SiteNav variant="solid" current="blogs" />
      <LegacyPage file="blogs-jawadhu-hills.html" />
    </>
  );
}
