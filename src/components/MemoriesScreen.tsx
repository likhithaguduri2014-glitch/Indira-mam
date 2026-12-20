import {useCallback, useEffect, useState} from 'react';
import {ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X} from 'lucide-react';
import {MemoryPhoto} from '../types/card';
import {MemoryImage} from './MemoryImage';

interface MemoriesScreenProps {
  photos: MemoryPhoto[];
  customPhotos: Record<string, string>;
  onBack: () => void;
  onNext: () => void;
}

export function MemoriesScreen({
  photos,
  customPhotos,
  onBack,
  onNext,
}: MemoriesScreenProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  const getSrc = useCallback(
    (photo: MemoryPhoto) => customPhotos[photo.id] || photo.defaultSrc,
    [customPhotos]
  );

  const goPrev = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current - 1 + photos.length) % photos.length;
    });
  }, [photos.length]);

  const goNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current + 1) % photos.length;
    });
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowLeft') {
        goPrev();
      } else if (event.key === 'ArrowRight') {
        goNext();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, goNext, goPrev]);

  return (
    <section
      className="animate-screen-reveal mx-auto flex w-full max-w-4xl flex-col items-center px-4 py-6 sm:py-9"
      aria-labelledby="memories-heading"
    >
      <div className="mb-8 text-center sm:mb-10">
        <p className="text-sm font-medium text-sage-deep">
          Snapshots we cherish
        </p>
        <h1
          id="memories-heading"
          className="font-display mt-2 text-[clamp(2rem,4.4vw,2.75rem)] font-semibold leading-[1.15] tracking-tight text-ink [text-wrap:balance]"
        >
          Favorite memories
        </h1>
        <p className="mt-2.5 text-[15px] text-ink-muted">
          Tap any Polaroid to take a closer look.
        </p>
      </div>

      <div className="grid w-full grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`polaroid-card polaroid-shadow group flex w-full cursor-zoom-in flex-col rounded-[6px] bg-white p-3.5 pb-5 text-left transition duration-200 ease-out hover:z-10 hover:rotate-0 hover:-translate-y-1 hover:scale-[1.015] focus-visible:z-10 focus-visible:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage-deep ${
              photo.wide ? 'sm:col-span-2' : ''
            } ${photo.rotationClass}`}
            aria-label={`Enlarge photo: ${photo.caption}`}
          >
            <div
              className={`w-full overflow-hidden rounded-[2px] bg-sage-light/60 ${photo.aspectClass}`}
            >
              <MemoryImage
                src={getSrc(photo)}
                alt={photo.alt}
                fallbackLabel={photo.caption}
                className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
                  photo.objectPositionClass || 'object-center'
                }`}
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-3 px-1">
              <span className="font-display text-[17px] italic text-ink sm:text-[18px]">
                {photo.caption}
              </span>
              <span className="shrink-0 text-xs tabular-nums text-ink-muted">
                {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </span>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-10 flex w-full flex-col items-center justify-between gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-white/90 px-6 py-2.5 text-sm font-medium text-ink shadow-[0_6px_16px_-10px_rgba(61,73,59,0.25)] transition duration-200 hover:bg-sage-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-sage-deep px-7 py-3 text-[15px] font-medium text-white shadow-[0_10px_24px_-12px_rgba(61,73,59,0.5)] transition duration-200 hover:-translate-y-0.5 hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep"
        >
          <span>Open your wishes</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {activePhoto && activeIndex !== null && (
        <div
          className="animate-modal-fade fixed inset-0 z-50 flex items-center justify-center bg-ink/72 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="animate-modal-zoom relative flex max-h-[92vh] w-full max-w-3xl flex-col rounded-[10px] bg-white p-3.5 pb-5 shadow-2xl sm:p-5 sm:pb-6"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute right-3 top-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/95 text-ink shadow-md transition hover:bg-sage-light focus-visible:outline-2 focus-visible:outline-sage-deep"
              aria-label="Close photo viewer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[4px] bg-cream">
              <MemoryImage
                src={getSrc(activePhoto)}
                alt={activePhoto.alt}
                fallbackLabel={activePhoto.caption}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />

              <button
                type="button"
                onClick={goPrev}
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/92 text-ink shadow-md transition hover:bg-sage-light focus-visible:outline-2 focus-visible:outline-sage-deep"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={goNext}
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/92 text-ink shadow-md transition hover:bg-sage-light focus-visible:outline-2 focus-visible:outline-sage-deep"
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1">
              <p className="font-display text-xl italic text-ink">
                {activePhoto.caption}
              </p>
              <span className="text-xs tabular-nums text-ink-muted">
                Photo {activeIndex + 1} of {photos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
