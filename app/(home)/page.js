import LegacyPage from "@/components/LegacyPage";
import "@/styles/pages/home.css";

export const metadata = {
  title: "GOGO Camping — Jawadhu Hills | Where the Wi-Fi gets weak and the stories get good",
  description: "A small-footprint camp in the Jawadhu highlands (Eastern Ghats). Starry nights, campfires, kayaking, trekking, and astro-camping.",
};

export default function Page() {
  return <LegacyPage file="home.html" />;
}
