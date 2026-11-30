import React from 'react';

/**
 * WandererSkyline — Authentic 8-bit / 16-bit Pixel Cyber Scene
 * Featuring the giant moon, stars, cyberpunk skyline, and the lone cloaked wanderer on the ledge.
 * Reference: panel 1 & panel 3 of media_1789715198287.jpg
 */
export const WandererSkyline = ({ height = 240, className = '', showWanderer = true }) => {
  return (
    <div 
      className={`pixel-skyline-container ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        height: `${height}px`,
        overflow: 'hidden',
        background: 'radial-gradient(circle at 50% 30%, #0c1633 0%, #050811 75%)',
        borderBottom: '2px solid rgba(0, 240, 255, 0.25)'
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 600 240"
        preserveAspectRatio="xMidYMid slice"
        style={{ imageRendering: 'pixelated', shapeRendering: 'crispEdges' }}
      >
        <defs>
          <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#cffafe" stopOpacity="1" />
            <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.8" />
            <stop offset="85%" stopColor="#0284c7" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#050811" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Stars / Dust */}
        <rect x="40" y="30" width="3" height="3" fill="#ffffff" opacity="0.8" />
        <rect x="85" y="70" width="2" height="2" fill="#38bdf8" opacity="0.9" />
        <rect x="120" y="25" width="2" height="2" fill="#a855f7" opacity="0.8" />
        <rect x="180" y="55" width="3" height="3" fill="#ffffff" opacity="0.7" />
        <rect x="450" y="35" width="2" height="2" fill="#ffffff" opacity="0.8" />
        <rect x="490" y="65" width="3" height="3" fill="#00f0ff" opacity="0.9" />
        <rect x="540" y="20" width="2" height="2" fill="#ffffff" opacity="0.8" />
        <rect x="570" y="80" width="3" height="3" fill="#ec4899" opacity="0.7" />

        {/* Giant Pixel Moon in Center/Upper-Center */}
        <circle cx="300" cy="90" r="75" fill="url(#moonGlow)" opacity="0.25" />
        {/* Moon Disk (Step Pixelated) */}
        <rect x="260" y="35" width="80" height="110" fill="#e0f2fe" opacity="0.85" />
        <rect x="245" y="50" width="110" height="80" fill="#e0f2fe" opacity="0.85" />
        <rect x="250" y="42" width="100" height="96" fill="#f8fafc" opacity="0.9" />
        <rect x="240" y="60" width="120" height="60" fill="#f8fafc" opacity="0.9" />
        {/* Moon Crater Pixels */}
        <rect x="265" y="60" width="14" height="10" fill="#93c5fd" opacity="0.7" />
        <rect x="315" y="50" width="20" height="16" fill="#93c5fd" opacity="0.7" />
        <rect x="300" y="85" width="25" height="18" fill="#93c5fd" opacity="0.6" />
        <rect x="270" y="95" width="16" height="14" fill="#93c5fd" opacity="0.6" />
        <rect x="325" y="110" width="14" height="12" fill="#93c5fd" opacity="0.5" />

        {/* Distant Cyber Skyline Silhouette */}
        {/* Left Buildings */}
        <rect x="20" y="120" width="35" height="120" fill="#060b17" />
        <rect x="60" y="100" width="40" height="140" fill="#091024" />
        <rect x="75" y="80" width="6" height="20" fill="#00f0ff" opacity="0.7" />
        <rect x="105" y="130" width="30" height="110" fill="#070d1c" />
        <rect x="140" y="110" width="50" height="130" fill="#091024" />
        {/* Cyber Windows glow */}
        <rect x="70" y="115" width="4" height="4" fill="#00f0ff" opacity="0.8" />
        <rect x="80" y="115" width="4" height="4" fill="#00f0ff" opacity="0.8" />
        <rect x="70" y="130" width="4" height="4" fill="#a855f7" opacity="0.8" />
        <rect x="150" y="125" width="4" height="6" fill="#38bdf8" opacity="0.7" />
        <rect x="165" y="140" width="4" height="6" fill="#38bdf8" opacity="0.7" />

        {/* Right Buildings */}
        <rect x="420" y="115" width="45" height="125" fill="#091024" />
        <rect x="470" y="95" width="35" height="145" fill="#060b17" />
        <rect x="485" y="75" width="4" height="20" fill="#ec4899" opacity="0.7" />
        <rect x="510" y="130" width="40" height="110" fill="#080e20" />
        <rect x="555" y="110" width="35" height="130" fill="#050811" />
        {/* Windows */}
        <rect x="430" y="135" width="4" height="4" fill="#00f0ff" opacity="0.8" />
        <rect x="445" y="150" width="4" height="4" fill="#00f0ff" opacity="0.8" />
        <rect x="480" y="115" width="4" height="4" fill="#fbbf24" opacity="0.8" />

        {/* Center foreground Ruined Stone Ledge / Cyber Platform */}
        <polygon points="210,240 250,185 350,185 390,240" fill="#0b1326" />
        <line x1="250" y1="185" x2="350" y2="185" stroke="#00f0ff" strokeWidth="2" strokeOpacity="0.8" />
        <rect x="250" y="187" width="100" height="8" fill="#141f3d" />
        <rect x="235" y="195" width="130" height="45" fill="#070c1a" />

        {/* Lone Cloaked Cyber Wanderer Silhouette */}
        {showWanderer && (
          <g transform="translate(290, 140)">
            {/* Hood / Head */}
            <rect x="7" y="5" width="6" height="6" fill="#030712" />
            <rect x="8" y="7" width="2" height="2" fill="#00f0ff" opacity="0.9" /> {/* glowing eye/visor */}
            {/* Cloak & Body */}
            <rect x="5" y="11" width="10" height="18" fill="#030712" />
            {/* Cloak folds / highlights */}
            <rect x="4" y="15" width="3" height="15" fill="#091024" />
            <rect x="13" y="14" width="4" height="16" fill="#0284c7" opacity="0.7" />
            {/* Staff or cyber baton */}
            <rect x="18" y="8" width="2" height="34" fill="#00f0ff" opacity="0.8" />
            <rect x="17" y="6" width="4" height="4" fill="#ffffff" />
            {/* Ledge contact shadow */}
            <rect x="2" y="43" width="18" height="2" fill="#000000" opacity="0.8" />
          </g>
        )}
      </svg>

      {/* Atmospheric CRT scanline over the canvas */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%)',
        backgroundSize: '100% 4px',
        pointerEvents: 'none'
      }} />
    </div>
  );
};
