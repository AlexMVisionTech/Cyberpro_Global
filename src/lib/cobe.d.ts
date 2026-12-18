export type GlobeMarker = {
  id: string;
  location: [number, number];
  size: number;
  color: [number, number, number];
};

export type GlobeArc = {
  id: string;
  from: [number, number];
  to: [number, number];
  color: [number, number, number];
};

export type GlobeConfig = {
  devicePixelRatio?: number;
  width?: number;
  height?: number;
  phi?: number;
  theta?: number;
  dark?: number;
  diffuse?: number;
  scale?: number;
  offset?: [number, number];
  opacity?: number;
  mapSamples?: number;
  mapBrightness?: number;
  mapBaseBrightness?: number;
  baseColor?: [number, number, number];
  markerColor?: [number, number, number];
  glowColor?: [number, number, number];
  markers?: GlobeMarker[];
  arcs?: GlobeArc[];
  arcColor?: [number, number, number];
  arcWidth?: number;
  arcHeight?: number;
  markerElevation?: number;
};

export declare function createGlobe(
  canvas: HTMLCanvasElement,
  config: GlobeConfig,
): {
  update: (config: Partial<GlobeConfig>) => void;
  destroy: () => void;
};
