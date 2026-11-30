import React, { useState, useEffect } from 'react';
import { AegisCompanionSprite } from './AegisCompanionSprite';

/**
 * PixelDialogueBox — Undertale-inspired Dialogue Box
 * Features double-line pixel border, speaker badge, companion portrait,
 * typewriter text animation, and blinking continue arrow ▼.
 */
export const PixelDialogueBox = ({
  speaker = 'AEGIS',
  dialogueText = '',
  portrait = null,
  onContinue = null,
  continueLabel = 'PROCEED',
  canAdvance = true,
  children = null
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    setDisplayedText('');
    setIsTyping(true);
    let index = 0;
    const speed = 16; // 16ms per character typewriter

    const interval = setInterval(() => {
      if (index < dialogueText.length) {
        setDisplayedText(prev => prev + dialogueText.charAt(index));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [dialogueText]);

  const handleSkipTyping = () => {
    if (isTyping) {
      setDisplayedText(dialogueText);
      setIsTyping(false);
    }
  };

  return (
    <div 
      className="undertale-dialogue-box" 
      onClick={handleSkipTyping}
      style={{ cursor: isTyping ? 'pointer' : 'default', margin: '14px 0' }}
    >
      {/* Speaker Tag Badge */}
      <div className="undertale-speaker-badge">
        [ {speaker} ]
      </div>

      {/* Portrait Box */}
      <div style={{
        flexShrink: 0,
        width: '58px',
        height: '58px',
        border: '2px solid var(--border-bright)',
        background: 'rgba(0, 240, 255, 0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: 'inset 0 0 10px rgba(0, 240, 255, 0.2)'
      }}>
        {portrait || <AegisCompanionSprite size={48} />}
      </div>

      {/* Dialogue Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.94rem',
          lineHeight: '1.65',
          color: '#e0f2fe',
          minHeight: '48px',
          whiteSpace: 'pre-line'
        }}>
          {displayedText}
          {isTyping && <span className="typewriter-cursor" />}
          {!isTyping && <span className="undertale-continue-indicator">▼</span>}
        </div>

        {/* Optional Custom Slots (e.g. Action Menu or Choices) */}
        {children && (
          <div style={{ marginTop: '12px' }}>
            {children}
          </div>
        )}

        {/* Advance Control */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginTop: '10px', gap: '12px' }}>
          {isTyping ? (
            <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontFamily: 'var(--font-pixel-sm)' }}>
              CLICK BOX TO SKIP ▾
            </span>
          ) : (
            canAdvance && onContinue && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onContinue();
                }}
                className="btn-pixel-primary"
                style={{ padding: '6px 14px', fontSize: '0.72rem' }}
              >
                {continueLabel} ▾
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
};
