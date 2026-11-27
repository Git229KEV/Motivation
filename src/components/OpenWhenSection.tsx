import {useEffect, useState} from 'react';
import {ArrowUpRight, Heart, MailOpen, X} from 'lucide-react';
import {IMAGES, OPEN_WHEN_ENVELOPES, OpenWhenEnvelope} from '../data/content';
import {EditorialImage} from './EditorialImage';
import {HeartDivider} from './FloatingHearts';

export function OpenWhenSection() {
  const [selectedEnvelope, setSelectedEnvelope] = useState<OpenWhenEnvelope | null>(null);
  const [openedIds, setOpenedIds] = useState<string[]>([]);

  useEffect(() => {
    if (!selectedEnvelope) {
      return;
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setSelectedEnvelope(null);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedEnvelope]);

  function openEnvelope(envelope: OpenWhenEnvelope) {
    setSelectedEnvelope(envelope);
    setOpenedIds((prev) => (prev.includes(envelope.id) ? prev : [...prev, envelope.id]));
  }

  return (
    <section id="open-when" className="py-20 lg:py-28 bg-[#FFF7FA] scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#EBD9E8]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#7E3A7E] mb-3">
              Chapter 04 · Sealed Notes for Whenever You Need Them
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.12] tracking-[-0.015em] text-[#2B1933] [text-wrap:balance]">
              Open When You Need a Reminder
            </h2>
          </div>

          <p className="text-xs text-[#7A5E85] tabular-nums">
            {openedIds.length} of {OPEN_WHEN_ENVELOPES.length} letters opened
          </p>
        </div>

        {/* 2x2 Tactile Editorial Envelopes */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {OPEN_WHEN_ENVELOPES.map((envelope, idx) => {
            const isOpened = openedIds.includes(envelope.id);
            return (
              <button
                key={envelope.id}
                type="button"
                onClick={() => openEnvelope(envelope)}
                className="group text-left bg-[#FFFBFD] rounded-2xl border border-[#EBD9E8] p-7 sm:p-8 hover:border-[#C0267A]/50 hover:bg-white transition-colors duration-150 flex flex-col justify-between min-h-[190px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B2369]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-[#7A5E85]">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-medium tabular-nums ${
                          idx % 2 === 0 ? 'text-[#C0267A]' : 'text-[#7E22CE]'
                        }`}
                      >
                        Letter {envelope.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{isOpened ? 'Opened' : 'Sealed with love'}</span>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#9C82A6] group-hover:text-[#B82574] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-4 font-serif text-2xl sm:text-[27px] font-medium leading-[1.22] text-[#2B1933] [text-wrap:balance]">
                    {envelope.trigger}
                  </h3>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F2E4F1] flex items-center justify-between gap-4 text-xs text-[#7A5E85]">
                  <span>{envelope.subtitle}</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#B82574] whitespace-nowrap shrink-0">
                    <Heart
                      className={`h-3.5 w-3.5 ${
                        isOpened ? 'fill-[#DB2777]/30 text-[#DB2777]' : 'text-[#B82574]'
                      }`}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>Open Letter</span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Wide Pink & Lavender Sunrise Closing Banner with Measured Contrast Scrim */}
        <div className="mt-16 lg:mt-20 relative rounded-2xl overflow-hidden border border-[#EBD9E8] min-h-[340px] sm:min-h-[400px] flex items-end">
          <EditorialImage
            src={IMAGES.quietHorizon}
            alt="A dreamy pastel pink and lavender-purple coastal sunrise reflecting across calm water beside a wooden boardwalk"
            fallbackTitle="Every pink and lavender sunrise ahead of you"
            className="absolute inset-0 w-full h-full"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#24112B]/88 via-[#2E1638]/42 to-transparent"
            aria-hidden="true"
          />
          <div className="relative z-10 p-8 sm:p-12 lg:p-14 max-w-3xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#F7D7EC] mb-3">
              Always Ahead · Always Supported
            </p>
            <p className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.16] text-white [text-wrap:balance]">
              Walk toward everything meant for you. Look to the front row — I will always be the
              first one cheering.
            </p>
          </div>
        </div>
      </div>

      {/* Accessible Letter Reader Modal */}
      {selectedEnvelope && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#2B1933]/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-letter-title"
          onClick={() => setSelectedEnvelope(null)}
        >
          <div
            className="relative w-full max-w-xl bg-[#FFFBFD] rounded-2xl border border-[#EBD9E8] p-7 sm:p-10 shadow-xl max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#EBD9E8]">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#7A5E85]">
                  <MailOpen className="h-3.5 w-3.5 text-[#B82574]" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-medium text-[#B82574] tabular-nums">
                    Letter {selectedEnvelope.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedEnvelope.subtitle}</span>
                </div>
                <h3
                  id="modal-letter-title"
                  className="mt-2 font-serif text-2xl sm:text-3xl font-medium leading-tight text-[#2B1933]"
                >
                  {selectedEnvelope.trigger}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedEnvelope(null)}
                aria-label="Close letter"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-[#5E436B] hover:text-[#2B1933] hover:bg-[#F7EFFA] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B2369]"
              >
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <p className="font-serif text-xl italic text-[#B82574]">
                {selectedEnvelope.salutation}
              </p>

              {selectedEnvelope.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[15px] sm:text-base leading-[1.8] text-[#35223E]"
                >
                  {paragraph}
                </p>
              ))}

              <HeartDivider className="pt-2" />

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="font-serif text-xl italic text-[#2B1933]">
                  {selectedEnvelope.closing}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedEnvelope(null)}
                  className="min-h-[40px] px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#B82574] to-[#7E22CE] rounded-lg hover:from-[#9D1D62] hover:to-[#6B1BB5] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B2369]"
                >
                  Close Letter
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
