import Image from "next/image";
import { Coffee, NotebookText, Utensils } from "lucide-react";
import { Container, Eyebrow, Heading } from "./ui";

const MEALS = [
  { label: "Dinner", time: "7–8 PM", Icon: Utensils },
  { label: "Breakfast", time: "~8 AM", Icon: Coffee },
];

export default function MoonGarden() {
  return (
    <section aria-labelledby="moon-garden" className="relative -mt-px bg-plan-rust pb-[200px] pt-[127px] text-white">
      <Container className="grid gap-12 lg:grid-cols-[455px_1fr] lg:gap-[76px]">
        <div className="lg:pt-[14px]">
          <Eyebrow dot={false} className="text-plan-lemon">
            Meals from below
          </Eyebrow>
          <Heading className="mt-[14px] text-[36px] text-plan-paper sm:text-[40px]">
            <span id="moon-garden">Moon Garden</span>
          </Heading>
          <p className="mt-4 max-w-[420px] text-[13px] leading-[1.6] text-white/85">
            The restaurant at GOGO Enclave feeds the camp above—and remains a place to sit down for more.
          </p>

          <dl className="mt-[44px] border-t border-white/20">
            {MEALS.map(({ label, time, Icon }) => (
              <div key={label} className="grid min-h-[108px] grid-cols-[40px_80px_1fr] items-center gap-x-4 border-b border-white/20 sm:grid-cols-[40px_100px_110px_1fr]">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-plan-sand text-plan-rust" aria-hidden="true">
                  <Icon className="h-[17px] w-[17px]" strokeWidth={2} />
                </span>
                <dt className="text-[10px] font-bold uppercase tracking-[0.08em]">{label}</dt>
                <dd className="font-serif text-[22px]">{time}</dd>
                <dd className="col-span-3 pb-4 text-[12.5px] leading-[1.6] text-white/85 sm:col-span-1 sm:pb-0">
                  Prepared below and brought up to GOGO KT.
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-[36px] flex items-center gap-3 text-[12.5px] text-white/85">
            <NotebookText className="h-[16px] w-[16px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
            A wider menu can be ordered and eaten at the Moon Garden restaurant.
          </p>
        </div>

        <div className="flex gap-4">
          <div className="relative h-[482px] w-[274px] shrink-0 overflow-hidden rounded-[14px] max-sm:w-1/2">
            <Image
              src="/assests/plan-your-visit/moon-garden-calf.jpg"
              alt="A three-day-old calf at GOGOCamping – what should we name her?"
              fill
              sizes="274px"
              className="object-cover"
            />
          </div>
          <div className="relative h-[482px] w-[205px] shrink-0 overflow-hidden rounded-[14px] max-sm:w-1/2">
            <Image
              src="/assests/plan-your-visit/moon-garden-dog.jpg"
              alt="Karupaiya, the camp dog, asleep on the lawn at GOGOCamping"
              fill
              sizes="205px"
              className="object-cover object-[70%_center]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
