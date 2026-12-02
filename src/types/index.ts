export type SceneId =
  | 'ROSE_UNIVERSE'
  | 'GALAXY'
  | 'EYES'
  | 'MEMORIES'
  | 'CASTLE'
  | 'POETRY'
  | 'FINAL';

export interface SceneMeta {
  id: SceneId;
  index: number;
  numberStr: string;
  name: string;
  tagline: string;
}

export type ChapterId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface ChapterMeta {
  id: ChapterId;
  numberStr: string;
  title: string;
  subtitle: string;
}

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isBirthday: boolean;
}

export interface PoetryVerse {
  id: number;
  hindi: string[];
  englishEmotion: string;
  theme: string;
  accent?: string;
}

export interface GalleryPhoto {
  id: number;
  src: string;
  title: string;
  caption: string;
  subtitle: string;
  aspect?: string;
}

export interface UniverseHighlight {
  id: string;
  iconName: string;
  title: string;
  description: string;
  tag: string;
}
