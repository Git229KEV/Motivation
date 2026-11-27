import {useEffect, useRef, useState} from 'react';
import {Heart} from 'lucide-react';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {LetterSection} from './components/LetterSection';
import {OpenWhenSection} from './components/OpenWhenSection';
import {PromisesSection} from './components/PromisesSection';
import {VictoriesDashboard} from './components/VictoriesDashboard';
import {INITIAL_VICTORIES, VictoryItem} from './data/content';

const STORAGE_KEY_VICTORIES = 'always_in_your_corner_victories_v1';
const STORAGE_KEY_HELD_CLOSE = 'always_in_your_corner_held_close_v1';

function loadSavedVictories(): VictoryItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_VICTORIES);
    if (!raw) {
      return INITIAL_VICTORIES;
    }
    const parsed = JSON.parse(raw) as VictoryItem[];
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return INITIAL_VICTORIES;
  } catch {
    return INITIAL_VICTORIES;
  }
}

function loadHeldClose(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY_HELD_CLOSE) === 'true';
  } catch {
    return false;
  }
}

export default function App() {
  const [victories, setVictories] = useState<VictoryItem[]>(loadSavedVictories);
  const [heldClose, setHeldClose] = useState<boolean>(loadHeldClose);
  const [readingProgress, setReadingProgress] = useState(0);
  const victoryInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_VICTORIES, JSON.stringify(victories));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [victories]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_HELD_CLOSE, String(heldClose));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [heldClose]);

  useEffect(() => {
    function updateProgress() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setReadingProgress(0);
        return;
      }
      setReadingProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    }

    updateProgress();
    window.addEventListener('scroll', updateProgress, {passive: true});
    window.addEventListener('resize', updateProgress, {passive: true});
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  function scrollToSection(id: string, focusInput = false) {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
    if (focusInput) {
      window.setTimeout(() => {
        victoryInputRef.current?.focus();
      }, 450);
    }
  }

  function handleAddVictory(item: VictoryItem) {
    setVictories((prev) => [item, ...prev]);
  }

  function handleCheerVictory(id: string, nextReply: string) {
    setVictories((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              cheers: item.cheers + 1,
              reply: nextReply,
            }
          : item
      )
    );
  }

  function handleDeleteVictory(id: string) {
    setVictories((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="min-h-screen bg-[#FFF7FA] text-[#2B1933] flex flex-col">
      <Header
        onLogWinClick={() => scrollToSection('victories', true)}
        readingProgress={readingProgress}
      />

      <main className="flex-1">
        <HeroSection
          onReadLetter={() => scrollToSection('letter')}
          onJumpToVictories={() => scrollToSection('victories')}
        />

        <LetterSection
          heldClose={heldClose}
          onToggleHeldClose={() => setHeldClose((prev) => !prev)}
        />

        <PromisesSection />

        <VictoriesDashboard
          victories={victories}
          onAddVictory={handleAddVictory}
          onCheerVictory={handleCheerVictory}
          onDeleteVictory={handleDeleteVictory}
          inputRef={victoryInputRef}
        />

        <OpenWhenSection />
      </main>

      <footer className="border-t border-[#EBD9E8] py-10 bg-[#FFF7FA]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A5E85]">
          <p className="font-serif text-base italic text-[#2B1933] inline-flex items-center gap-2">
            <span>Made with quiet patience and endless support — always in your corner</span>
            <Heart
              className="h-3.5 w-3.5 text-[#DB2777] fill-[#F472B6]/60 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </p>
          <a
            href="#top"
            className="font-medium text-[#7E22CE] hover:text-[#2B1933] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9B2369]"
          >
            Back to Top
          </a>
        </div>
      </footer>
    </div>
  );
}
