export type ScreenId = 1 | 2 | 3 | 4 | 5;

export interface CardSettings {
  teacherName: string;
  mainMessage: string;
  closingMessage: string;
  signature: string;
  customPhotos: Record<string, string>;
}

export interface MemoryPhoto {
  id: string;
  defaultSrc: string;
  alt: string;
  caption: string;
  wide?: boolean;
  rotationClass: string;
  aspectClass: string;
  objectPositionClass?: string;
}

export interface WishItem {
  id: string;
  label: string;
  emoji: string;
  note: string;
}
