import LegacyPage from "@/components/LegacyPage";
import SiteNav from "@/components/SiteNav";
import "@/styles/pages/blogs-kullar-kugai.css";

export const metadata = {
  title: "Kullar Kugai – GOGOCamping Field Notes",
  description: "Kullar Kugai – the small rock caves of the Jawadhu Hills near Polur, and the trek to reach them.",
};

export default function Page() {
  return (
    <>
      <SiteNav variant="solid" current="blogs" />
      <LegacyPage file="blogs-kullar-kugai.html" />
    </>
  );
}
