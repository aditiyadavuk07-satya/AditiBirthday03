import React from 'react';
import { useExperience } from './ExperienceContext';
import { RoseScene } from '../scenes/RoseUniverse/RoseScene';
import { GalaxyScene } from '../scenes/Galaxy/GalaxyScene';
import { EyesScene } from '../scenes/Eyes/EyesScene';
import { GardenScene } from '../scenes/Memories/GardenScene';
import { CastleScene } from '../scenes/Castle/CastleScene';
import { PoetryScene } from '../scenes/Poetry/PoetryScene';
import { FinalDimensionScene } from '../scenes/Final/FinalDimensionScene';

export const SceneManager: React.FC = () => {
  const { currentScene } = useExperience();

  return (
    <>
      {currentScene === 'ROSE_UNIVERSE' && <RoseScene />}
      {currentScene === 'GALAXY' && <GalaxyScene />}
      {currentScene === 'EYES' && <EyesScene />}
      {currentScene === 'MEMORIES' && <GardenScene />}
      {currentScene === 'CASTLE' && <CastleScene />}
      {currentScene === 'POETRY' && <PoetryScene />}
      {currentScene === 'FINAL' && <FinalDimensionScene />}
    </>
  );
};
