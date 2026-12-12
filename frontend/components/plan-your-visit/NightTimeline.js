import { Coffee, Flame, Sparkles, Sunset, Tent, Utensils } from "lucide-react";
import { Container, Eyebrow, Heading } from "./ui";

const STEPS = [
  {
    time: "Settle in",
    title: "Pitch & pause",
    text: "Choose your patch, arrange your tent and learn the common facilities.",
    Icon: Tent,
  },
  {
    time: "After sunset",
    title: "The hill goes dark",
    text: "Lighting stays minimal; keep your torch close, then switch it off when you can.",
    Icon: Sunset,
  },
  {
    time: "7–8 PM",
    title: "Dinner comes up",
    text: "Moon Garden prepares dinner and brings it uphill to campers at KT.",
    Icon: Utensils,
    highlight: true,
  },
  {
    time: "Night",
    title: "Campfire & sky",
    text: "Activities vary by season; quiet hours and low light protect the setting.",
    Icon: Flame,
  },
  {
    time: "Around 8 AM",
    title: "Breakfast",
    text: "Breakfast from Moon Garden is brought up to start the morning.",
    Icon: Coffee,
  },
];

export default function NightTimeline() {
  return (
    <section aria-labelledby="night" className="pb-[170px] pt-[200px]">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <Eyebrow className="text-white/70">Your night on the hill</Eyebrow>
            <Heading className="mt-[14px] text-[32px] text-plan-sand sm:text-[36px]">
              <span id="night">Let the light leave slowly.</span>
            </Heading>
            <p className="mt-3 max-w-[640px] text-[13.5px] leading-[1.6] text-white/70">
              Meals arrive from below. The camp stays deliberately dim. What follows is less a schedule than the
              natural rhythm of one night outdoors.
            </p>
          </div>
          <div className="w-full rounded-[12px] border border-white/10 bg-[#14211A] p-5 lg:w-[311px]">
            <p className="flex items-center gap-[10px] text-[9.5px] font-bold uppercase tracking-[0.08em] text-white/85">
              <Sparkles className="h-[15px] w-[15px] text-[#E2593A]" strokeWidth={1.75} aria-hidden="true" />
              Darkness is a feature
            </p>
            <p className="mt-[10px] text-[12px] leading-[1.6] text-white/65">
              Minimal, non-invasive lighting protects the authentic night environment and dark sky.
            </p>
          </div>
        </div>

        {/* Timeline line with five points */}
        <div className="relative mt-[52px] hidden h-2 lg:block" aria-hidden="true">
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/15" />
          {[0, 25, 50, 75, 100].map((left) => (
            <span
              key={left}
              className={`absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full ${
                left === 50 ? "bg-[#E2593A]" : "bg-plan-sage"
              }`}
              style={{ left: `${left}%` }}
            />
          ))}
        </div>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-[27px] lg:grid-cols-5">
          {STEPS.map(({ time, title, text, Icon, highlight }) => (
            <li
              key={title}
              className={`flex min-h-[223px] flex-col justify-between rounded-[12px] p-5 ${
                highlight ? "bg-plan-rust text-white" : "border border-white/10 bg-plan-night-card text-white"
              }`}
            >
              <div className={`flex items-center justify-between ${highlight ? "text-white/85" : "text-white/55"}`}>
                <p className="text-[9.5px] font-bold uppercase tracking-[0.08em]">{time}</p>
                <Icon className="h-[16px] w-[16px]" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-serif text-[22px] font-normal leading-[1.1] text-plan-sand">{title}</h3>
                <p className={`mt-2 text-[11.5px] leading-[1.55] ${highlight ? "text-white/85" : "text-white/60"}`}>
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-[47px] inline-block rounded-[6px] border border-white/15 bg-white/5 px-3 py-2 text-[9.5px] font-semibold uppercase tracking-[0.08em] text-white/70">
          All times are approximate field rhythms, not guarantees
        </p>
      </Container>
    </section>
  );
}
