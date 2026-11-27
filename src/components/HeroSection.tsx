import {ArrowDown, ArrowRight, Heart} from 'lucide-react';
import {IMAGES, REASSURANCE_STRIP} from '../data/content';
import {EditorialImage} from './EditorialImage';
import {AmbientHeartsBackdrop} from './FloatingHearts';

interface HeroSectionProps {
  onReadLetter: () => void;
  onJumpToVictories: () => void;
}

export function HeroSection({onReadLetter, onJumpToVictories}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative pt-10 pb-16 lg:pt-16 lg:pb-24 bg-gradient-to-b from-[#FFF7FA] via-[#FDF4FA] to-[#FFF7FA]"
    >
      <AmbientHeartsBackdrop />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Balanced 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#7E3A7E] mb-6">
                A Personal Sanctuary · Written Just for You
              </p>

              <h1 className="font-serif text-[clamp(2.5rem,4.5vw,4rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#2B1933] [text-wrap:balance] max-w-xl">
                Take all the time you need to grow. I am still right here.
              </h1>

              <p className="mt-7 text-base sm:text-[17px] leading-[1.7] text-[#563C61] max-w-lg">
                Even in the quiet weeks when life feels too full to talk or meet, I never see this
                as a break between us. I see you building your life, finding real joy, and
                becoming the strongest version of yourself — and I am proud to stand right beside
                every small milestone you reach.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#EBD9E8] flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onReadLetter}
                className="min-h-[44px] inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-[#B82574] to-[#7E22CE] rounded-lg hover:from-[#9D1D62] hover:to-[#6B1BB5] active:scale-[0.98] transition-[background-color,transform] duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B2369]"
              >
                <Heart className="h-4 w-4 fill-white/25" strokeWidth={1.75} aria-hidden="true" />
                <span>Read My Letter</span>
                <ArrowDown className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onJumpToVictories}
                className="min-h-[44px] inline-flex items-center gap-2 py-2 text-sm font-medium text-[#7E22CE] hover:text-[#5B149C] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9B2369]"
              >
                <span>Open Your Small Victories</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Matching-Height Editorial Image */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#EBD9E8]">
              <EditorialImage
                src={IMAGES.heroSunlit}
                alt="A sunlit morning desk bathed in soft blush pink and lavender light with rose ceramic tea, an open linen journal, pink peonies, and purple lavender stems"
                fallbackTitle="A quiet sunlit morning made for your own pace"
                className="w-full h-full lg:absolute lg:inset-0"
              />
            </div>
            <p className="mt-3 text-xs font-serif italic text-[#7A5E85]">
              Fig. 01 — Soft pink peonies &amp; lavender light: a reminder that your time and peace belong to you.
            </p>
          </div>
        </div>

        {/* Full-Width 4-Column Quiet Reassurance Strip Below Split */}
        <div className="mt-14 lg:mt-20 pt-10 border-t border-[#EBD9E8]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#EBD9E8]">
            {REASSURANCE_STRIP.map((item, idx) => (
              <div
                key={item.number}
                className={`${idx === 0 ? 'lg:pr-8' : idx === 3 ? 'lg:pl-8' : 'lg:px-8'}`}
              >
                <div className="flex items-center gap-2 text-xs text-[#7A5E85] tabular-nums mb-2">
                  <span className={`font-medium ${idx % 2 === 0 ? 'text-[#C0267A]' : 'text-[#7E22CE]'}`}>
                    {item.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.label}</span>
                </div>
                <p className="font-serif text-[21px] leading-[1.3] text-[#2B1933] [text-wrap:balance]">
                  {item.line}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
