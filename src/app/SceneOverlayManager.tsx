import React from 'react';
import { useExperience } from './ExperienceContext';
import { RoseOverlay } from '../scenes/RoseUniverse/RoseOverlay';
import { GalaxyOverlay } from '../scenes/Galaxy/GalaxyOverlay';
import { PlanetInfo } from '../scenes/Galaxy/GalaxyScene3D';
import { EyesOverlay } from '../scenes/Eyes/EyesOverlay';
import { GardenOverlay } from '../scenes/Memories/GardenOverlay';
import { CastleOverlay } from '../scenes/Castle/CastleOverlay';
import { PoetryOverlay } from '../scenes/Poetry/PoetryOverlay';
import { FinalOverlay } from '../scenes/Final/FinalOverlay';
import { GalleryPhoto } from '../types';

interface SceneOverlayManagerProps {
  onHeartClickRose: () => void;
  galaxyVisitedPlanets: number[];
  activePlanet: PlanetInfo | null;
  onClosePlanet: () => void;
  onSelectPlanet?: (planet: PlanetInfo) => void;
  eyesClickedActions: string[];
  isEyesHeartFormed: boolean;
  onEyesAction: (key: string) => void;
  selectedPhoto: GalleryPhoto | null;
  exploredPhotos: number[];
  onClosePhoto: () => void;
  isCastleDoorUnlocked: boolean;
  isCastleLetterOpen: boolean;
  onUnlockCastle: () => void;
  onOpenCastleLetter: () => void;
  discoveredFlowers: number[];
  onBloomFlower: (id: number) => void;
  isFinalBoxOpen: boolean;
  onOpenFinalGift: () => void;
  onReplay: () => void;
}

export const SceneOverlayManager: React.FC<SceneOverlayManagerProps> = ({
  onHeartClickRose,
  galaxyVisitedPlanets,
  activePlanet,
  onClosePlanet,
  onSelectPlanet,
  eyesClickedActions,
  isEyesHeartFormed,
  onEyesAction,
  selectedPhoto,
  exploredPhotos,
  onClosePhoto,
  isCastleDoorUnlocked,
  isCastleLetterOpen,
  onUnlockCastle,
  onOpenCastleLetter,
  discoveredFlowers,
  onBloomFlower,
  isFinalBoxOpen,
  onOpenFinalGift,
  onReplay,
}) => {
  const { currentScene, nextScene } = useExperience();

  return (
    <>
      {currentScene === 'ROSE_UNIVERSE' && (
        <RoseOverlay onHeartClick={onHeartClickRose} />
      )}

      {currentScene === 'GALAXY' && (
        <GalaxyOverlay
          visitedPlanets={galaxyVisitedPlanets}
          activePlanet={activePlanet}
          onClosePlanet={onClosePlanet}
          onSelectPlanet={onSelectPlanet}
          onNextScene={nextScene}
        />
      )}

      {currentScene === 'EYES' && (
        <EyesOverlay
          clickedActions={eyesClickedActions}
          isHeartFormed={isEyesHeartFormed}
          onAction={onEyesAction}
          onNextScene={nextScene}
        />
      )}

      {currentScene === 'MEMORIES' && (
        <GardenOverlay
          selectedPhoto={selectedPhoto}
          exploredPhotos={exploredPhotos}
          onClosePhoto={onClosePhoto}
          onNextScene={nextScene}
        />
      )}

      {currentScene === 'CASTLE' && (
        <CastleOverlay
          isDoorUnlocked={isCastleDoorUnlocked}
          isLetterOpen={isCastleLetterOpen}
          onUnlockCastle={onUnlockCastle}
          onOpenLetter={onOpenCastleLetter}
          onNextScene={nextScene}
        />
      )}

      {currentScene === 'POETRY' && (
        <PoetryOverlay
          discoveredFlowers={discoveredFlowers}
          onBloomFlower={onBloomFlower}
          onNextScene={nextScene}
        />
      )}

      {currentScene === 'FINAL' && (
        <FinalOverlay
          isBoxOpen={isFinalBoxOpen}
          onOpenGift={onOpenFinalGift}
          onReplay={onReplay}
        />
      )}
    </>
  );
};
