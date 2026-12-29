import SiteNav from "@/components/SiteNav";
import Hero from "@/components/plan-your-visit/Hero";
import StayOptions from "@/components/plan-your-visit/StayOptions";
import FinalLeg from "@/components/plan-your-visit/FinalLeg";
import NightTimeline from "@/components/plan-your-visit/NightTimeline";
import Activities from "@/components/plan-your-visit/Activities";
import MoonGarden from "@/components/plan-your-visit/MoonGarden";
import OffGrid from "@/components/plan-your-visit/OffGrid";
import BookingCta from "@/components/plan-your-visit/BookingCta";
import SiteFooter from "@/components/plan-your-visit/SiteFooter";

export const metadata = {
  title: "Plan your visit – GOGOCamping | GOGO KT camping site, Jawadhu Hills",
  description:
    "A low-light camping site above GOGO Enclave in the Jawadhu Hills: ₹2,900 (Inclusive of GST) per person per night with tent, two meals, activities and campfire. What to expect, what to pack and how to get there.",
};

export default function PlanYourVisitPage() {
  return (
    <>
      <SiteNav variant="overlay" current="plan" />
      <main>
        <Hero />
        <StayOptions />
        <div className="relative -mt-px bg-[linear-gradient(to_bottom,#082916_0,#082916_700px,#09120F_1150px,#09120F_100%)] text-white">
          <FinalLeg />
          <NightTimeline />
        </div>
        <Activities />
        <MoonGarden />
        <OffGrid />
        <BookingCta />
      </main>
      <SiteFooter />
    </>
  );
}
