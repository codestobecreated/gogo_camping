import LegacyPage from "@/components/LegacyPage";
import SiteNav from "@/components/SiteNav";
import "@/styles/pages/blogs-jawadhu-hills.css";

export const metadata = {
  title: "A Sky With No Off Switch – GOGOCamping",
  description: "You don't need a telescope, an astronomy app or even a clue about constellations. Just a clear night under the Jawadhu sky.",
};

export default function Page() {
  return (
    <>
      <SiteNav variant="solid" current="blogs" />
      <LegacyPage file="blogs-sky-with-no-off-switch.html" />
    </>
  );
}
