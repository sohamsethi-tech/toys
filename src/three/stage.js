import { SRGBColorSpace } from "three";

export const STORY_IDS = [5, 9];
export const STORY_FOCUS_START = 0.34;
export const STORY_FOCUS_END = 0.74;

export function prepareStageTexture(texture) {
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
}

export function stageSrc(url) {
  if (!url) return url;
  return url.replace("w=900", "w=720").replace("q=80", "q=70");
}

export function smoothstep(edge0, edge1, x) {
  const span = edge1 - edge0 || 1;
  const t = Math.min(1, Math.max(0, (x - edge0) / span));
  return t * t * (3 - 2 * t);
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}
