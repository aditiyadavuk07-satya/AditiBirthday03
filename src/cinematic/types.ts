export type CinematicSceneId =
  | 'petal-bloom'
  | 'universe-for-aditi'
  | 'beauty-of-her-eyes'
  | 'garden-of-memories'
  | 'poetry-and-emotions'
  | 'the-love-letter'
  | 'grand-birthday-finale';

export type SceneStagePhase = 'intro' | 'interactive';

export interface CinematicSceneConfig {
  id: CinematicSceneId;
  index: number;
  romanNumeral: string;
  numberStr: string;
  title: string;
  subtitle: string;
  videoSrc: string;
  /** Safe playback start offset in seconds. */
  clipStart: number;
  /** Playback timestamp (seconds) at which the video intro dissolves smoothly into the interactive 3D world. */
  introBlendAt: number;
  /** Playback rate multiplier during the intro cut. */
  playbackRate?: number;
  quote: string;
  ctaLabel: string;
}

export interface AditiMemoryPhoto {
  id: number;
  baseName: string;
  fileSrc?: string;
  focalY?: number;
  title: string;
  subtitle: string;
  caption: string;
}
