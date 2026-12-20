import {Copy, PencilLine, RotateCcw} from 'lucide-react';
import {FALLBACK_WISH_TEXT} from '../data/defaults';
import {CardSettings, WishItem} from '../types/card';

interface KeepsakeScreenProps {
  settings: CardSettings;
  selectedWishes: WishItem[];
  onCopyCard: (text: string) => void;
  onChangeWishes: () => void;
  onRestart: () => void;
}

export function KeepsakeScreen({
  settings,
  selectedWishes,
  onCopyCard,
  onChangeWishes,
  onRestart,
}: KeepsakeScreenProps) {
  const wishLines =
    selectedWishes.length > 0
      ? selectedWishes.map((wish) => `${wish.emoji} ${wish.label}`)
      : [FALLBACK_WISH_TEXT];

  const handleCopy = () => {
    const formattedWishes = wishLines.map((line) => `• ${line}`).join('\n');
    const cardText = [
      `Dear ${settings.teacherName},`,
      '',
      settings.mainMessage,
      '',
      'Our birthday wishes for you:',
      formattedWishes,
      '',
      settings.closingMessage,
      '',
      'With lots of love,',
      settings.signature,
    ].join('\n');
    onCopyCard(cardText);
  };

  return (
    <section
      className="animate-screen-reveal mx-auto flex w-full max-w-2xl flex-col items-center px-4 py-6 sm:py-10"
      aria-labelledby="keepsake-heading"
    >
      <article className="card-surface w-full rounded-[26px] p-3 sm:p-4">
        <div className="rounded-[18px] border border-blush/65 bg-white px-6 py-9 sm:px-11 sm:py-12">
          <p className="text-center text-xs font-medium tracking-[0.06em] text-sage-deep">
            December 21 · Birthday Keepsake
          </p>

          <h1
            id="keepsake-heading"
            className="font-display mt-3 text-center text-[clamp(1.9rem,4.2vw,2.65rem)] font-semibold leading-[1.2] tracking-tight text-ink [text-wrap:balance]"
          >
            Dear {settings.teacherName},
          </h1>

          <div
            className="mx-auto my-6 h-px w-20 bg-sage-light"
            aria-hidden="true"
          />

          <p className="text-[15.5px] leading-[1.8] text-ink/90 whitespace-pre-line sm:text-base">
            {settings.mainMessage}
          </p>

          <div className="mt-7 border-t border-ink/8 pt-6">
            <h2 className="font-display text-lg font-semibold text-ink">
              Our wishes for you
            </h2>
            <ul className="mt-3.5 space-y-2.5 pl-1 text-[15px] leading-relaxed text-ink/90">
              {wishLines.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-7 border-t border-ink/8 pt-6 text-[15.5px] leading-[1.78] text-ink-muted whitespace-pre-line">
            {settings.closingMessage}
          </p>

          <div className="mt-8 text-right">
            <p className="text-sm text-ink-muted">With lots of love,</p>
            <p className="font-display mt-1 text-xl font-semibold text-ink">
              {settings.signature}
            </p>
          </div>
        </div>
      </article>

      <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-sage-deep px-7 py-3 text-[15px] font-medium text-white shadow-[0_10px_24px_-12px_rgba(61,73,59,0.5)] transition duration-200 hover:-translate-y-0.5 hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep"
        >
          <Copy className="h-4 w-4" aria-hidden="true" />
          <span>Copy your birthday card</span>
        </button>

        <button
          type="button"
          onClick={onChangeWishes}
          className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-white/95 px-6 py-3 text-[15px] font-medium text-ink shadow-[0_8px_18px_-12px_rgba(61,73,59,0.28)] transition duration-200 hover:bg-sage-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep"
        >
          <PencilLine className="h-4 w-4" aria-hidden="true" />
          <span>Change wishes</span>
        </button>
      </div>

      <button
        type="button"
        onClick={onRestart}
        className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-ink-muted underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Replay from the envelope</span>
      </button>
    </section>
  );
}
