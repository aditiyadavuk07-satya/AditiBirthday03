import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ExperienceProvider, useExperience } from './ExperienceContext';
import { Scene3DManager } from './Scene3DManager';
import { SceneOverlayManager } from './SceneOverlayManager';
import { CameraController } from './CameraController';
import { LoadingScreen } from '../components/LoadingScreen';
import { ChapterProgress } from '../components/ChapterProgress';
import { PortalTransition } from '../components/PortalTransition';
import { MusicPlayer } from '../components/audio/MusicPlayer';
import { CustomCursor } from '../components/common/CustomCursor';
import { FloatingPetalsCanvas } from '../components/common/FloatingPetalsCanvas';
import { GalleryPhoto } from '../types';
import { PlanetInfo } from '../scenes/Galaxy/GalaxyScene3D';
import { playSparkleSound, playEnvelopeOpenSound } from '../utils/soundEffects';
import { CinematicExperience } from '../cinematic/CinematicExperience';

class ErrorBoundary3D extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('3D Experience Error caught:', error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

const ExperienceContent: React.FC = () => {
  const [experienceMode, setExperienceMode] = useState<'cinematic' | 'classic-3d'>('cinematic');
  const [isLoading, setIsLoading] = useState(true);
  const { musicStarted, startMusic, nextScene, goToScene } = useExperience();

  // World 01: Rose Universe
  const [isRoseOpen, setIsRoseOpen] = useState(false);

  // World 02: Galaxy
  const [galaxyVisitedPlanets, setGalaxyVisitedPlanets] = useState<number[]>([1]);
  const [activePlanet, setActivePlanet] = useState<PlanetInfo | null>(null);

  // World 03: Eyes
  const [eyesClickedActions, setEyesClickedActions] = useState<string[]>(['closer']);
  const [isEyesHeartFormed, setIsEyesHeartFormed] = useState(false);

  // World 04: Memories
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [exploredPhotos, setExploredPhotos] = useState<number[]>([1]);

  // World 05: Castle
  const [isCastleDoorUnlocked, setIsCastleDoorUnlocked] = useState(false);
  const [isCastleLetterOpen, setIsCastleLetterOpen] = useState(false);

  // World 06: Poetry
  const [discoveredFlowers, setDiscoveredFlowers] = useState<number[]>([1]);

  // World 07: Final
  const [isFinalBoxOpen, setIsFinalBoxOpen] = useState(false);

  // Handlers
  const handleRoseHeartClick = () => {
    if (isRoseOpen) return;
    setIsRoseOpen(true);
    playEnvelopeOpenSound();
    setTimeout(() => {
      playSparkleSound();
      nextScene();
    }, 1800);
  };

  const handlePlanetClick = (planet: PlanetInfo) => {
    setActivePlanet(planet);
    if (!galaxyVisitedPlanets.includes(planet.id)) {
      setGalaxyVisitedPlanets((prev) => [...prev, planet.id]);
    }
    playSparkleSound();
  };

  const handleClosePlanet = () => {
    setActivePlanet(null);
  };

  const handleEyesAction = (key: string) => {
    if (!eyesClickedActions.includes(key)) {
      const updated = [...eyesClickedActions, key];
      setEyesClickedActions(updated);
      playSparkleSound();
      if (updated.length >= 2) {
        setIsEyesHeartFormed(true);
      }
    } else {
      setIsEyesHeartFormed(true);
    }
  };

  const handleSelectPhoto = (photo: GalleryPhoto) => {
    setSelectedPhoto(photo);
    if (!exploredPhotos.includes(photo.id)) {
      setExploredPhotos((prev) => [...prev, photo.id]);
    }
    playSparkleSound();
  };

  const handleClosePhoto = () => {
    setSelectedPhoto(null);
  };

  const handleUnlockCastle = () => {
    setIsCastleDoorUnlocked(true);
    playSparkleSound();
  };

  const handleOpenCastleLetter = () => {
    setIsCastleLetterOpen(true);
    playEnvelopeOpenSound();
  };

  const handleBloomFlower = (id: number) => {
    if (!discoveredFlowers.includes(id)) {
      setDiscoveredFlowers((prev) => [...prev, id]);
      playSparkleSound();
    }
  };

  const handleOpenFinalGift = () => {
    setIsFinalBoxOpen(true);
    playEnvelopeOpenSound();
  };

  const handleReplay = () => {
    goToScene('ROSE_UNIVERSE');
    setIsRoseOpen(false);
    setIsFinalBoxOpen(false);
    setIsCastleDoorUnlocked(false);
    setIsCastleLetterOpen(false);
  };

  const switchToClassicMode = () => {
    setIsLoading(false);
    setExperienceMode('classic-3d');
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-gradient-to-b from-[#ffd3df] via-[#ffbed1] to-[#ffadc3] select-none">
      {/* Desktop Custom Stardust Cursor */}
      <CustomCursor />

      {/* Persistent Floating Romantic Audio Player */}
      <MusicPlayer
        hasStarted={musicStarted}
        positionClassName={
          experienceMode === 'cinematic'
            ? 'top-20 left-3 sm:top-auto sm:bottom-5 sm:left-4'
            : 'bottom-4 left-4'
        }
      />

      {experienceMode === 'cinematic' ? (
        <CinematicExperience
          onStartMusic={startMusic}
          onSwitchClassicMode={switchToClassicMode}
        />
      ) : (
        <>
          {/* Mode Switcher Back to 7-Scene Cinematic Experience */}
          <button
            onClick={() => setExperienceMode('cinematic')}
            className="fixed top-4 right-4 z-40 px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white text-rosePink-800 font-serif text-[11px] font-semibold tracking-wider border border-rosePink-200 shadow-lg transition-all hover:scale-105"
          >
            Cinematic Film Mode ✦
          </button>

          {/* 2D Background Canvas with Butterflies & Sparkles */}
          <FloatingPetalsCanvas />

          {/* Loading Screen */}
          {isLoading && <LoadingScreen onLoaded={() => setIsLoading(false)} />}

          {/* 3D Progress Constellation Indicator */}
          <ChapterProgress />

          {/* Portal Transition Light Burst */}
          <PortalTransition />

          {/* Persistent Three.js Canvas */}
          <ErrorBoundary3D>
            <Canvas
              camera={{ position: [0, 1.5, 9], fov: 42 }}
              dpr={[1, 1.5]}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
              className="w-full h-full"
            >
              <Suspense fallback={null}>
                <CameraController />
                <Scene3DManager
                  isRoseOpen={isRoseOpen}
                  onRoseHeartClick={handleRoseHeartClick}
                  galaxyVisitedPlanets={galaxyVisitedPlanets}
                  onPlanetClick={handlePlanetClick}
                  isEyesHeartFormed={isEyesHeartFormed}
                  onSelectPhoto={handleSelectPhoto}
                  exploredPhotos={exploredPhotos}
                  discoveredFlowers={discoveredFlowers}
                  onBloomFlower={handleBloomFlower}
                  isBoxOpen={isFinalBoxOpen}
                  onOpenGift={handleOpenFinalGift}
                  isDoorUnlocked={isCastleDoorUnlocked}
                  onUnlockCastle={handleUnlockCastle}
                  onOpenLetter={handleOpenCastleLetter}
                />
              </Suspense>
            </Canvas>
          </ErrorBoundary3D>

          {/* 2D Interactive Story Narrative Overlays Layer */}
          <SceneOverlayManager
            onHeartClickRose={handleRoseHeartClick}
            galaxyVisitedPlanets={galaxyVisitedPlanets}
            activePlanet={activePlanet}
            onClosePlanet={handleClosePlanet}
            onSelectPlanet={handlePlanetClick}
            eyesClickedActions={eyesClickedActions}
            isEyesHeartFormed={isEyesHeartFormed}
            onEyesAction={handleEyesAction}
            selectedPhoto={selectedPhoto}
            exploredPhotos={exploredPhotos}
            onClosePhoto={handleClosePhoto}
            isCastleDoorUnlocked={isCastleDoorUnlocked}
            isCastleLetterOpen={isCastleLetterOpen}
            onUnlockCastle={handleUnlockCastle}
            onOpenCastleLetter={handleOpenCastleLetter}
            discoveredFlowers={discoveredFlowers}
            onBloomFlower={handleBloomFlower}
            isFinalBoxOpen={isFinalBoxOpen}
            onOpenFinalGift={handleOpenFinalGift}
            onReplay={handleReplay}
          />
        </>
      )}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ExperienceProvider>
      <ExperienceContent />
    </ExperienceProvider>
  );
};

export default App;
