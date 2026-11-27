import {FormEvent, RefObject, useMemo, useState} from 'react';
import {Heart, Plus, Trash2} from 'lucide-react';
import {CHEER_REPLIES, VictoryCategory, VictoryItem} from '../data/content';
import {HeartBurst} from './FloatingHearts';

interface VictoriesDashboardProps {
  victories: VictoryItem[];
  onAddVictory: (item: VictoryItem) => void;
  onCheerVictory: (id: string, nextReply: string) => void;
  onDeleteVictory: (id: string) => void;
  inputRef: RefObject<HTMLInputElement | null>;
}

const CATEGORIES: Array<'All' | VictoryCategory> = ['All', 'Strength', 'Pure Joy', 'Goals', 'Peace'];
const FORM_CATEGORIES: VictoryCategory[] = ['Strength', 'Pure Joy', 'Goals', 'Peace'];

export function VictoriesDashboard({
  victories,
  onAddVictory,
  onCheerVictory,
  onDeleteVictory,
  inputRef,
}: VictoriesDashboardProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | VictoryCategory>('All');
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [category, setCategory] = useState<VictoryCategory>('Strength');
  const [celebrationBanner, setCelebrationBanner] = useState<{
    headline: string;
    message: string;
  } | null>(null);
  const [recentCheeredId, setRecentCheeredId] = useState<string | null>(null);
  const [formBurstKey, setFormBurstKey] = useState(0);
  const [cheerBurstMap, setCheerBurstMap] = useState<Record<string, number>>({});

  const filteredVictories = useMemo(() => {
    if (activeCategory === 'All') {
      return victories;
    }
    return victories.filter((item) => item.category === activeCategory);
  }, [victories, activeCategory]);

  const totalCheers = useMemo(
    () => victories.reduce((sum, item) => sum + item.cheers, 0),
    [victories]
  );

  const categoriesRepresented = useMemo(() => {
    const unique = new Set(victories.map((v) => v.category));
    return unique.size;
  }, [victories]);

  function pickReply(cat: VictoryCategory, seed: number): string {
    const options = CHEER_REPLIES[cat];
    return options[seed % options.length];
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      inputRef.current?.focus();
      return;
    }

    const today = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });

    const reply = pickReply(category, victories.length + trimmedTitle.length);
    const newItem: VictoryItem = {
      id: `win-${Date.now()}`,
      title: trimmedTitle,
      note: note.trim(),
      category,
      dateLabel: today,
      cheers: 1,
      reply,
    };

    onAddVictory(newItem);
    setFormBurstKey((prev) => prev + 1);
    setTitle('');
    setNote('');
    setActiveCategory('All');
    setCelebrationBanner({
      headline: `Celebrating: “${trimmedTitle}”`,
      message: reply,
    });
  }

  function handleCheer(item: VictoryItem) {
    const nextReply = pickReply(item.category, item.cheers);
    onCheerVictory(item.id, nextReply);
    setRecentCheeredId(item.id);
    setCheerBurstMap((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) + 1,
    }));
    setCelebrationBanner({
      headline: 'First in line to cheer for you',
      message: nextReply,
    });
    window.setTimeout(() => {
      setRecentCheeredId((current) => (current === item.id ? null : current));
    }, 350);
  }

  return (
    <section
      id="victories"
      className="py-20 lg:py-28 bg-[#F7EFFA] border-y border-[#E7D5EC] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.14em] text-[#7E3A7E] mb-3">
            Chapter 03 · Your Personal Milestone Board
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.12] tracking-[-0.015em] text-[#2B1933] [text-wrap:balance]">
            Small Victories Worth Celebrating
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-[1.7] text-[#563C61]">
            Write down anything you are proud of today — big or tiny. Every milestone you log here
            saves directly to your space and brings an immediate cheer from your first supporter.
          </p>
        </div>

        {/* Clean Summary Metrics Strip (Unboxed, Tabular Numerals) */}
        <div className="mt-10 py-7 border-y border-[#E3CEE8] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#E3CEE8]">
          <div className="lg:pr-8">
            <p className="text-xs text-[#7A5E85]">Milestones Collected</p>
            <p className="mt-1 font-serif text-4xl font-medium text-[#2B1933] tabular-nums">
              {victories.length}
            </p>
          </div>
          <div className="lg:px-8">
            <p className="text-xs text-[#7A5E85]">Hearts &amp; Cheers Shared</p>
            <p className="mt-1 font-serif text-4xl font-medium text-[#C0267A] tabular-nums">
              {totalCheers}
            </p>
          </div>
          <div className="lg:px-8">
            <p className="text-xs text-[#7A5E85]">Seasons of Growth</p>
            <p className="mt-1 font-serif text-4xl font-medium text-[#7E22CE] tabular-nums">
              {categoriesRepresented} / 4
            </p>
          </div>
          <div className="lg:pl-8">
            <p className="text-xs text-[#7A5E85]">Front-Row Supporter</p>
            <p className="mt-1 font-serif text-4xl font-medium text-[#2B1933] tabular-nums">
              Always #1
            </p>
          </div>
        </div>

        {/* Interactive Celebration Reaction Banner */}
        {celebrationBanner && (
          <div
            role="status"
            aria-live="polite"
            className="mt-8 bg-[#FFFBFD] border border-[#EC4899]/30 rounded-xl px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3.5">
              <Heart
                className="h-5 w-5 text-[#DB2777] fill-[#F472B6]/40 shrink-0 mt-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-medium text-[#A21C67]">{celebrationBanner.headline}</p>
                <p className="mt-1 font-serif text-xl italic text-[#2B1933]">
                  “{celebrationBanner.message}”
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setCelebrationBanner(null)}
              className="min-h-[36px] px-3.5 py-1.5 text-xs font-medium text-[#5E436B] hover:text-[#2B1933] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B2369]"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Main Dashboard Workspace: Left Log Form (5 cols) + Right Victories Stream (7 cols) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Log a New Small Victory Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 bg-[#FFFBFD] rounded-2xl border border-[#EBD9E8] p-6 sm:p-8"
          >
            <h3 className="font-serif text-2xl font-medium text-[#2B1933]">
              Add a Small Victory
            </h3>
            <p className="mt-1.5 text-sm text-[#7A5E85]">
              Finished a task, rested without guilt, laughed hard, or learned something new — it
              all counts.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="victory-title"
                  className="block text-xs font-medium text-[#563C61] mb-2"
                >
                  What did you achieve or enjoy?
                </label>
                <input
                  ref={inputRef}
                  id="victory-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Got through a demanding day with calm"
                  maxLength={140}
                  required
                  className="w-full min-h-[44px] px-4 py-2.5 text-sm bg-white text-[#2B1933] placeholder:text-[#9C82A6] border border-[#E2CCE0] rounded-lg focus:border-[#B82574] focus:outline-none focus:ring-2 focus:ring-[#EC4899]/20 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="victory-note"
                  className="block text-xs font-medium text-[#563C61] mb-2"
                >
                  A quick reflection (optional)
                </label>
                <textarea
                  id="victory-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="How did it feel to reach this moment?"
                  maxLength={280}
                  className="w-full px-4 py-2.5 text-sm bg-white text-[#2B1933] placeholder:text-[#9C82A6] border border-[#E2CCE0] rounded-lg focus:border-[#B82574] focus:outline-none focus:ring-2 focus:ring-[#EC4899]/20 transition-colors resize-none"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#563C61] mb-2">
                  Kind of milestone
                </span>
                <div
                  role="radiogroup"
                  aria-label="Milestone category"
                  className="grid grid-cols-2 gap-2"
                >
                  {FORM_CATEGORIES.map((cat) => {
                    const selected = category === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setCategory(cat)}
                        className={`min-h-[40px] px-3 py-2 text-xs font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B2369] ${
                          selected
                            ? 'bg-[#FCE7F3] text-[#9D1D62] border-[#EC4899]/45'
                            : 'bg-white text-[#5E436B] border-[#EBD9E8] hover:border-[#D4B5D9]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="relative">
                <HeartBurst burstKey={formBurstKey} />
                <button
                  type="submit"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-gradient-to-r from-[#B82574] to-[#7E22CE] rounded-lg hover:from-[#9D1D62] hover:to-[#6B1BB5] active:scale-[0.99] transition-[background-color,transform] duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B2369]"
                >
                  <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span>Celebrate This Win</span>
                </button>
              </div>
            </div>
          </form>

          {/* Victories Feed + Segmented Filter Tabs */}
          <div className="lg:col-span-7">
            {/* Functional Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E3CEE8]">
              <div
                role="tablist"
                aria-label="Filter small victories"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EDE0F2] rounded-lg"
              >
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(cat)}
                      className={`min-h-[36px] px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B2369] ${
                        active
                          ? 'bg-white text-[#2B1933] shadow-xs'
                          : 'text-[#5E436B] hover:text-[#2B1933]'
                      }`}
                    >
                      {cat === 'All' ? 'All Wins' : cat}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs text-[#7A5E85] tabular-nums">
                Showing {filteredVictories.length}{' '}
                {filteredVictories.length === 1 ? 'milestone' : 'milestones'}
              </span>
            </div>

            {/* Milestones List */}
            {filteredVictories.length === 0 ? (
              <div className="mt-6 bg-[#FFFBFD] rounded-2xl border border-[#EBD9E8] p-10 text-center">
                <p className="font-serif text-2xl text-[#2B1933]">
                  No milestones in {activeCategory} yet
                </p>
                <p className="mt-2 text-sm text-[#7A5E85] max-w-sm mx-auto">
                  Whenever a moment of {activeCategory.toLowerCase()} arrives, log it on the left
                  and I will be the first to celebrate it with you.
                </p>
              </div>
            ) : (
              <ul className="mt-6 space-y-4">
                {filteredVictories.map((item) => (
                  <li
                    key={item.id}
                    className="bg-[#FFFBFD] rounded-2xl border border-[#EBD9E8] p-6 transition-colors duration-150 hover:border-[#DBB8DF]"
                  >
                    {/* Clean Unboxed Metadata */}
                    <div className="flex items-center justify-between gap-4 text-xs text-[#7A5E85]">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-[#B82574]">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.dateLabel}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onDeleteVictory(item.id)}
                        aria-label={`Remove milestone: ${item.title}`}
                        className="min-h-[32px] min-w-[32px] inline-flex items-center justify-center text-[#9C82A6] hover:text-[#B82574] transition-colors rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B2369]"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </button>
                    </div>

                    <h4 className="mt-2 font-serif text-2xl font-medium leading-[1.25] text-[#2B1933]">
                      {item.title}
                    </h4>

                    {item.note && (
                      <p className="mt-2 text-sm leading-[1.65] text-[#563C61]">{item.note}</p>
                    )}

                    {/* My Cheer Note & Heart Action Row */}
                    <div className="mt-5 pt-4 border-t border-[#F2E4F1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-xs sm:text-[13px] italic text-[#6B4E77] leading-relaxed">
                        My cheer: “{item.reply}”
                      </p>

                      <div className="relative self-start sm:self-auto">
                        <HeartBurst burstKey={cheerBurstMap[item.id] ?? 0} />
                        <button
                          type="button"
                          onClick={() => handleCheer(item)}
                          className={`min-h-[38px] inline-flex items-center justify-center gap-2 px-4 py-1.5 text-xs font-medium rounded-lg border border-[#EBD9E8] bg-white text-[#2B1933] hover:border-[#EC4899]/60 hover:bg-[#FDF2F8] hover:text-[#B82574] transition-[transform,color,border-color,background-color] duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B2369] ${
                            recentCheeredId === item.id
                              ? 'scale-105 border-[#EC4899] bg-[#FDF2F8] text-[#B82574]'
                              : ''
                          }`}
                        >
                          <Heart
                            className="h-3.5 w-3.5 text-[#DB2777] fill-[#F472B6]/45"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span className="tabular-nums">Cheer · {item.cheers}</span>
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
