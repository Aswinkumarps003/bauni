export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  rotation: number;
}

export interface Reason {
  id: string;
  title: string;
  description: string;
  icon: 'game' | 'heart' | 'book' | 'star';
  color: string;
}

export interface FloatingElement {
  id: number;
  x: number;
  y: number;
  scale: number;
  emoji: string;
}
