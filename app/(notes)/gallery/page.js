import LegacyPage from "@/components/LegacyPage";
import SiteNav from "@/components/SiteNav";
import "@/styles/pages/gallery.css";

export const metadata = {
  title: "Gallery – GOGOCamping | Photos from the Jawadhu Hills",
  description: "Photos from GOGOCamping in the Jawadhu Hills – night skies, camp life, lakes, hills and the neighbours with wings.",
};

export default function Page() {
  return (
    <>
      <SiteNav variant="solid" current="gallery" />
      <LegacyPage file="gallery.html" />
    </>
  );
}
