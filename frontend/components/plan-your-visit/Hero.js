import Image from "next/image";
import { ArrowUpRight, Check, MoonStar, Route } from "lucide-react";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Plan your visit", href: "/plan-your-visit/", current: true },
  { label: "Gallery", href: "/gallery/" },
  { label: "Field notes", href: "/blogs/" },
];

const GLANCE = ["Tent + two meals", "Activities + campfire", "Common restroom access"];

export default function Hero() {
  return (
    <section className="relative flex min-h-[640px] flex-col overflow-hidden text-white lg:h-[725px]">
      {/* On desktop the photo is zoomed as in the Figma frame (1968px wide at 1440). It scales with the
          screen width and keeps the row of tents 477px below the top, so it always covers the hero. */}
      <div className="absolute inset-0 lg:inset-auto lg:left-[-23.2vw] lg:top-[calc(477px-54.67vw)] lg:h-[102.5vw] lg:w-[136.7vw]">
        <Image
          src="/assests/gallery/campsite-tents.jpg"
          alt="Tents in a row across the GOGO KT camping field, with two red cars parked on the grass"
          fill
          preload
          sizes="(min-width: 1024px) 137vw, 100vw"
          className="object-cover object-[center_28%] lg:object-center"
        />
      </div>
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/5 to-black/75"
        aria-hidden="true"
      />

      {/* Navigation */}
      <header className="relative z-10 flex items-center justify-between px-6 pt-8 lg:px-[72px]">
        <a href="/" aria-label="GOGOCamping home">
          <Image
            src="/assests/plan-your-visit/gogo-logo.png"
            alt="GOGOCamping"
            width={140}
            height={30}
            className="h-auto w-[112px] brightness-0 invert sm:w-[140px]"
          />
        </a>
        <nav className="flex items-center gap-[34px]" aria-label="Main">
          <ul className="hidden items-center gap-8 text-[14px] text-white/85 md:flex">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={item.current ? "page" : undefined}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/book/"
            className="inline-flex h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-[#173D2B] px-4 text-[11px] sm:h-[54px] sm:gap-3 sm:px-[26px] sm:text-[13px] font-bold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#22533c]"
          >
            Reserve your camp
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
          </a>
        </nav>
      </header>

      {/* Headline + At a glance card */}
      <div className="relative z-10 mt-auto flex flex-col gap-10 px-6 pb-[70px] pt-16 lg:pt-0 lg:flex-row lg:items-end lg:justify-between lg:px-[72px]">
        <div className="max-w-[700px] pb-[5px]">
          <p className="flex items-center gap-[10px] text-[11px] font-semibold uppercase tracking-[0.08em] text-white/90">
            <Route className="h-[15px] w-[15px] text-[#E2593A]" strokeWidth={2} aria-hidden="true" />
            Enclave → Five-minute rocky climb → KT
          </p>
          <h1 className="mt-[18px] font-serif text-[44px] font-normal leading-[1.05] tracking-[-0.02em] sm:text-[64px]">
            One camp, a little higher
            <br className="hidden sm:block" /> into the quiet.
          </h1>
          <p className="mt-[14px] max-w-[640px] text-[15px] leading-[1.6] text-white/85">
            A low-light camping site above GOGO Enclave, shaped around the rocky climb, shared meals, open sky and
            the sounds of Jawadhu Hill after dark.
          </p>
        </div>

        <aside
          aria-label="At a glance"
          className="w-full rounded-[14px] border border-white/10 bg-[#16261a]/75 p-6 backdrop-blur-md lg:w-[307px]"
        >
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/65">At a glance</p>
            <MoonStar className="h-[18px] w-[18px] text-plan-lemon" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <p className="mt-6 font-serif text-[36px] leading-none">₹2,500</p>
          <p className="mt-2 text-[11px] text-white/65">per person · per night</p>
          <ul className="mt-5 space-y-3 text-[13px] text-white/90">
            {GLANCE.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <Check className="h-[15px] w-[15px] text-[#C9C95A]" strokeWidth={2.5} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[10.5px] leading-[1.6] text-white/55">
            Minimal, non-invasive lighting. The darkness is part of the place.
          </p>
        </aside>
      </div>
    </section>
  );
}
