import React from 'react';

/**
 * RPGActionMenu — Authentic Undertale / Arcade style Battle Action Menu
 * [ ♥ FIGHT / EXPLOIT ]  [ ✦ LEARN / THEORY ]  [ ❖ EXPLORE / RECON ]  [ ✦ RUN / RESET ]
 * Reference: panel 9 of media_1789715198287.jpg
 */
export const RPGActionMenu = ({
  onFight,
  onLearn,
  onExplore,
  onRun,
  fightLabel = 'FIGHT',
  learnLabel = 'LEARN',
  exploreLabel = 'EXPLORE',
  runLabel = 'RUN',
  activeTab = null,
  disabled = false
}) => {
  return (
    <div className="rpg-actions-container">
      {/* 1. FIGHT / EXPLOIT (Magenta) */}
      <button
        type="button"
        onClick={onFight}
        disabled={disabled}
        className={`rpg-action-btn rpg-action-fight ${activeTab === 'fight' ? 'active' : ''}`}
        title="Execute exploit or attack action"
      >
        <span style={{ color: '#ec4899', fontSize: '1rem', lineHeight: 1 }}>♥</span>
        <span>{fightLabel}</span>
      </button>

      {/* 2. LEARN / THEORY (Amber / Gold) */}
      <button
        type="button"
        onClick={onLearn}
        disabled={disabled}
        className={`rpg-action-btn rpg-action-learn ${activeTab === 'learn' ? 'active' : ''}`}
        title="Open vulnerability theory and architectural insight"
      >
        <span style={{ color: '#f59e0b', fontSize: '0.9rem', lineHeight: 1 }}>✦</span>
        <span>{learnLabel}</span>
      </button>

      {/* 3. EXPLORE / RECON (Cyan) */}
      <button
        type="button"
        onClick={onExplore}
        disabled={disabled}
        className={`rpg-action-btn rpg-action-explore ${activeTab === 'explore' ? 'active' : ''}`}
        title="Reconnaissance, source inspection, environment probing"
      >
        <span style={{ color: '#00f0ff', fontSize: '0.9rem', lineHeight: 1 }}>❖</span>
        <span>{exploreLabel}</span>
      </button>

      {/* 4. RUN / RESET (Purple) */}
      <button
        type="button"
        onClick={onRun}
        disabled={disabled}
        className={`rpg-action-btn rpg-action-run ${activeTab === 'run' ? 'active' : ''}`}
        title="Reset attempt or return"
      >
        <span style={{ color: '#a855f7', fontSize: '0.9rem', lineHeight: 1 }}>✦</span>
        <span>{runLabel}</span>
      </button>
    </div>
  );
};
