import LegacyPage from "@/components/LegacyPage";
import SiteNav from "@/components/SiteNav";
import "@/styles/pages/blogs-jawadhu-hills.css";

export const metadata = {
  title: "The Hills Before the World Wakes – GOGOCamping",
  description: "No alarm. No snooze button. Just birds, a little breeze and a valley slowly coming to life. If you told us we'd be happily awake by 7 AM, we'd probably ask if you were feeling alright.",
};

export default function Page() {
  return (
    <>
      <SiteNav variant="solid" current="blogs" />
      <LegacyPage file="blogs-hills-before-the-world-wakes.html" />
    </>
  );
}
