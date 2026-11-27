import {useState} from 'react';
import {Heart} from 'lucide-react';
import {IMAGES, LETTER_STANZAS, ORIGINAL_VERBATIM_MESSAGE} from '../data/content';
import {EditorialImage} from './EditorialImage';
import {HeartBurst, HeartDivider} from './FloatingHearts';

interface LetterSectionProps {
  heldClose: boolean;
  onToggleHeldClose: () => void;
}

export function LetterSection({heldClose, onToggleHeldClose}: LetterSectionProps) {
  const [viewMode, setViewMode] = useState<'formatted' | 'exact'>('formatted');
  const [burstKey, setBurstKey] = useState(0);

  function handleKeepCloseClick() {
    if (!heldClose) {
      setBurstKey((prev) => prev + 1);
    }
    onToggleHeldClose();
  }

  return (
    <section
      id="letter"
      className="py-20 lg:py-28 bg-[#F7EFFA] border-y border-[#E7D5EC] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Section Header + Reading Mode Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E3CEE8]">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#7E3A7E] mb-3">
              Chapter 01 · The Heart of This Page
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.12] tracking-[-0.015em] text-[#2B1933] [text-wrap:balance]">
              What I Wanted You to Know
            </h2>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Letter reading view"
            className="inline-flex items-center p-1 bg-[#EDE0F2] rounded-lg self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'formatted'}
              onClick={() => setViewMode('formatted')}
              className={`min-h-[36px] px-4 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B2369] ${
                viewMode === 'formatted'
                  ? 'bg-white text-[#2B1933] shadow-xs'
                  : 'text-[#5E436B] hover:text-[#2B1933]'
              }`}
            >
              Editorial Letter
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'exact'}
              onClick={() => setViewMode('exact')}
              className={`min-h-[36px] px-4 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B2369] ${
                viewMode === 'exact'
                  ? 'bg-white text-[#2B1933] shadow-xs'
                  : 'text-[#5E436B] hover:text-[#2B1933]'
              }`}
            >
              My Exact Words
            </button>
          </div>
        </div>

        {/* Asymmetric 70/30 Reading Canvas */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Main Letter Reading Column (70%) */}
          <div className="lg:col-span-8">
            <article className="bg-[#FFFBFD] rounded-2xl border border-[#EBD9E8] p-8 sm:p-12 lg:p-14">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#7A5E85] pb-6 border-b border-[#F0E1EE]">
                <span>To Someone Truly Irreplaceable</span>
                <span>Read whenever you need reassurance</span>
              </div>

              {viewMode === 'formatted' ? (
                <div className="mt-8 space-y-7 max-w-prose">
                  {LETTER_STANZAS.map((stanza, index) => (
                    <p
                      key={stanza.id}
                      className={`text-[17px] sm:text-[18px] leading-[1.85] text-[#35223E] ${
                        index === 0
                          ? 'first-letter:font-serif first-letter:text-6xl first-letter:font-medium first-letter:float-left first-letter:mr-3.5 first-letter:leading-[0.82] first-letter:text-[#B82574] first-letter:pt-1'
                          : ''
                      }`}
                    >
                      {stanza.text}
                    </p>
                  ))}
                </div>
              ) : (
                <div className="mt-8 max-w-prose">
                  <p className="text-xs text-[#7A5E85] mb-5">
                    Unedited, word for word — exactly as it came from my heart:
                  </p>
                  <blockquote className="font-serif text-2xl sm:text-[27px] leading-[1.6] text-[#2B1933] italic">
                    “{ORIGINAL_VERBATIM_MESSAGE}”
                  </blockquote>
                </div>
              )}

              {/* Pull Quote framed with delicate heart flourishes */}
              <div className="mt-10 py-8">
                <HeartDivider className="mb-7" />
                <p className="font-serif text-2xl sm:text-[28px] italic leading-[1.4] text-[#2B1933] [text-wrap:balance] text-center">
                  “I&apos;ll be supporting you in each and every milestone you achieve, and I&apos;m
                  the first person to celebrate your every victory — no matter how small.”
                </p>
                <HeartDivider className="mt-7" />
              </div>

              {/* Letter Sign-off & Emotional Acknowledgment Action */}
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <p className="font-serif text-2xl italic text-[#2B1933]">
                    Always cheering for you first,
                  </p>
                  <p className="text-xs text-[#7A5E85] mt-1">
                    In every busy week and every bright season ahead
                  </p>
                </div>

                <div className="relative self-start sm:self-auto">
                  <HeartBurst burstKey={burstKey} />
                  <button
                    type="button"
                    onClick={handleKeepCloseClick}
                    aria-pressed={heldClose}
                    className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B2369] ${
                      heldClose
                        ? 'bg-[#FCE7F3] text-[#A21C67] border border-[#F472B6]/50'
                        : 'bg-gradient-to-r from-[#B82574] to-[#7E22CE] text-white hover:from-[#9D1D62] hover:to-[#6B1BB5]'
                    }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${heldClose ? 'fill-[#DB2777] text-[#DB2777]' : 'fill-white/20'}`}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{heldClose ? 'Kept Close in Your Heart' : 'Keep This Close'}</span>
                  </button>
                </div>
              </div>

              {heldClose && (
                <p
                  role="status"
                  className="mt-5 text-sm text-[#8F1E5C] bg-[#FDF2F8] border border-[#F9D5E8] rounded-lg px-4 py-3"
                >
                  Saved right here for you. Come back to these words anytime the world gets loud or
                  a day feels long.
                </p>
              )}
            </article>
          </div>

          {/* Right Margin Notes & Editorial Still Life (30%) */}
          <aside className="lg:col-span-4 space-y-8">
            <div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E7D5EC]">
                <EditorialImage
                  src={IMAGES.strengthBloom}
                  alt="A blush-pink garden rose and purple lilac stems leaning into warm morning light against a pale lavender plaster wall"
                  fallbackTitle="Quiet strength blooming in rose and lilac light"
                  className="w-full h-full"
                />
              </div>
              <p className="mt-3 text-xs font-serif italic text-[#7A5E85]">
                Fig. 02 — Strength rarely makes noise; it blooms steadily toward the light.
              </p>
            </div>

            <div className="pt-2 space-y-6 divide-y divide-[#E3CEE8]">
              {LETTER_STANZAS.map((stanza, idx) => (
                <div key={stanza.marginIndex} className="pt-6 first:pt-0">
                  <div className="flex items-center gap-2 text-xs text-[#7A5E85] mb-1.5">
                    <span className={`font-medium ${idx % 2 === 0 ? 'text-[#C0267A]' : 'text-[#7E22CE]'}`}>
                      {stanza.marginIndex}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span>{stanza.marginTitle}</span>
                  </div>
                  <p className="text-sm leading-[1.65] text-[#563C61]">{stanza.marginText}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
