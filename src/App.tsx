import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {Check} from 'lucide-react';
import {ConfettiLayer} from './components/ConfettiLayer';
import {EditPanel} from './components/EditPanel';
import {EnvelopeScreen} from './components/EnvelopeScreen';
import {GreetingScreen} from './components/GreetingScreen';
import {KeepsakeScreen} from './components/KeepsakeScreen';
import {MemoriesScreen} from './components/MemoriesScreen';
import {WishesScreen} from './components/WishesScreen';
import {
  DEFAULT_SETTINGS,
  GREETING_PORTRAIT_ID,
  MEMORY_PHOTOS,
  STORAGE_KEY_SETTINGS,
  STORAGE_KEY_WISHES,
  WISH_ITEMS,
} from './data/defaults';
import {CardSettings, ScreenId} from './types/card';

function loadSettings(): CardSettings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_SETTINGS);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<CardSettings>;
    return {
      teacherName:
        typeof parsed.teacherName === 'string' && parsed.teacherName.trim()
          ? parsed.teacherName
          : DEFAULT_SETTINGS.teacherName,
      mainMessage:
        typeof parsed.mainMessage === 'string'
          ? parsed.mainMessage
          : DEFAULT_SETTINGS.mainMessage,
      closingMessage:
        typeof parsed.closingMessage === 'string'
          ? parsed.closingMessage
          : DEFAULT_SETTINGS.closingMessage,
      signature:
        typeof parsed.signature === 'string' && parsed.signature.trim()
          ? parsed.signature
          : DEFAULT_SETTINGS.signature,
      customPhotos:
        parsed.customPhotos && typeof parsed.customPhotos === 'object'
          ? parsed.customPhotos
          : {},
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function loadWishIds(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_WISHES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(WISH_ITEMS.map((item) => item.id));
    return parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id));
  } catch {
    return [];
  }
}

const SCREEN_LABELS: ReadonlyArray<{id: ScreenId; label: string}> = [
  {id: 1, label: 'Envelope'},
  {id: 2, label: 'Greeting'},
  {id: 3, label: 'Memories'},
  {id: 4, label: 'Wishes'},
  {id: 5, label: 'Keepsake'},
];

export default function App() {
  const [screen, setScreen] = useState<ScreenId>(1);
  const [settings, setSettings] = useState<CardSettings>(loadSettings);
  const [selectedWishIds, setSelectedWishIds] = useState<string[]>(loadWishIds);
  const [confettiKey, setConfettiKey] = useState(0);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
    } catch {
      showToast('Storage is full — please choose a smaller photo.');
    }
  }, [settings, showToast]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY_WISHES,
        JSON.stringify(selectedWishIds)
      );
    } catch {
      // Ignore storage quota errors for small preferences
    }
  }, [selectedWishIds]);

  const navigateTo = useCallback((nextScreen: ScreenId) => {
    setScreen(nextScreen);
    if (nextScreen === 2) {
      setConfettiKey((prev) => prev + 1);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const handleToggleWish = useCallback((wishId: string) => {
    setSelectedWishIds((prev) =>
      prev.includes(wishId)
        ? prev.filter((id) => id !== wishId)
        : [...prev, wishId]
    );
  }, []);

  const handleCopyCard = useCallback(
    async (text: string) => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          throw new Error('Clipboard API unavailable');
        }
        showToast('Birthday card copied to clipboard.');
      } catch {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        try {
          document.execCommand('copy');
          showToast('Birthday card copied to clipboard.');
        } catch {
          showToast('Could not copy automatically. Please select and copy.');
        }
        document.body.removeChild(helper);
      }
    },
    [showToast]
  );

  const handleResetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
    try {
      window.localStorage.removeItem(STORAGE_KEY_SETTINGS);
    } catch {
      // ignore
    }
    showToast('Restored default birthday message and photos.');
  }, [showToast]);

  const portraitPhoto = useMemo(
    () =>
      MEMORY_PHOTOS.find((photo) => photo.id === GREETING_PORTRAIT_ID) ||
      MEMORY_PHOTOS[0],
    []
  );

  const portraitSrc =
    settings.customPhotos[portraitPhoto.id] || portraitPhoto.defaultSrc;

  const selectedWishes = useMemo(
    () => WISH_ITEMS.filter((wish) => selectedWishIds.includes(wish.id)),
    [selectedWishIds]
  );

  const safeTeacherName = settings.teacherName.trim() || "Indira Ma'am";
  const safeSettings: CardSettings = {
    ...settings,
    teacherName: safeTeacherName,
    signature: settings.signature.trim() || DEFAULT_SETTINGS.signature,
  };

  return (
    <div className="relative flex min-h-screen flex-col">
      <ConfettiLayer burstKey={confettiKey} />

      <header className="sticky top-0 z-30 flex items-center justify-between px-4 py-3 sm:px-6">
        <nav
          aria-label="Card pages"
          className="flex items-center gap-2 rounded-full bg-cream/75 px-3 py-1.5 backdrop-blur-sm"
        >
          {SCREEN_LABELS.map((item) => {
            const isActive = screen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                aria-label={`Go to ${item.label}`}
                aria-current={isActive ? 'step' : undefined}
                className={`h-2 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep ${
                  isActive
                    ? 'w-6 bg-sage-deep'
                    : 'w-2 bg-sage/40 hover:bg-sage/75'
                }`}
              />
            );
          })}
          <span className="ml-1.5 text-xs font-medium tabular-nums text-ink-muted">
            {screen}/5
          </span>
        </nav>

        <button
          type="button"
          onClick={() => setIsEditOpen((prev) => !prev)}
          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-medium text-ink shadow-[0_6px_16px_-10px_rgba(61,73,59,0.28)] backdrop-blur-sm transition hover:bg-sage-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep"
          aria-expanded={isEditOpen}
        >
          <span aria-hidden="true">✎</span>
          <span>Edit</span>
        </button>
      </header>

      <main className="flex flex-1 flex-col justify-center pb-12 pt-2 sm:pb-16">
        {screen === 1 && (
          <EnvelopeScreen
            teacherName={safeTeacherName}
            onOpen={() => navigateTo(2)}
          />
        )}

        {screen === 2 && (
          <GreetingScreen
            teacherName={safeTeacherName}
            mainMessage={safeSettings.mainMessage}
            portraitSrc={portraitSrc}
            portraitAlt={portraitPhoto.alt}
            onBack={() => navigateTo(1)}
            onNext={() => navigateTo(3)}
            onReplayConfetti={() => setConfettiKey((prev) => prev + 1)}
          />
        )}

        {screen === 3 && (
          <MemoriesScreen
            photos={MEMORY_PHOTOS}
            customPhotos={settings.customPhotos}
            onBack={() => navigateTo(2)}
            onNext={() => navigateTo(4)}
          />
        )}

        {screen === 4 && (
          <WishesScreen
            wishes={WISH_ITEMS}
            selectedWishIds={selectedWishIds}
            onToggleWish={handleToggleWish}
            onBack={() => navigateTo(3)}
            onNext={() => navigateTo(5)}
          />
        )}

        {screen === 5 && (
          <KeepsakeScreen
            settings={safeSettings}
            selectedWishes={selectedWishes}
            onCopyCard={handleCopyCard}
            onChangeWishes={() => navigateTo(4)}
            onRestart={() => navigateTo(1)}
          />
        )}
      </main>

      <EditPanel
        isOpen={isEditOpen}
        settings={settings}
        onChange={setSettings}
        onReset={handleResetSettings}
        onClose={() => setIsEditOpen(false)}
        onNotify={showToast}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white shadow-lg"
        >
          <Check className="h-4 w-4 text-sage-light" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
