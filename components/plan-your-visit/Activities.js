import Image from "next/image";
import {
  Bird,
  Camera,
  Droplets,
  Fish,
  Flame,
  Footprints,
  Leaf,
  MessageCircleHeart,
  Sailboat,
  Telescope,
  Waves,
} from "lucide-react";
import { Eyebrow, Heading } from "./ui";

const ACTIVITIES = [
  { label: "Kayaking", Icon: Waves },
  { label: "Boating", Icon: Sailboat },
  { label: "Trekking", Icon: Footprints },
  { label: "Bheema Falls", Icon: Droplets },
  { label: "Campfire", Icon: Flame },
  { label: "Birdwatching", Icon: Bird },
  { label: "Stargazing", Icon: Telescope },
  { label: "Casual fishing", Icon: Fish },
  { label: "Photography", Icon: Camera },
  { label: "Nature walks", Icon: Leaf },
];

// Torn-paper outline around the box (drawn on a 1180 × 855 canvas).
function tornEdge(w = 1180, h = 855) {
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed / 2147483647 - 0.5) * 5;
  };
  const pts = [];
  for (let x = 0; x <= w; x += 7) pts.push([x, rand()]);
  for (let y = 7; y <= h; y += 7) pts.push([w + rand(), y]);
  for (let x = w - 7; x >= 0; x -= 7) pts.push([x, h + rand()]);
  for (let y = h - 7; y > 0; y -= 7) pts.push([rand(), y]);
  return "M" + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L") + " Z";
}
const TORN = tornEdge();

export default function Activities() {
  return (
    <section
      aria-labelledby="activities"
      className="relative -mt-px bg-[linear-gradient(to_bottom,#09120F_0,#09120F_205px,#A8462D_205px)] px-6 pb-10 text-white"
    >
      <div className="relative mx-auto max-w-[1180px] px-6 pb-[117px] pt-[151px] sm:px-10 lg:px-[76px]">
        {/* soft blend from night to rust inside the frame */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[260px] bg-[linear-gradient(to_bottom,#09120F_0,#09120F_140px,#A8462D_250px)]"
          aria-hidden="true"
        />
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          viewBox="0 0 1180 855"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d={TORN} fill="none" stroke="rgba(248,244,234,0.35)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="relative grid gap-10 lg:grid-cols-[396px_1fr] lg:gap-[126px]">
          <figure className="relative h-[587px] overflow-hidden rounded-[18px]">
            <Image
              src="/assests/gallery/tent-dusk.jpg"
              alt="A blue tent under trees at dusk, with an orange sky behind the hills"
              fill
              sizes="(min-width: 1024px) 396px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" aria-hidden="true" />
            <span className="absolute left-5 top-5 rounded-[4px] border border-white/25 bg-black/20 px-2 py-1 text-[9.5px] font-semibold uppercase tracking-[0.08em] text-white/75">
              Field conditions decide
            </span>
            <figcaption className="absolute inset-x-5 bottom-5 text-[12px] leading-[1.55] text-white/85">
              Water, trail and weather conditions change through the year. Ask what is viable for your visit.
            </figcaption>
          </figure>

          <div className="lg:-mt-[11px]">
            <Eyebrow className="text-white/75">The activities</Eyebrow>
            <Heading className="mt-[14px] text-[32px] text-plan-paper sm:text-[36px]">
              <span id="activities">
                A menu written by weather,
                <br className="hidden sm:block" /> water and daylight.
              </span>
            </Heading>
            <p className="mt-4 max-w-[560px] text-[13.5px] leading-[1.6] text-white/80">
              All activities can vary by season. Some need prior notice, so share your interests before arriving
              rather than treating this as a guaranteed checklist.
            </p>

            <ul className="mt-[26px] grid grid-cols-2 gap-[11px] sm:grid-cols-3">
              {ACTIVITIES.map(({ label, Icon }) => (
                <li
                  key={label}
                  className="flex h-[56px] items-center gap-3 rounded-[10px] border border-white/15 bg-black/10 px-4 text-[12.5px] text-white/90"
                >
                  <Icon className="h-[15px] w-[15px] text-[#F0A27F]" strokeWidth={1.75} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>

            <p className="mt-[38px] flex min-h-[70px] items-center gap-3 rounded-[10px] bg-plan-rust-dark px-5 py-3 text-[12px] leading-[1.55] text-[#F2B79B]">
              <MessageCircleHeart className="h-[16px] w-[16px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
              Tell the team what you hope to do. They can confirm what needs notice and what is in season.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
