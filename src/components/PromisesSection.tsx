import {IMAGES, PROMISE_PILLARS} from '../data/content';
import {EditorialImage} from './EditorialImage';

export function PromisesSection() {
  return (
    <section id="promises" className="py-20 lg:py-28 bg-[#FFF7FA] scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Top Editorial Intro + Keepsake Table Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#7E3A7E] mb-3">
                Chapter 02 · How I See This Season
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.12] tracking-[-0.015em] text-[#2B1933] [text-wrap:balance]">
                Four Quiet Promises You Can Always Count On
              </h2>
              <p className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#563C61]">
                Real care never pressures you to shrink your ambitions or apologize for a full
                schedule. Here is the steady ground I am holding for you — today, next month, and
                through every new chapter you step into.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#EBD9E8]">
              <p className="font-serif text-xl italic text-[#2B1933] leading-snug">
                “You are never falling behind with me when you are taking care of your own life.”
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[300px] lg:min-h-[360px] rounded-2xl overflow-hidden border border-[#EBD9E8]">
              <EditorialImage
                src={IMAGES.keepsakeTable}
                alt="An overhead still life on blush linen featuring a blank pale pink envelope sealed with a deep purple heart wax seal, a lavender ribbon keepsake box, ceramic cup, and pink sweet peas"
                fallbackTitle="A lavender and rose keepsake sealed with a heart"
                className="w-full h-full lg:absolute lg:inset-0"
              />
            </div>
            <p className="mt-3 text-xs font-serif italic text-[#7A5E85]">
              Fig. 03 — Sealed with a heart: every milestone kept, every small joy remembered.
            </p>
          </div>
        </div>

        {/* 2x2 Clean Editorial Promises Grid */}
        <div className="mt-14 lg:mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 pt-12 border-t border-[#EBD9E8]">
          {PROMISE_PILLARS.map((pillar, idx) => (
            <div key={pillar.index} className="pb-8 border-b border-[#EBD9E8]">
              <div className="flex items-baseline gap-3 mb-3">
                <span
                  className={`font-serif text-2xl font-medium tabular-nums ${
                    idx % 2 === 0 ? 'text-[#C0267A]' : 'text-[#7E22CE]'
                  }`}
                >
                  {pillar.index}
                </span>
                <h3 className="font-serif text-2xl sm:text-[26px] font-medium leading-[1.2] text-[#2B1933] [text-wrap:balance]">
                  {pillar.title}
                </h3>
              </div>
              <p className="text-sm font-medium text-[#2B1933] mb-2.5">{pillar.summary}</p>
              <p className="text-[15px] leading-[1.7] text-[#563C61]">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
