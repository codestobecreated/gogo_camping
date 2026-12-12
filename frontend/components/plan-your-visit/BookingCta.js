import { ArrowUpRight, BookOpen, ClipboardCheck } from "lucide-react";
import { Container, Eyebrow, Heading } from "./ui";

const BEFORE_YOU_BOOK = [
  { title: "Tent choice", text: "2-person, 4-person, or your own" },
  { title: "Vehicle", text: "Be honest about ground clearance" },
  { title: "Activities", text: "Ask what is in season and needs notice" },
  { title: "Power + access", text: "Pack offline and confirm current details" },
];

export default function BookingCta() {
  return (
    <section aria-labelledby="book-now" className="relative -mt-px bg-plan-cream pb-[67px] pt-[131px] text-plan-ink">
      <Container className="grid gap-12 lg:grid-cols-[540px_437px] lg:justify-between">
        <div>
          <Eyebrow dot={false} className="text-plan-rust">
            Let’s go!
          </Eyebrow>
          <Heading className="mt-[14px] max-w-[540px] text-[36px] sm:text-[40px]">
            <span id="book-now">Come in for clear nights on the hill.</span>
          </Heading>
          <p className="mt-5 max-w-[530px] text-[13px] leading-[1.6] text-plan-ink/75">
            Share your tent choice, vehicle, activity interests and any questions about the off-grid setup before
            booking.
          </p>
          <div className="mt-[26px] flex flex-wrap gap-[14px]">
            <a
              href="/book/"
              className="inline-flex h-[49px] items-center gap-3 rounded-full bg-[#EAE1CF] px-[22px] text-[13px] font-bold transition-colors hover:bg-[#e0d5bf]"
            >
              Check availability with GOGO
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </a>
            <a
              href="/blogs/"
              className="inline-flex h-[49px] items-center gap-3 rounded-full bg-plan-rust px-[22px] text-[13px] font-bold text-white transition-colors hover:bg-[#bd5338]"
            >
              Review field notes
              <BookOpen className="h-4 w-4" strokeWidth={2} />
            </a>
          </div>
        </div>

        <aside className="rounded-[22px] bg-plan-sand p-6 lg:mt-[-10px]">
          <div className="flex items-center justify-between border-b border-plan-ink/15 pb-4">
            <h3 className="font-serif text-[22px] font-normal">Before you book</h3>
            <ClipboardCheck className="h-[18px] w-[18px] text-plan-rust" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <ol className="mt-4 space-y-[22px]">
            {BEFORE_YOU_BOOK.map(({ title, text }, i) => (
              <li key={title} className="grid grid-cols-[36px_1fr]">
                <span className="pt-[2px] text-[9.5px] font-bold text-plan-rust">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="text-[13px]">{title}</p>
                  <p className="text-[11px] text-plan-ink/55">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </Container>

      <div className="mx-6 mt-[76px] h-px bg-plan-ink/15 lg:mx-[72px]" />
    </section>
  );
}
