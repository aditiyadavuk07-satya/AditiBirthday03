import React from 'react';
import { useExperience } from './ExperienceContext';
import { RoseScene3D } from '../scenes/RoseUniverse/RoseScene3D';
import { GalaxyScene3D, PlanetInfo } from '../scenes/Galaxy/GalaxyScene3D';
import { EyesScene3D } from '../scenes/Eyes/EyesScene3D';
import { GardenScene3D } from '../scenes/Memories/GardenScene3D';
import { CastleScene3D } from '../scenes/Castle/CastleScene3D';
import { PoetryScene3D } from '../scenes/Poetry/PoetryScene3D';
import { FinalDimensionScene3D } from '../scenes/Final/FinalDimensionScene3D';
import { GalleryPhoto } from '../types';

interface Scene3DManagerProps {
  isRoseOpen: boolean;
  onRoseHeartClick: () => void;
  galaxyVisitedPlanets: number[];
  onPlanetClick: (planet: PlanetInfo) => void;
  isEyesHeartFormed: boolean;
  onSelectPhoto: (photo: GalleryPhoto) => void;
  exploredPhotos: number[];
  discoveredFlowers: number[];
  onBloomFlower: (id: number) => void;
  isBoxOpen: boolean;
  onOpenGift: () => void;
  isDoorUnlocked: boolean;
  onUnlockCastle: () => void;
  onOpenLetter: () => void;
}

export const GALAXY_PLANETS: PlanetInfo[] = [
  {
    id: 1,
    name: 'Planet of Grace',
    tag: 'Beautiful',
    message: 'You make ordinary moments feel extraordinary.',
    color: '#f43f75',
    emissive: '#fb7199',
    radius: 0.9,
    orbitRadius: 4.5,
    speed: 0.45,
    hasRing: true,
  },
  {
    id: 2,
    name: 'Planet of Radiance',
    tag: 'Special',
    message: 'There is something about you that makes you different from everyone else.',
    color: '#dfa58f',
    emissive: '#ffd5c2',
    radius: 0.75,
    orbitRadius: 7.2,
    speed: 0.3,
  },
  {
    id: 3,
    name: 'Planet of Serenity',
    tag: 'One of a Kind',
    message: 'Some people are simply impossible to replace.',
    color: '#fff8f8',
    emissive: '#fce7f3',
    radius: 0.85,
    orbitRadius: 9.8,
    speed: 0.2,
  },
];

export const Scene3DManager: React.FC<Scene3DManagerProps> = ({
  isRoseOpen,
  onRoseHeartClick,
  galaxyVisitedPlanets,
  onPlanetClick,
  isEyesHeartFormed,
  onSelectPhoto,
  exploredPhotos,
  discoveredFlowers,
  onBloomFlower,
  isBoxOpen,
  onOpenGift,
  isDoorUnlocked,
  onUnlockCastle,
  onOpenLetter,
}) => {
  const { currentScene } = useExperience();

  return (
    <>
      {currentScene === 'ROSE_UNIVERSE' && (
        <RoseScene3D isOpen={isRoseOpen} onHeartClick={onRoseHeartClick} />
      )}

      {currentScene === 'GALAXY' && (
        <GalaxyScene3D
          planets={GALAXY_PLANETS}
          visitedPlanets={galaxyVisitedPlanets}
          onPlanetClick={onPlanetClick}
        />
      )}

      {currentScene === 'EYES' && (
        <EyesScene3D isHeartFormed={isEyesHeartFormed} />
      )}

      {currentScene === 'MEMORIES' && (
        <GardenScene3D
          exploredPhotos={exploredPhotos}
          onSelectFrame={onSelectPhoto}
        />
      )}

      {currentScene === 'CASTLE' && (
        <CastleScene3D
          isDoorUnlocked={isDoorUnlocked}
          onUnlockCastle={onUnlockCastle}
          onOpenLetter={onOpenLetter}
        />
      )}

      {currentScene === 'POETRY' && (
        <PoetryScene3D
          discovered={discoveredFlowers}
          onFlowerClick={onBloomFlower}
        />
      )}

      {currentScene === 'FINAL' && (
        <FinalDimensionScene3D
          isBoxOpen={isBoxOpen}
          onOpenGift={onOpenGift}
        />
      )}
    </>
  );
};
