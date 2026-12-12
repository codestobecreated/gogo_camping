import {
  Backpack,
  Bath,
  Check,
  Flashlight,
  HeartHandshake,
  LightbulbOff,
  MoonStar,
  SignalLow,
  Trash2,
  VolumeX,
  WifiOff,
  ZapOff,
} from "lucide-react";
import { Container, Eyebrow, Heading } from "./ui";

const REALITY = [
  { title: "No Wi-Fi", text: "Plan for a disconnected stay.", Icon: WifiOff },
  { title: "No electricity at camp", text: "Limited charging may be available; a power bank is recommended.", Icon: ZapOff },
  { title: "Weak mobile network", text: "Download and share essentials before the final climb.", Icon: SignalLow },
  { title: "Shared facilities", text: "Western toilets and bathrooms are available. There is no water heater.", Icon: Bath },
];

const PACK = [
  { title: "Charged power bank", text: "Do not plan around camp electricity." },
  { title: "Torch", text: "Use only when needed; keep beams low and brief." },
  { title: "Your tent kit", text: "Only if you have chosen to bring your own shelter." },
  { title: "Overnight layers and personal essentials", text: "Pack for an outdoor hill stay and current conditions." },
  { title: "Offline trip details", text: "Network at camp is weak." },
];

const QUIET = [
  { title: "No littering", Icon: Trash2 },
  { title: "No loud music outside permitted campfire time", Icon: VolumeX },
  { title: "No bright lights or tube lights", Icon: LightbulbOff },
  { title: "Use a torch only when needed", Icon: Flashlight },
];

function CardTitle({ children, Icon, className = "" }) {
  return (
    <div className={`flex items-center justify-between border-b pb-[22px] ${className}`}>
      <h3 className="font-serif text-[26px] font-normal leading-none">{children}</h3>
      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
    </div>
  );
}

export default function OffGrid() {
  return (
    <section id="checklist" aria-labelledby="off-grid" className="relative -mt-px bg-plan-khaki pb-[142px] pt-[130px] text-plan-ink">
      <Container>
        <Eyebrow className="text-plan-ink/70">Pack for the real place</Eyebrow>
        <Heading className="mt-[14px] text-[36px] sm:text-[40px]">
          <span id="off-grid">Off-grid is not a theme here.</span>
        </Heading>
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-[780px] text-[13.5px] leading-[1.6] text-plan-ink/70">
            There is no Wi-Fi or electricity at camp, signal is weak, and comfort is practical rather than polished.
            Pack for that reality and the hill feels generous.
          </p>
          <a
            href="#checklist"
            className="w-fit shrink-0 rounded-[6px] border border-plan-rust/40 bg-plan-rust/10 px-3 py-2 text-[9.5px] font-bold uppercase tracking-[0.08em] text-plan-rust"
          >
            Save this checklist
          </a>
        </div>

        <div className="mt-[61px] grid gap-[23px] lg:grid-cols-3">
          <article className="min-h-[518px] rounded-[22px] bg-plan-sand p-[34px]">
            <CardTitle Icon={SignalLow} className="border-plan-ink/15 [&>svg]:text-plan-rust">
              Camp reality
            </CardTitle>
            <ul className="mt-[22px] space-y-6">
              {REALITY.map(({ title, text, Icon }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-plan-ink/[0.06]" aria-hidden="true">
                    <Icon className="h-[15px] w-[15px] text-plan-ink/70" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="text-[13px] font-bold">{title}</p>
                    <p className="mt-1 text-[11.5px] leading-[1.55] text-plan-ink/60">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <article className="min-h-[518px] rounded-[22px] bg-plan-sand p-[34px]">
            <CardTitle Icon={Backpack} className="border-plan-ink/15 [&>svg]:text-plan-rust">
              Pack with intent
            </CardTitle>
            <ul className="mt-[22px] space-y-5">
              {PACK.map(({ title, text }) => (
                <li key={title} className="flex gap-3">
                  <span className="mt-[2px] flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border border-plan-rust/50 bg-plan-rust/10" aria-hidden="true">
                    <Check className="h-3 w-3 text-plan-rust" strokeWidth={3} />
                  </span>
                  <div>
                    <p className="text-[13px] font-bold">{title}</p>
                    <p className="mt-1 text-[11.5px] leading-[1.55] text-plan-ink/60">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <article className="min-h-[518px] rounded-[22px] bg-plan-rust p-[34px] text-white">
            <CardTitle Icon={MoonStar} className="border-white/25 text-plan-paper">
              Leave the hill quiet
            </CardTitle>
            <ul className="mt-[22px] space-y-[18px] border-b border-white/25 pb-[22px]">
              {QUIET.map(({ title, Icon }) => (
                <li key={title} className="flex gap-3 text-[13px] font-bold">
                  <Icon className="mt-[2px] h-[15px] w-[15px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  {title}
                </li>
              ))}
            </ul>
            <p className="mt-[22px] flex gap-3 text-[11.5px] leading-[1.6] text-white/85">
              <HeartHandshake className="mt-[2px] h-[15px] w-[15px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
              Kids and pets are welcome at guests’ own risk and must be actively supervised.
            </p>
          </article>
        </div>
      </Container>
    </section>
  );
}
