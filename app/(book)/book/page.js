import LegacyPage from "@/components/LegacyPage";
import SiteNav from "@/components/SiteNav";
import "@/styles/pages/book.css";

export const metadata = {
  title: "Book - GOGOCamping | Regular Camping or Events",
  description: "Choose a regular camping stay on any open date, or join one of our special events.",
};

export default function Page() {
  return (
    <>
      <SiteNav variant="solid" />
      <LegacyPage file="book.html" />
    </>
  );
}
