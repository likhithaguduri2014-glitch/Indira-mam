import {CardSettings, MemoryPhoto, WishItem} from '../types/card';

export const STORAGE_KEY_SETTINGS = 'indira_bday_card_settings_v1';
export const STORAGE_KEY_WISHES = 'indira_bday_card_wishes_v1';

export const DEFAULT_SETTINGS: CardSettings = {
  teacherName: "Indira Ma'am",
  mainMessage:
    'We may not have expensive gifts or grand surprises, but we have something much more heartfelt — our wishes and gratitude. Thank you for teaching us, guiding us and making our school days special.',
  closingMessage:
    'May the year ahead bring you gentle mornings, proud smiles, and every bit of happiness you so generously share with your students.',
  signature: 'From 8th Prudhvi ❤️',
  customPhotos: {},
};

export const MEMORY_PHOTOS: MemoryPhoto[] = [
  {
    id: 'chariot',
    defaultSrc: '/src/assets/images/memory_wooden_chariot_1797743498467.jpg',
    alt: "Group photo with Indira Ma'am and students in front of an ornate wooden temple chariot",
    caption: 'Our memorable trip together ✨',
    wide: true,
    rotationClass: '-rotate-[0.9deg]',
    aspectClass: 'aspect-[16/9] sm:aspect-[16/8.2]',
    objectPositionClass: 'object-center',
  },
  {
    id: 'courtyard',
    defaultSrc: '/src/assets/images/memory_courtyard_group_1797743498396.jpg',
    alt: "Group photo with Indira Ma'am and students smiling together in the school courtyard",
    caption: 'Smiles all around 🌿',
    rotationClass: 'rotate-[1.4deg]',
    aspectClass: 'aspect-[4/3]',
    objectPositionClass: 'object-center',
  },
  {
    id: 'traditional',
    defaultSrc: '/src/assets/images/memory_traditional_day_1797743497280.jpg',
    alt: "Traditional saree day group photo with Indira Ma'am and students in festive attire",
    caption: 'Traditional day fun 🌸',
    rotationClass: '-rotate-[1.5deg]',
    aspectClass: 'aspect-[4/3]',
    objectPositionClass: 'object-top',
  },
  {
    id: 'roses',
    defaultSrc: '/src/assets/images/memory_teacher_roses_1797743499724.jpg',
    alt: "Portrait of Indira Ma'am smiling warmly while holding a bouquet of blush and cream roses",
    caption: 'Always radiating warmth 🌹',
    rotationClass: 'rotate-[1.6deg]',
    aspectClass: 'aspect-[4/5]',
    objectPositionClass: 'object-top',
  },
  {
    id: 'staffroom',
    defaultSrc: '/src/assets/images/memory_staff_room_1797743500633.jpg',
    alt: "Portrait of Indira Ma'am smiling gently at her desk in the sunlit staff room",
    caption: 'Best mentor ever 💐',
    rotationClass: '-rotate-[1.2deg]',
    aspectClass: 'aspect-[4/5]',
    objectPositionClass: 'object-top',
  },
];

export const WISH_ITEMS: WishItem[] = [
  {
    id: 'happiness',
    label: 'Endless happiness',
    emoji: '🌻',
    note: 'Days filled with warmth, laughter, and bright moments',
  },
  {
    id: 'cake-joy',
    label: 'Cake-sized joy',
    emoji: '🎂',
    note: 'Celebrations that feel just as sweet as they should',
  },
  {
    id: 'peace',
    label: 'Peaceful moments',
    emoji: '🍃',
    note: 'Calm afternoons and well-earned rest every week',
  },
  {
    id: 'surprises',
    label: 'Beautiful surprises',
    emoji: '🎁',
    note: 'Little unexpected joys around every corner',
  },
  {
    id: 'appreciation',
    label: 'Appreciation every day',
    emoji: '💐',
    note: 'Always knowing how deeply your guidance matters',
  },
  {
    id: 'smiles',
    label: 'A year full of smiles',
    emoji: '☀️',
    note: 'Warmth, good health, and joyful memories all year',
  },
];

export const FALLBACK_WISH_TEXT =
  'A year filled with warmth, good health, and quiet moments of happiness.';

export const GREETING_PORTRAIT_ID = 'roses';
