export const STYLE_MODE='CINEMATIC_FANTASY';
export const SHOW_STYLE_SELECTOR=true;
const base={treeIntensity:1,ribbonIntensity:1,glowIntensity:1,starIntensity:1,snowIntensity:1,starOpacity:.65,snowOpacity:.35,ribbonGlowOpacity:.23,photoGlowOpacity:.22,photoHoverGlow:.35,heartOpacity:.72,heartEdgeOpacity:.6,exposure:1,background:0x030715,treeColor:0xfff3de,treeSecondaryColor:0xc3b8e7,starColor:0xeaf4ff,accentColor:0xe4c89d,ribbonCoreColor:0xfff8ee,ribbonGlowColor:0xe4c89d,heartColor:0xf2c5db,heartGlowColor:0xf4a9d1,snowColor:0xeaf4ff,photoFrameColor:0xf5ebdc,photoGlowColor:0xe4c89d,greetingColor:0xfff3de,bloomStrength:.95,bloomRadius:.65,bloomThreshold:.65,treeParticleSize:2.1,starParticleSize:1.5,snowParticleSize:2.2,ribbonParticleSize:2.5,ribbonGlowSize:8,treeOpacity:.85,ribbonOpacity:.8,animationDuration:15,twinkleSpeed:.75,treeParticleCount:22000,snowCount:2200,starCount:3200,foregroundBokehRatio:.035,particleSharpness:1.5,ribbonTurns:5.2,heartMaterialType:'crystal',heartGlowIntensity:.65,photoFrameThickness:.075,parallaxStrength:.14,snowSpeed:.33,greetingFont:'Great Vibes',treeSilhouetteSoftness:.14,distribution:'layered'};
export const STYLE_PRESETS={
DREAMY_PINK:{...base,background:0x080b19,treeColor:0xfff4f7,treeSecondaryColor:0xf5c5d9,accentColor:0xe9ceac,ribbonGlowColor:0xf3b8d2,heartColor:0xf5c5d9,heartGlowColor:0xf5b0d0,photoFrameColor:0xfff3e8,photoGlowColor:0xf5c5d9,greetingColor:0xffe6ef,bloomStrength:.85,bloomRadius:.8,treeParticleCount:16500,treeParticleSize:2.4,particleSharpness:1.1,animationDuration:12.5,distribution:'soft',treeSilhouetteSoftness:.23,foregroundBokehRatio:.025},
MIDNIGHT_CELESTIAL:{...base,background:0x020617,treeColor:0xeaf4ff,treeSecondaryColor:0xa8c9ed,accentColor:0xb7b4e0,ribbonCoreColor:0xf5faff,ribbonGlowColor:0x9ec8ff,heartColor:0xd4e8ff,heartGlowColor:0xa8c9ed,photoFrameColor:0xe8edf5,photoGlowColor:0xa8c9ed,greetingColor:0xeaf4ff,bloomStrength:.4,bloomRadius:.4,treeParticleCount:14300,treeParticleSize:1.65,particleSharpness:2.3,starCount:4200,snowCount:1300,animationDuration:13,distribution:'shell',foregroundBokehRatio:.009},
LUXURY_CHAMPAGNE:{...base,background:0x080706,treeColor:0xfff8e9,treeSecondaryColor:0xdfc49b,accentColor:0xf0e4d3,ribbonGlowColor:0xdfc49b,heartColor:0xf0d9bc,heartGlowColor:0xdfc49b,photoFrameColor:0xfff4df,photoGlowColor:0xb89a71,greetingColor:0xfff8e9,bloomStrength:.32,bloomRadius:.35,treeParticleCount:12100,treeParticleSize:1.55,particleSharpness:2.7,ribbonGlowSize:4.5,starCount:1800,snowCount:850,animationDuration:12,distribution:'shell',heartMaterialType:'glass',foregroundBokehRatio:.005,photoFrameThickness:.06},
CRYSTAL_WINTER:{...base,background:0x040d18,treeColor:0xf5fcff,treeSecondaryColor:0xc5e8fa,accentColor:0x92beda,ribbonCoreColor:0xffffff,ribbonGlowColor:0xa9ddff,heartColor:0xe1f6ff,heartGlowColor:0xb8eaff,photoFrameColor:0xffffff,photoGlowColor:0xc5e8fa,greetingColor:0xf5fcff,bloomStrength:.6,bloomRadius:.48,treeParticleCount:18700,particleSharpness:2.5,snowCount:4800,snowSpeed:.48,snowParticleSize:2.1,animationDuration:12.5,distribution:'crystal',foregroundBokehRatio:.02},
CINEMATIC_FANTASY:{...base}};
// V1.2: per-style light calibration. The two other presets retain V1.1 values.
Object.assign(STYLE_PRESETS.CINEMATIC_FANTASY, {
  bloomStrength:.58,bloomRadius:.52,bloomThreshold:.78,
  treeOpacity:.72,treeParticleSize:1.9,treeIntensity:.78,
  ribbonOpacity:.62,ribbonParticleSize:2.0,ribbonGlowSize:4.8,ribbonGlowOpacity:.17,ribbonIntensity:.85,glowIntensity:.75,
  starOpacity:.48,starIntensity:.85,starParticleSize:1.35,foregroundBokehRatio:.021,
  snowOpacity:.24,snowIntensity:.8,snowParticleSize:1.5,snowColor:0xcbd5e3,
  heartGlowIntensity:.43,heartOpacity:.62,heartEdgeOpacity:.46,photoGlowOpacity:.14,photoHoverGlow:.24,exposure:.92
});
Object.assign(STYLE_PRESETS.CRYSTAL_WINTER, {
  bloomStrength:.42,bloomRadius:.42,bloomThreshold:.80,
  treeColor:0xeaf3fa,treeSecondaryColor:0xa9cde5,treeOpacity:.68,treeParticleSize:1.7,treeIntensity:.74,
  ribbonOpacity:.58,ribbonParticleSize:1.8,ribbonGlowSize:3.8,ribbonGlowOpacity:.15,ribbonIntensity:.82,glowIntensity:.72,
  starOpacity:.45,starIntensity:.8,starParticleSize:1.2,foregroundBokehRatio:.012,
  snowOpacity:.21,snowIntensity:.72,snowParticleSize:1.25,snowColor:0xbacfe1,
  heartGlowIntensity:.36,heartOpacity:.60,heartEdgeOpacity:.42,photoGlowOpacity:.13,photoHoverGlow:.22,exposure:.94
});
Object.assign(STYLE_PRESETS.DREAMY_PINK, {
  bloomStrength:.48,bloomRadius:.56,bloomThreshold:.76,
  treeColor:0xf6eef2,treeSecondaryColor:0xe3b7cd,treeOpacity:.70,treeParticleSize:1.85,treeIntensity:.76,
  ribbonGlowColor:0xdba9c1,ribbonOpacity:.60,ribbonParticleSize:1.9,ribbonGlowSize:4.3,ribbonGlowOpacity:.17,ribbonIntensity:.84,glowIntensity:.75,
  starOpacity:.46,starIntensity:.82,starParticleSize:1.2,foregroundBokehRatio:.015,
  snowOpacity:.23,snowIntensity:.78,snowParticleSize:1.3,snowColor:0xd1c6d6,
  heartGlowIntensity:.39,heartOpacity:.62,heartEdgeOpacity:.44,photoGlowOpacity:.14,photoHoverGlow:.23,exposure:.94
});


// V1.5: 20% more background stars in every style; no extra exposure or bloom.
for (const preset of Object.values(STYLE_PRESETS)) {
  preset.starCount = Math.round(preset.starCount * 1.20);
}
