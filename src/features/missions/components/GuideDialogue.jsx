import React, { useState, useEffect } from 'react';
import { AegisGuideSprite } from '../../../platform/components/Icons';

export const GuideDialogue = ({ 
  dialogueText = '', 
  onContinue, 
  canAdvance = true,
  buttonLabel = 'Proceed'
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    setDisplayedText('');
    setIsTyping(true);
    let index = 0;
    const speed = 18; // ms per character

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
      className="dialogue-box" 
      onClick={handleSkipTyping}
      style={{ cursor: isTyping ? 'pointer' : 'default', margin: '14px 0' }}
    >
      <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
        {/* Pixel Sprite Portrait */}
        <div style={{
          flexShrink: 0,
          width: '48px',
          height: '48px',
          borderRadius: '4px',
          border: '1px solid var(--cyan-primary)',
          background: 'rgba(0, 240, 255, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--cyan-glow)'
        }}>
          <AegisGuideSprite size={38} />
        </div>

        {/* Text Area */}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '0.92rem', lineHeight: '1.6', minHeight: '48px', color: '#e0f2fe' }}>
            {displayedText}
            {isTyping && <span className="typewriter-cursor" />}
          </div>

          {/* Action indicator */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginTop: '8px', gap: '12px' }}>
            {isTyping ? (
              <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                Click box to fast-forward text ▾
              </span>
            ) : (
              canAdvance && onContinue && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onContinue();
                  }}
                  className="btn btn-outline"
                  style={{ padding: '4px 14px', fontSize: '0.75rem', borderColor: 'var(--cyan-primary)' }}
                >
                  {buttonLabel} ▾
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
