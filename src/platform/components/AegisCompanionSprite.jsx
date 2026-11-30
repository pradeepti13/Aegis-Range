import React from 'react';

/**
 * AegisCompanionSprite — Authentic pixel-art cyber cat/fox familiar
 * Directly inspired by the companion sprite in reference media_1789715198287.jpg
 */
export const AegisCompanionSprite = ({ size = 64, className = '', mood = 'normal' }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 32 32" 
      fill="none" 
      className={className}
      style={{ imageRendering: 'pixelated', shapeRendering: 'crispEdges' }}
    >
      {/* Sparkles / Stardust halo */}
      <rect x="3" y="6" width="2" height="2" fill="#00f0ff" opacity="0.6" />
      <rect x="27" y="5" width="2" height="2" fill="#38bdf8" opacity="0.8" />
      <rect x="2" y="18" width="1" height="2" fill="#a855f7" opacity="0.5" />
      <rect x="29" y="16" width="2" height="1" fill="#ec4899" opacity="0.6" />

      {/* Left Ear Outline & Fur */}
      <rect x="7" y="3" width="2" height="2" fill="#0f172a" />
      <rect x="7" y="5" width="3" height="3" fill="#1e293b" />
      <rect x="8" y="4" width="2" height="3" fill="#38bdf8" />
      <rect x="9" y="6" width="2" height="3" fill="#e0f2fe" />
      <rect x="8" y="7" width="2" height="2" fill="#0284c7" />

      {/* Right Ear Outline & Fur */}
      <rect x="23" y="3" width="2" height="2" fill="#0f172a" />
      <rect x="22" y="5" width="3" height="3" fill="#1e293b" />
      <rect x="22" y="4" width="2" height="3" fill="#38bdf8" />
      <rect x="21" y="6" width="2" height="3" fill="#e0f2fe" />
      <rect x="22" y="7" width="2" height="2" fill="#0284c7" />

      {/* Crown / Forehead Head Shape */}
      <rect x="10" y="6" width="12" height="4" fill="#0f172a" />
      <rect x="11" y="7" width="10" height="3" fill="#f8fafc" />
      <rect x="13" y="5" width="6" height="2" fill="#e2e8f0" />

      {/* Cyber Crest Forehead Gem / Sigil */}
      <rect x="15" y="7" width="2" height="2" fill="#00f0ff" />

      {/* Head Outer Bounds & Cheeks */}
      <rect x="6" y="10" width="20" height="7" fill="#0f172a" />
      <rect x="7" y="10" width="18" height="6" fill="#f8fafc" />
      <rect x="5" y="12" width="3" height="4" fill="#f8fafc" />
      <rect x="24" y="12" width="3" height="4" fill="#f8fafc" />

      {/* Soft Blue Shading on Cheeks */}
      <rect x="7" y="14" width="3" height="2" fill="#cbd5e1" />
      <rect x="22" y="14" width="3" height="2" fill="#cbd5e1" />

      {/* Eyes (Glowing Cyber Cyan with White Highlights) */}
      {/* Left Eye */}
      <rect x="9" y="11" width="4" height="4" fill="#0284c7" />
      <rect x="9" y="12" width="3" height="3" fill="#00f0ff" />
      <rect x="9" y="11" width="2" height="2" fill="#ffffff" />
      <rect x="11" y="13" width="1" height="1" fill="#38bdf8" />

      {/* Right Eye */}
      <rect x="19" y="11" width="4" height="4" fill="#0284c7" />
      <rect x="20" y="12" width="3" height="3" fill="#00f0ff" />
      <rect x="19" y="11" width="2" height="2" fill="#ffffff" />
      <rect x="20" y="13" width="1" height="1" fill="#38bdf8" />

      {/* Nose & Mouth */}
      <rect x="15" y="14" width="2" height="1" fill="#38bdf8" />
      <rect x="14" y="15" width="1" height="1" fill="#64748b" />
      <rect x="17" y="15" width="1" height="1" fill="#64748b" />
      <rect x="15" y="15" width="2" height="1" fill="#cbd5e1" />

      {/* Cyber Collar / Tactical Choker */}
      <rect x="9" y="17" width="14" height="2" fill="#1e1b4b" />
      <rect x="10" y="17" width="12" height="2" fill="#312e81" />
      <rect x="15" y="17" width="2" height="3" fill="#00f0ff" />
      <rect x="14" y="19" width="4" height="1" fill="#38bdf8" />

      {/* Body / Chest Fur */}
      <rect x="9" y="19" width="14" height="8" fill="#0f172a" />
      <rect x="11" y="19" width="10" height="7" fill="#f8fafc" />
      <rect x="12" y="20" width="8" height="5" fill="#ffffff" />
      <rect x="10" y="21" width="2" height="4" fill="#cbd5e1" />
      <rect x="20" y="21" width="2" height="4" fill="#cbd5e1" />

      {/* Front Paws */}
      <rect x="11" y="26" width="3" height="3" fill="#0f172a" />
      <rect x="11" y="26" width="2" height="2" fill="#f8fafc" />
      <rect x="18" y="26" width="3" height="3" fill="#0f172a" />
      <rect x="19" y="26" width="2" height="2" fill="#f8fafc" />

      {/* Fluffy Tail Curled on Right */}
      <rect x="22" y="21" width="4" height="6" fill="#0f172a" />
      <rect x="23" y="20" width="4" height="5" fill="#cbd5e1" />
      <rect x="24" y="18" width="4" height="4" fill="#e2e8f0" />
      <rect x="25" y="17" width="3" height="3" fill="#00f0ff" />
      <rect x="26" y="16" width="2" height="2" fill="#ffffff" />

      {/* Ground Pixel Shadow */}
      <rect x="8" y="28" width="16" height="2" fill="#030712" opacity="0.8" />
      <rect x="10" y="29" width="12" height="1" fill="#00f0ff" opacity="0.25" />
    </svg>
  );
};
