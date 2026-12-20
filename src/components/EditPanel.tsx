import {ChangeEvent, useEffect, useState} from 'react';
import {ChevronDown, ChevronUp, RotateCcw, Upload, X} from 'lucide-react';
import {MEMORY_PHOTOS} from '../data/defaults';
import {CardSettings} from '../types/card';
import {MemoryImage} from './MemoryImage';

interface EditPanelProps {
  isOpen: boolean;
  settings: CardSettings;
  onChange: (next: CardSettings) => void;
  onReset: () => void;
  onClose: () => void;
  onNotify: (message: string) => void;
}

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image file'));
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== 'string') {
        reject(new Error('Invalid image data'));
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error('Could not decode image'));
      img.onload = () => {
        const maxSide = 960;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export function EditPanel({
  isOpen,
  settings,
  onChange,
  onReset,
  onClose,
  onNotify,
}: EditPanelProps) {
  const [photosExpanded, setPhotosExpanded] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePhotoUpload = async (
    photoId: string,
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onNotify('Please choose an image file.');
      return;
    }
    try {
      const dataUrl = await compressImageFile(file);
      onChange({
        ...settings,
        customPhotos: {
          ...settings.customPhotos,
          [photoId]: dataUrl,
        },
      });
      onNotify('Photo updated and saved.');
    } catch {
      onNotify('Could not load that image. Please try another file.');
    }
  };

  const handleRestorePhoto = (photoId: string) => {
    const nextPhotos = {...settings.customPhotos};
    delete nextPhotos[photoId];
    onChange({
      ...settings,
      customPhotos: nextPhotos,
    });
    onNotify('Default photo restored.');
  };

  return (
    <div
      className="animate-modal-fade fixed inset-0 z-50 flex justify-end bg-ink/35 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-panel-heading"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-4">
          <div>
            <h2
              id="edit-panel-heading"
              className="font-display text-xl font-semibold text-ink"
            >
              Personalise card
            </h2>
            <p className="text-xs text-ink-muted">
              Changes save automatically on this device.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-ink-muted transition hover:bg-sage-light hover:text-ink focus-visible:outline-2 focus-visible:outline-sage-deep"
            aria-label="Close edit panel"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
          <div>
            <label
              htmlFor="edit-teacher-name"
              className="block text-sm font-medium text-ink"
            >
              Teacher&apos;s name
            </label>
            <input
              id="edit-teacher-name"
              type="text"
              value={settings.teacherName}
              onChange={(event) =>
                onChange({...settings, teacherName: event.target.value})
              }
              className="mt-1.5 w-full rounded-xl border border-ink/15 bg-cream/60 px-3.5 py-2.5 text-sm text-ink transition focus:border-sage-deep focus:bg-white focus:outline-none"
              placeholder="Indira Ma'am"
            />
          </div>

          <div>
            <label
              htmlFor="edit-main-message"
              className="block text-sm font-medium text-ink"
            >
              Main birthday message
            </label>
            <textarea
              id="edit-main-message"
              rows={5}
              value={settings.mainMessage}
              onChange={(event) =>
                onChange({...settings, mainMessage: event.target.value})
              }
              className="mt-1.5 w-full resize-y rounded-xl border border-ink/15 bg-cream/60 px-3.5 py-2.5 text-sm leading-relaxed text-ink transition focus:border-sage-deep focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="edit-closing-message"
              className="block text-sm font-medium text-ink"
            >
              Closing note
            </label>
            <textarea
              id="edit-closing-message"
              rows={3}
              value={settings.closingMessage}
              onChange={(event) =>
                onChange({...settings, closingMessage: event.target.value})
              }
              className="mt-1.5 w-full resize-y rounded-xl border border-ink/15 bg-cream/60 px-3.5 py-2.5 text-sm leading-relaxed text-ink transition focus:border-sage-deep focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="edit-signature"
              className="block text-sm font-medium text-ink"
            >
              Signature line
            </label>
            <input
              id="edit-signature"
              type="text"
              value={settings.signature}
              onChange={(event) =>
                onChange({...settings, signature: event.target.value})
              }
              className="mt-1.5 w-full rounded-xl border border-ink/15 bg-cream/60 px-3.5 py-2.5 text-sm text-ink transition focus:border-sage-deep focus:bg-white focus:outline-none"
              placeholder="From 8th Prudhvi ❤️"
            />
          </div>

          <div className="border-t border-ink/10 pt-5">
            <button
              type="button"
              onClick={() => setPhotosExpanded((prev) => !prev)}
              className="flex w-full cursor-pointer items-center justify-between text-left text-sm font-medium text-ink transition hover:text-sage-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep"
              aria-expanded={photosExpanded}
            >
              <span>Replace gallery photos</span>
              {photosExpanded ? (
                <ChevronUp className="h-4 w-4 text-ink-muted" />
              ) : (
                <ChevronDown className="h-4 w-4 text-ink-muted" />
              )}
            </button>

            {photosExpanded && (
              <div className="mt-4 space-y-3">
                <p className="text-xs leading-relaxed text-ink-muted">
                  Swap any Polaroid with your own photo from this device. Photo 4 is also used as the round portrait on the greeting screen.
                </p>
                {MEMORY_PHOTOS.map((photo, index) => {
                  const hasCustom = Boolean(settings.customPhotos[photo.id]);
                  const previewSrc =
                    settings.customPhotos[photo.id] || photo.defaultSrc;
                  return (
                    <div
                      key={photo.id}
                      className="flex items-center gap-3 rounded-xl border border-ink/10 bg-cream/45 p-2.5"
                    >
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-sage-light">
                        <MemoryImage
                          src={previewSrc}
                          alt={photo.alt}
                          fallbackLabel={String(index + 1)}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-ink">
                          {index + 1}. {photo.caption}
                        </p>
                        <div className="mt-1 flex items-center gap-3">
                          <label className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-sage-deep hover:underline">
                            <Upload className="h-3 w-3" aria-hidden="true" />
                            <span>Choose photo</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="sr-only"
                              onChange={(event) =>
                                handlePhotoUpload(photo.id, event)
                              }
                            />
                          </label>
                          {hasCustom && (
                            <button
                              type="button"
                              onClick={() => handleRestorePhoto(photo.id)}
                              className="cursor-pointer text-xs text-ink-muted hover:text-ink hover:underline"
                            >
                              Restore
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-ink/10 bg-cream/45 px-6 py-4">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium text-ink-muted transition hover:bg-sage-light hover:text-ink focus-visible:outline-2 focus-visible:outline-sage-deep"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset defaults</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] cursor-pointer rounded-full bg-sage-deep px-6 text-sm font-medium text-white transition hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
