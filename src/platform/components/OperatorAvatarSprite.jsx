import React from 'react';

/**
 * OperatorAvatarSprite — Authentic pixel art cyber cadet avatar
 * Matching the Operator portrait in reference media_1789715198287.jpg
 */
export const OperatorAvatarSprite = ({ size = 64, className = '' }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 32 32" 
      fill="none" 
      className={className}
      style={{ imageRendering: 'pixelated', shapeRendering: 'crispEdges' }}
    >
      {/* Background dark grid */}
      <rect width="32" height="32" fill="#040814" />
      <rect x="0" y="0" width="32" height="32" fill="none" stroke="#00f0ff" strokeWidth="1" strokeOpacity="0.3" />

      {/* Cyber Hair Top / Silhouette */}
      <rect x="10" y="3" width="12" height="3" fill="#0b1329" />
      <rect x="8" y="5" width="16" height="4" fill="#0e1738" />
      <rect x="7" y="7" width="18" height="5" fill="#141f47" />
      <rect x="6" y="9" width="3" height="8" fill="#0e1738" />
      <rect x="23" y="9" width="3" height="8" fill="#0e1738" />

      {/* Hair Highlights (Deep Blue & Violet Cyber Sheen) */}
      <rect x="11" y="4" width="4" height="2" fill="#2563eb" />
      <rect x="17" y="5" width="3" height="2" fill="#3b82f6" />
      <rect x="7" y="11" width="2" height="5" fill="#1d4ed8" />
      <rect x="23" y="11" width="2" height="5" fill="#1d4ed8" />

      {/* Face Skin Bounds */}
      <rect x="9" y="10" width="14" height="11" fill="#f8fafc" />
      <rect x="10" y="11" width="12" height="10" fill="#f1f5f9" />
      <rect x="10" y="19" width="12" height="3" fill="#e2e8f0" />
      <rect x="12" y="21" width="8" height="2" fill="#cbd5e1" />

      {/* Hair Fringe / Bangs covering forehead */}
      <rect x="9" y="9" width="3" height="5" fill="#0b1329" />
      <rect x="13" y="9" width="2" height="6" fill="#0e1738" />
      <rect x="17" y="9" width="3" height="5" fill="#0b1329" />
      <rect x="21" y="9" width="2" height="6" fill="#141f47" />

      {/* Eyes (Glowing Cyber Cyan) */}
      {/* Left Eye */}
      <rect x="10" y="14" width="3" height="3" fill="#0284c7" />
      <rect x="11" y="14" width="2" height="2" fill="#00f0ff" />
      <rect x="11" y="14" width="1" height="1" fill="#ffffff" />
      {/* Right Eye */}
      <rect x="18" y="14" width="3" height="3" fill="#0284c7" />
      <rect x="19" y="14" width="2" height="2" fill="#00f0ff" />
      <rect x="19" y="14" width="1" height="1" fill="#ffffff" />

      {/* Blush / Tech Shader */}
      <rect x="10" y="18" width="2" height="1" fill="#ec4899" opacity="0.4" />
      <rect x="19" y="18" width="2" height="1" fill="#ec4899" opacity="0.4" />

      {/* Mouth */}
      <rect x="15" y="19" width="2" height="1" fill="#64748b" />

      {/* Cyber Collar / Tactical Jacket Neck */}
      <rect x="8" y="23" width="16" height="3" fill="#0a0f1d" />
      <rect x="10" y="24" width="12" height="2" fill="#00f0ff" />
      <rect x="13" y="24" width="6" height="3" fill="#0284c7" />

      {/* Shoulders & Jacket */}
      <rect x="4" y="26" width="24" height="6" fill="#060c1c" />
      <rect x="6" y="26" width="4" height="6" fill="#0f172a" />
      <rect x="22" y="26" width="4" height="6" fill="#0f172a" />
      <rect x="11" y="26" width="10" height="6" fill="#0284c7" />
      <rect x="14" y="27" width="4" height="5" fill="#00f0ff" />
    </svg>
  );
};
