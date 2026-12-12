import Image from "next/image";
import { ArrowRight, Backpack, Info, Tent, TentTree } from "lucide-react";
import { Container, Eyebrow, Heading } from "./ui";

export default function StayOptions() {
  return (
    <section id="stay" className="relative -mt-px bg-plan-sage pb-[150px] pt-[104px] text-plan-ink">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow className="text-plan-ink/70">Know where you are staying</Eyebrow>
            <Heading className="mt-[14px] text-[34px] text-[#1D2A1E] sm:text-[40px]">
              Two names.
              <br /> Two distinct ways to stay.
            </Heading>
          </div>
          <a
            href="/book/"
            className="inline-flex h-[54px] w-fit items-center gap-3 rounded-full bg-plan-sand px-[38px] text-[14px] font-medium text-plan-ink transition-colors hover:bg-white"
          >
            Book your stay
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </a>
        </div>

        <div className="mt-[64px] grid gap-6 lg:grid-cols-[625px_1fr]">
          {/* GOGO KT – where you camp */}
          <article className="relative min-h-[403px] overflow-hidden rounded-[22px]">
            <Image
              src="/assests/plan-your-visit/gogo-kt.png"
              alt="Two tents and a campfire on the rocky hilltop at dusk"
              fill
              sizes="(min-width: 1024px) 625px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" aria-hidden="true" />
            <div className="relative flex h-full min-h-[403px] flex-col justify-between p-7">
              <span className="inline-flex h-8 w-fit items-center gap-2 rounded-full bg-plan-olive px-[14px] text-[10.5px] font-bold uppercase tracking-[0.06em] text-white">
                <TentTree className="h-[14px] w-[14px]" strokeWidth={2} aria-hidden="true" />
                Camp here
              </span>
              <div className="text-white">
                <h3 className="font-serif text-[40px] font-normal leading-none">GOGO KT</h3>
                <p className="mt-4 max-w-[540px] text-[13.5px] leading-[1.6] text-white/85">
                  The single camping site. Bring your own tent or use a GOGO tent, then settle into the hill’s
                  darker, less disturbed upper level.
                </p>
              </div>
            </div>
          </article>

          {/* GOGO Enclave – containers only */}
          <article className="flex flex-col overflow-hidden rounded-[22px] bg-plan-sage-card">
            <div className="relative h-[229px]">
              <Image
                src="/assests/plan-your-visit/gogo-enclave.png"
                alt="A green container stay with a small porch among the trees at GOGO Enclave"
                fill
                sizes="(min-width: 1024px) 387px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex-1 p-6 text-[#EEF1E6]">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-serif text-[28px] font-normal leading-none text-[#EEF1E6]/90">GOGO Enclave</h3>
                <span className="rounded-[6px] border border-white/20 bg-black/5 px-[10px] py-[6px] text-[9px] font-bold uppercase tracking-[0.08em] text-white/55">
                  Container only
                </span>
              </div>
              <div className="mt-4 h-px bg-white/20" />
              <p className="mt-4 text-[12.5px] leading-[1.65] text-white/75">
                Available for stays in the container—not camping. This is also home to Moon Garden restaurant and
                the start of the final uphill drive.
              </p>
            </div>
          </article>
        </div>

        <p className="mt-[27px] flex min-h-[52px] items-center gap-3 rounded-[10px] bg-[#2E4D36] px-5 py-3 text-[12px] text-[#DDE5D0]">
          <Info className="h-[16px] w-[16px] shrink-0 text-plan-lemon" strokeWidth={2} aria-hidden="true" />
          Bringing a tent does not currently appear to reduce the package price. Confirm with the team before booking.
        </p>

        <div className="mt-[22px] grid gap-6 lg:grid-cols-[625px_1fr]">
          <div className="flex gap-5 rounded-[12px] bg-plan-moss p-[22px] text-white">
            <Tent className="mt-1 h-[22px] w-[22px] shrink-0 text-[#DDE5D0]" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <h3 className="font-serif text-[22px] font-normal leading-tight text-plan-sand">2 or 4 person tent</h3>
              <p className="mt-1 max-w-[470px] text-[12px] leading-[1.6] text-white/70">
                Rent from GOGO as part of the camping setup. Your tent occupancy and size will be allotted based on
                group size and availability.
              </p>
            </div>
          </div>
          <div className="flex gap-5 rounded-[12px] bg-plan-moss p-[22px] text-white">
            <Backpack className="mt-1 h-[22px] w-[22px] shrink-0 text-[#DDE5D0]" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <h3 className="font-serif text-[22px] font-normal leading-tight text-plan-sand">Bring your own</h3>
              <p className="mt-1 text-[12px] leading-[1.6] text-white/70">Use your own familiar shelter at KT.</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.06em] text-plan-lemon">
                Price reduction is not settled
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
