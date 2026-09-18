import React from 'react';

export const StepArrow = ({ 
  instruction = '', 
  direction = 'down', 
  label = 'TARGET OBJECTIVE' 
}) => {
  return (
    <div style={{
      display: 'inline-flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '6px',
      margin: '8px 0',
      animation: 'subtleBounce 2s infinite ease-in-out'
    }}>
      <style>{`
        @keyframes subtleBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
      `}</style>
      
      <div style={{
        background: 'rgba(0, 240, 255, 0.12)',
        border: '1px solid var(--cyan-primary)',
        borderRadius: '3px',
        padding: '5px 12px',
        fontSize: '0.76rem',
        fontFamily: 'var(--font-mono)',
        color: 'var(--cyan-primary)',
        boxShadow: 'var(--cyan-glow)',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        <span style={{ fontWeight: 800 }}>[ {label} ]</span>
        <span style={{ color: 'var(--text-primary)' }}>{instruction}</span>
      </div>

      {direction === 'down' && (
        <svg width="24" height="18" viewBox="0 0 24 18" fill="none">
          <path d="M12 16L4 4H20L12 16Z" fill="#00f0ff" />
        </svg>
      )}
    </div>
  );
};
