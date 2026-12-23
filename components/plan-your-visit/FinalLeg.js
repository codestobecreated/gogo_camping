import { Car, TriangleAlert } from "lucide-react";
import { Container, Eyebrow, Heading } from "./ui";

// Faint contour lines behind the route (map card is 1032 × 330).
const CONTOURS = [
  "M-20 70 C 150 40, 320 110, 520 70 S 860 20, 1060 60",
  "M-20 120 C 180 90, 330 160, 540 120 S 880 70, 1060 110",
  "M-20 175 C 160 150, 360 215, 560 175 S 870 120, 1060 165",
  "M-20 230 C 200 205, 380 270, 580 230 S 900 180, 1060 220",
  "M-20 285 C 170 260, 390 320, 600 285 S 890 235, 1060 275",
  "M600 -10 C 700 60, 820 40, 1060 10",
  "M-20 20 C 120 0, 260 40, 420 10",
];

// Road from GOGO Enclave (bottom left) up to GOGO KT (top right).
const ROUTE = "M106 265 C 230 262, 300 230, 400 222 S 560 225, 640 190 S 820 150, 898 58";

export default function FinalLeg() {
  return (
    <section aria-labelledby="final-leg" className="pt-[126px]">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-[600px]">
            <Eyebrow className="text-white/70">The final leg</Eyebrow>
            <Heading className="mt-[14px] text-[32px] text-plan-sand sm:text-[36px]">
              <span id="final-leg">The last five minutes change the pace.</span>
            </Heading>
            <p className="mt-3 max-w-[560px] text-[13.5px] leading-[1.6] text-white/70">
              The road reaches GOGO Enclave cleanly. From there, GOGO KT sits slightly higher—less disturbance, a
              rockier road and a quieter edge of the hill.
            </p>
          </div>
          {/* Hover, tap or keyboard focus shows what to do with a low-clearance vehicle */}
          <div className="group relative z-20 w-full lg:w-[290px]">
            <button
              type="button"
              aria-describedby="low-clearance-help"
              className="flex w-full cursor-help gap-4 rounded-[12px] border border-white/10 bg-[#0B1E11] p-[22px] text-left text-[12px] leading-[1.6] text-white/75 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-plan-sand group-focus-within:border-[#E2593A]/60 group-hover:border-[#E2593A]/60"
            >
              <TriangleAlert className="mt-[3px] h-[18px] w-[18px] shrink-0 text-[#E2593A]" strokeWidth={1.75} aria-hidden="true" />
              Low-clearance vehicles may struggle on the rocky uphill road.
            </button>
            <div
              id="low-clearance-help"
              role="tooltip"
              className="invisible absolute inset-x-0 top-full translate-y-1 pt-[10px] opacity-0 transition duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
            >
              <p className="rounded-[12px] bg-plan-sand p-[18px] text-[12.5px] leading-[1.6] text-plan-ink shadow-[0_14px_34px_rgba(0,0,0,0.4)]">
                In case of a low-clearance vehicle, please inform us during the confirmation call, and we can arrange a
                solution for you.
              </p>
            </div>
          </div>
        </div>

        {/* Route map */}
        <div className="relative mt-[45px] overflow-hidden rounded-[22px] border border-white/5 bg-plan-map max-lg:pb-6 lg:h-[330px]">
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 1032 330"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {CONTOURS.map((d) => (
              <path key={d} d={d} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
            ))}
            <path d={ROUTE} fill="none" stroke="#D9774A" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="106" cy="265" r="7" fill="#E9C98B" stroke="#103520" strokeWidth="3" />
            <circle cx="898" cy="58" r="7" fill="#E2593A" stroke="#F1B38F" strokeWidth="2" />
          </svg>

          <div className="relative mx-6 mt-6 rounded-[14px] border border-white/15 bg-white/[0.06] p-[22px] backdrop-blur-[2px] lg:absolute lg:left-[94px] lg:top-[42px] lg:m-0 lg:w-[330px]">
            <span className="inline-block rounded-[4px] border border-white/20 bg-white/5 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-white/60">
              Arrival point
            </span>
            <h3 className="mt-3 font-serif text-[28px] font-normal leading-none text-plan-sand">GOGO Enclave</h3>
            <p className="mt-3 text-[13px] leading-[1.6] text-white/70">
              Well-laid road reaches here. Container stays and Moon Garden remain at this level.
            </p>
          </div>

          <div className="relative mx-6 mt-4 flex items-start gap-3 text-white lg:absolute lg:left-[400px] lg:top-[212px] lg:m-0">
            <Car className="mt-[3px] h-[15px] w-[15px] text-white/70" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <p className="text-[11px] font-bold">~5 min uphill drive</p>
              <p className="text-[10px] text-white/60">rocky road · vehicle guidance below</p>
            </div>
          </div>

          <div className="relative mx-6 mt-4 rounded-[12px] bg-plan-rust p-5 text-white lg:absolute lg:left-[675px] lg:top-[128px] lg:m-0 lg:w-[286px]">
            <p className="text-[9px] font-bold uppercase tracking-[0.08em] text-white/80">Single camping site</p>
            <h3 className="mt-2 font-serif text-[28px] font-normal leading-none">GOGO KT</h3>
            <p className="mt-3 text-[13px] leading-[1.6] text-white/85">Slightly higher in altitude, with less disturbance.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
