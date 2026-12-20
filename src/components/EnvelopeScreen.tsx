import {useCallback, useRef, useState} from 'react';

interface EnvelopeScreenProps {
  teacherName: string;
  onOpen: () => void;
}

const DODGE_OFFSETS: ReadonlyArray<{x: number; y: number}> = [
  {x: 68, y: -38},
  {x: -74, y: -30},
  {x: 56, y: 34},
  {x: -60, y: 28},
  {x: 0, y: -44},
  {x: 78, y: 8},
  {x: -76, y: -6},
];

export function EnvelopeScreen({teacherName, onOpen}: EnvelopeScreenProps) {
  const [dodgeStep, setDodgeStep] = useState(0);
  const [notYetClicked, setNotYetClicked] = useState(false);
  const [offset, setOffset] = useState<{x: number; y: number}>({x: 0, y: 0});
  const containerRef = useRef<HTMLDivElement | null>(null);

  const dodgeButton = useCallback(() => {
    setDodgeStep((prev) => {
      const next = prev + 1;
      const isNarrow =
        typeof window !== 'undefined' && window.innerWidth < 480;
      const raw = DODGE_OFFSETS[next % DODGE_OFFSETS.length];
      setOffset({
        x: isNarrow ? Math.round(raw.x * 0.42) : raw.x,
        y: isNarrow ? Math.round(raw.y * 0.65) : raw.y,
      });
      return next;
    });
  }, []);

  const handleNotYetClick = () => {
    if (!notYetClicked) {
      setNotYetClicked(true);
      dodgeButton();
      return;
    }
    onOpen();
  };

  return (
    <section
      className="animate-screen-reveal mx-auto flex w-full max-w-xl flex-col items-center px-4 py-8 sm:py-12"
      aria-labelledby="envelope-heading"
    >
      <div className="card-surface w-full rounded-[28px] px-7 py-11 text-center sm:px-12 sm:py-14">
        <div
          className="animate-float-gentle mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-sage-light/80 text-5xl select-none"
          aria-hidden="true"
        >
          💌
        </div>

        <p className="text-sm font-medium tracking-[0.06em] text-sage-deep">
          A little something, with love
        </p>

        <h1
          id="envelope-heading"
          className="font-display mt-3 text-[clamp(2.1rem,5vw,3.15rem)] font-semibold leading-[1.15] tracking-tight text-ink [text-wrap:balance]"
        >
          Dear {teacherName},
        </h1>

        <p className="mx-auto mt-5 max-w-md text-[15.5px] leading-[1.7] text-ink-muted sm:text-base">
          Someone has a little birthday surprise waiting for them...
        </p>
        <p className="mt-2 font-display text-lg italic text-ink">
          Are you ready?
        </p>

        <div
          ref={containerRef}
          className="relative mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4"
        >
          <button
            type="button"
            onClick={onOpen}
            className="min-h-[46px] cursor-pointer whitespace-nowrap rounded-full bg-sage-deep px-7 py-3 text-[15px] font-medium text-white shadow-[0_10px_24px_-12px_rgba(61,73,59,0.5)] transition duration-200 hover:-translate-y-0.5 hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep"
          >
            Yes, show me! ✨
          </button>

          <button
            type="button"
            onMouseEnter={dodgeStep < 6 && !notYetClicked ? dodgeButton : undefined}
            onClick={handleNotYetClick}
            style={{
              transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
            }}
            className="min-h-[46px] cursor-pointer whitespace-nowrap rounded-full bg-blush-soft px-6 py-3 text-[15px] font-medium text-ink transition-[transform,background-color] duration-200 ease-out hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep"
          >
            {notYetClicked ? 'Maybe now? 😊' : 'Not yet 🙈'}
          </button>
        </div>

        <footer className="mt-10 border-t border-ink/8 pt-5 text-xs tracking-wide text-ink-muted">
          Made with love by Prudhvi
        </footer>
      </div>
    </section>
  );
}
