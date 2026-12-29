import LegacyPage from "@/components/LegacyPage";
import SiteNav from "@/components/SiteNav";
import "@/styles/pages/book.css";

export const metadata = {
  title: "Book - GOGOCamping | Regular Camping at GoGo KT",
  description: "Book a regular camping stay at GoGo KT on any open date. Container camping at GoGo Enclave is coming soon.",
};

export default function Page() {
  return (
    <>
      <SiteNav variant="solid" />
      <LegacyPage file="book.html" />
    </>
  );
}
