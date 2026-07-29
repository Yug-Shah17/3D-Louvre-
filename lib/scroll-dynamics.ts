export const scrollDynamics = {
  progress: 0,
  velocity: 0,
  reducedMotion: false,
};

export const SCROLL_EVENT = "louvre:scroll";

export type LouvreScrollDetail = {
  progress: number;
  velocity: number;
};
