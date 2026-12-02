import React, { createContext, useContext, useState, useEffect } from 'react';
import { SceneId } from '../types';
import { SCENES_DATA } from '../data/scenes';

interface CameraPose {
  position: [number, number, number];
  target: [number, number, number];
}

interface ExperienceContextType {
  currentScene: SceneId;
  unlockedScenes: SceneId[];
  isTransitioning: boolean;
  cameraPose: CameraPose;
  setCameraPose: (position: [number, number, number], target: [number, number, number]) => void;
  goToScene: (sceneId: SceneId) => void;
  nextScene: () => void;
  prevScene: () => void;
  musicStarted: boolean;
  startMusic: () => void;
}

const ExperienceContext = createContext<ExperienceContextType | null>(null);

const DEFAULT_POSES: Record<SceneId, CameraPose> = {
  ROSE_UNIVERSE: { position: [0, 1.5, 9], target: [0, 0, 0] },
  GALAXY: { position: [0, 2.5, 12], target: [0, 0, 0] },
  EYES: { position: [0, 0.5, 7], target: [0, 0, 0] },
  MEMORIES: { position: [0, 2, 9], target: [0, 0, 0] },
  CASTLE: { position: [0, 4, 15], target: [0, 1, 0] },
  POETRY: { position: [0, 2, 8], target: [0, 0.5, 0] },
  FINAL: { position: [0, 2, 11], target: [0, 0, 0] },
};

export const ExperienceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScene, setCurrentScene] = useState<SceneId>(() => {
    try {
      const saved = sessionStorage.getItem('aditi_3d_scene');
      if (saved && SCENES_DATA.some((s) => s.id === saved)) {
        return saved as SceneId;
      }
    } catch {
      // Ignore
    }
    return 'ROSE_UNIVERSE';
  });

  const [unlockedScenes, setUnlockedScenes] = useState<SceneId[]>(() => {
    try {
      const saved = sessionStorage.getItem('aditi_3d_unlocked');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore
    }
    return ['ROSE_UNIVERSE'];
  });

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);
  const [cameraPose, setCameraPoseState] = useState<CameraPose>(DEFAULT_POSES['ROSE_UNIVERSE']);

  useEffect(() => {
    try {
      sessionStorage.setItem('aditi_3d_scene', currentScene);
      sessionStorage.setItem('aditi_3d_unlocked', JSON.stringify(unlockedScenes));
    } catch {
      // Ignore
    }
    // Update default camera pose when scene changes
    setCameraPoseState(DEFAULT_POSES[currentScene]);
  }, [currentScene, unlockedScenes]);

  const setCameraPose = (position: [number, number, number], target: [number, number, number]) => {
    setCameraPoseState({ position, target });
  };

  const goToScene = (sceneId: SceneId) => {
    if (sceneId === currentScene || isTransitioning) return;
    setIsTransitioning(true);
    setMusicStarted(true);

    if (!unlockedScenes.includes(sceneId)) {
      setUnlockedScenes((prev) => [...prev, sceneId]);
    }

    setTimeout(() => {
      setCurrentScene(sceneId);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 700);
    }, 1000);
  };

  const nextScene = () => {
    const currentIndex = SCENES_DATA.findIndex((s) => s.id === currentScene);
    if (currentIndex < SCENES_DATA.length - 1) {
      const nextId = SCENES_DATA[currentIndex + 1].id;
      goToScene(nextId);
    }
  };

  const prevScene = () => {
    const currentIndex = SCENES_DATA.findIndex((s) => s.id === currentScene);
    if (currentIndex > 0) {
      const prevId = SCENES_DATA[currentIndex - 1].id;
      goToScene(prevId);
    }
  };

  const startMusic = () => {
    setMusicStarted(true);
  };

  return (
    <ExperienceContext.Provider
      value={{
        currentScene,
        unlockedScenes,
        isTransitioning,
        cameraPose,
        setCameraPose,
        goToScene,
        nextScene,
        prevScene,
        musicStarted,
        startMusic,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
};

export const useExperience = () => {
  const context = useContext(ExperienceContext);
  if (!context) {
    throw new Error('useExperience must be used within an ExperienceProvider');
  }
  return context;
};
