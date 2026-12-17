// Photo-based hero character. The images live in /public/character/.
// To add a new look (glasses off, cap on, ...), drop a transparent PNG in that folder
// and register it in IMAGES below. Key format: "outfit|glasses|cap" (1 = on, 0 = off).
// A customizer button only works when an image exists for the state it would switch to.
export const OUTFITS = {
  charcoal: { swatch: "#111111" },
  silver: { swatch: "#d8d8d6" },
  gold: { swatch: "#c9a24b" },
  matcha: { swatch: "#8fa86a" },
};

const IMAGES = {
  "charcoal|1|0": "/character/hero_charcoal.png",
  "silver|1|0": "/character/hero_silver.png",
  "gold|1|0": "/character/hero_gold.png",
  "matcha|1|0": "/character/hero_matcha.png",
  // "charcoal|0|0": "/character/hero_charcoal_noglasses.png",
  // "charcoal|1|1": "/character/hero_charcoal_cap.png",
};

const keyOf = (c) => `${c.outfit}|${c.glasses ? 1 : 0}|${c.cap ? 1 : 0}`;

export const isAvailable = (cfg, field, value) => keyOf({ ...cfg, [field]: value }) in IMAGES;

if (typeof window !== "undefined") {
  Object.values(IMAGES).forEach((src) => {
    const i = new Image();
    i.src = src;
  });
}

export default function Character({ glasses, cap, outfit }) {
  const src = IMAGES[keyOf({ glasses, cap, outfit })] || IMAGES["charcoal|1|0"];
  return <img className="char" src={src} alt="Portrait of the portfolio owner wearing sunglasses and an oversized tee" draggable="false" decoding="async" />;
}
