import type { MusicName } from '../../audio/audio';

/** A stage: its fighting width, music and how to draw its background. */
export interface StageDef {
  id: string;
  name: string;
  /** Fighting width in pixels; the camera scrolls when it is wider than 640. */
  width: number;
  music: MusicName;
  /** Background image layers (far to near) once art exists; empty uses the placeholder painter. */
  layers: { image: string; parallax: number; y: number }[];
}

export const STAGES: Record<string, StageDef> = {
  heavensArena: {
    id: 'heavensArena',
    name: 'Heavens Arena',
    width: 900,
    music: 'heavens_arena',
    layers: [],
  },
  trickTower: {
    id: 'trickTower',
    name: 'Trick Tower',
    width: 760,
    music: 'trick_tower',
    layers: [],
  },
  yorknew: { id: 'yorknew', name: 'York New City', width: 1000, music: 'yorknew', layers: [] },
  whaleIsland: {
    id: 'whaleIsland',
    name: 'Whale Island',
    width: 900,
    music: 'whale_island',
    layers: [],
  },
  palace: { id: 'palace', name: 'East Gorteau Palace', width: 960, music: 'palace', layers: [] },
  meteorCity: {
    id: 'meteorCity',
    name: 'Meteor City',
    width: 940,
    music: 'meteor_city',
    layers: [],
  },
  hideout: { id: 'hideout', name: 'Troupe Hideout', width: 820, music: 'hideout', layers: [] },
  greedIsland: {
    id: 'greedIsland',
    name: 'Greed Island',
    width: 1000,
    music: 'greed_island',
    layers: [],
  },
  antNest: { id: 'antNest', name: 'NGL Ant Nest', width: 900, music: 'ant_nest', layers: [] },
};

/** Stage select order. */
export const STAGE_ORDER = [
  'heavensArena',
  'trickTower',
  'yorknew',
  'hideout',
  'meteorCity',
  'whaleIsland',
  'greedIsland',
  'antNest',
  'palace',
];
