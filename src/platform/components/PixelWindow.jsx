import React from 'react';

/**
 * PixelWindow — Retro PC / OS window frame
 * With window header title, [_] [□] [X] controls, and double-line pixel border.
 * Reference: panels 6, 8, 10 of media_1789715198287.jpg
 */
export const PixelWindow = ({
  title = 'WINDOW.EXE',
  icon = null,
  colorVariant = 'cyan', // 'cyan' | 'purple' | 'magenta'
  onClose = null,
  children,
  style = {},
  className = ''
}) => {
  const borderClass = colorVariant === 'purple' 
    ? 'pixel-box-purple' 
    : colorVariant === 'magenta' 
      ? 'pixel-box-magenta' 
      : 'pixel-box-cyan';

  return (
    <div className={`pixel-box ${borderClass} ${className}`} style={{ overflow: 'hidden', ...style }}>
      {/* Title Bar */}
      <div className="pixel-window-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {icon}
          <span>{title}</span>
        </div>

        {/* Windows 95 / Retro Controls */}
        <div className="pixel-window-controls">
          <div className="pixel-win-btn" title="Minimize">_</div>
          <div className="pixel-win-btn" title="Maximize">□</div>
          <div 
            className="pixel-win-btn" 
            title="Close"
            onClick={onClose}
            style={{ cursor: onClose ? 'pointer' : 'default' }}
          >
            ✕
          </div>
        </div>
      </div>

      {/* Window Body */}
      <div style={{ padding: '16px' }}>
        {children}
      </div>
    </div>
  );
};
