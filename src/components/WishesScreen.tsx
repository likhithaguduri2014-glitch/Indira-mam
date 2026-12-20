import {ArrowLeft, ArrowRight, Check} from 'lucide-react';
import {WishItem} from '../types/card';

interface WishesScreenProps {
  wishes: WishItem[];
  selectedWishIds: string[];
  onToggleWish: (id: string) => void;
  onBack: () => void;
  onNext: () => void;
}

export function WishesScreen({
  wishes,
  selectedWishIds,
  onToggleWish,
  onBack,
  onNext,
}: WishesScreenProps) {
  const selectedCount = selectedWishIds.length;

  return (
    <section
      className="animate-screen-reveal mx-auto flex w-full max-w-2xl flex-col items-center px-4 py-6 sm:py-10"
      aria-labelledby="wishes-heading"
    >
      <div className="card-surface w-full rounded-[28px] px-6 py-9 sm:px-11 sm:py-11">
        <div className="text-center">
          <p className="text-sm font-medium text-sage-deep">
            Pick as many as you like
          </p>
          <h1
            id="wishes-heading"
            className="font-display mt-2 text-[clamp(2rem,4.4vw,2.75rem)] font-semibold leading-[1.15] tracking-tight text-ink [text-wrap:balance]"
          >
            Bouquet of wishes
          </h1>
          <p className="mx-auto mt-2.5 max-w-md text-[15px] leading-relaxed text-ink-muted">
            Select the wishes you would like to gather into your final birthday keepsake card.
          </p>

          <p
            className="mt-4 text-sm font-medium tabular-nums text-sage-deep"
            aria-live="polite"
          >
            {selectedCount} of {wishes.length}{' '}
            {selectedCount === 1 ? 'wish' : 'wishes'} selected
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
          {wishes.map((wish) => {
            const isSelected = selectedWishIds.includes(wish.id);
            return (
              <button
                key={wish.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onToggleWish(wish.id)}
                className={`group flex min-h-[88px] cursor-pointer items-start justify-between gap-3 rounded-2xl border p-4 text-left transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep ${
                  isSelected
                    ? 'border-sage bg-sage-light shadow-[0_8px_20px_-14px_rgba(61,73,59,0.45)]'
                    : 'border-ink/10 bg-cream/55 hover:border-sage/55 hover:bg-sage-light/45'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl leading-none select-none" aria-hidden="true">
                      {wish.emoji}
                    </span>
                    <span className="font-display text-[17px] font-semibold leading-snug text-ink">
                      {wish.label}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {wish.note}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isSelected
                      ? 'border-sage-deep bg-sage-deep text-white'
                      : 'border-ink/20 bg-white text-transparent group-hover:border-sage/60'
                  }`}
                >
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-9 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-sage-light px-6 py-2.5 text-sm font-medium text-ink transition duration-200 hover:bg-sage/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-sage-deep px-7 py-3 text-[15px] font-medium text-white shadow-[0_10px_24px_-12px_rgba(61,73,59,0.5)] transition duration-200 hover:-translate-y-0.5 hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep"
          >
            <span>Collect your wishes</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
