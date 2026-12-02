/** A stage: its fighting width and how to draw its background. */
export interface StageDef {
  id: string;
  name: string;
  /** Fighting width in pixels; the camera scrolls when it is wider than 640. */
  width: number;
  /** Background image layers (far to near) once art exists; empty uses the placeholder painter. */
  layers: { image: string; parallax: number; y: number }[];
}

export const STAGES: Record<string, StageDef> = {
  heavensArena: {
    id: 'heavensArena',
    name: 'Heavens Arena',
    width: 900,
    layers: [],
  },
};
