import {ArrowLeft, ArrowRight, RotateCcw} from 'lucide-react';
import {MemoryImage} from './MemoryImage';

interface GreetingScreenProps {
  teacherName: string;
  mainMessage: string;
  portraitSrc: string;
  portraitAlt: string;
  onBack: () => void;
  onNext: () => void;
  onReplayConfetti: () => void;
}

export function GreetingScreen({
  teacherName,
  mainMessage,
  portraitSrc,
  portraitAlt,
  onBack,
  onNext,
  onReplayConfetti,
}: GreetingScreenProps) {
  return (
    <section
      className="animate-screen-reveal mx-auto flex w-full max-w-2xl flex-col items-center px-4 py-6 sm:py-10"
      aria-labelledby="greeting-heading"
    >
      <div className="card-surface w-full rounded-[28px] px-7 py-10 text-center sm:px-14 sm:py-12">
        <div className="mx-auto mb-6 flex justify-center">
          <div className="rounded-full bg-blush/55 p-1.5 shadow-[0_14px_34px_-18px_rgba(61,73,59,0.28)]">
            <div className="h-36 w-36 overflow-hidden rounded-full bg-sage-light ring-4 ring-white sm:h-44 sm:w-44">
              <MemoryImage
                src={portraitSrc}
                alt={portraitAlt}
                fallbackLabel={teacherName}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        <p className="text-sm font-medium text-sage-deep">
          December 21 · A heartfelt note for you
        </p>

        <h1
          id="greeting-heading"
          className="font-display mt-3 text-[clamp(2rem,4.6vw,3rem)] font-semibold leading-[1.16] tracking-tight text-ink [text-wrap:balance]"
        >
          Happy Birthday, {teacherName}!
        </h1>

        <div
          className="mx-auto my-6 h-px w-16 bg-blush"
          aria-hidden="true"
        />

        <p className="mx-auto max-w-lg text-[16px] leading-[1.78] text-ink/90 whitespace-pre-line">
          {mainMessage}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-sage-light px-5 py-2.5 text-sm font-medium text-ink transition duration-200 hover:bg-sage/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-sage-deep px-7 py-3 text-[15px] font-medium text-white shadow-[0_10px_24px_-12px_rgba(61,73,59,0.5)] transition duration-200 hover:-translate-y-0.5 hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep"
          >
            <span>See our memories</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={onReplayConfetti}
          className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-ink-muted underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Shower petals again</span>
        </button>
      </div>
    </section>
  );
}
