import LegacyPage from "@/components/LegacyPage";
import SiteNav from "@/components/SiteNav";
import "@/styles/pages/blogs-kullar-kugai.css";

export const metadata = {
  title: "Kullar Kugai: Why Are They Called the Dwarf Caves? – GOGOCamping",
  description: "Hidden in the forests of the Jawadhu Hills, near Polur, are some rather unusual stone structures. Their openings are barely two feet high, and they go by an equally unusual name: Kullar Kugai.",
};

export default function Page() {
  return (
    <>
      <SiteNav variant="solid" current="blogs" />
      <LegacyPage file="blogs-kullar-kugai.html" />
    </>
  );
}
