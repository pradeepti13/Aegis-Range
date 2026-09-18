import React from 'react';
import { CheckCircleIcon } from '../../../platform/components/Icons';

export const MissionProgress = ({ steps = [], currentStepIndex = 0 }) => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      background: 'rgba(8, 12, 22, 0.75)',
      padding: '10px 16px',
      borderRadius: '4px',
      border: '1px solid var(--border-subtle)',
      fontFamily: 'var(--font-mono)',
      fontSize: '0.76rem',
      overflowX: 'auto'
    }}>
      <span style={{ color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', flexShrink: 0 }}>
        STEPS:
      </span>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        {steps.map((step, idx) => {
          const isDone = idx < currentStepIndex;
          const isActive = idx === currentStepIndex;

          return (
            <div
              key={step.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '3px 10px',
                borderRadius: '3px',
                background: isActive 
                  ? 'rgba(0, 240, 255, 0.12)' 
                  : isDone 
                  ? 'rgba(16, 185, 129, 0.1)' 
                  : 'rgba(255, 255, 255, 0.03)',
                border: `1px solid ${
                  isActive 
                    ? 'var(--cyan-primary)' 
                    : isDone 
                    ? 'var(--emerald-accent)' 
                    : 'rgba(255, 255, 255, 0.08)'
                }`,
                color: isActive 
                  ? 'var(--cyan-primary)' 
                  : isDone 
                  ? 'var(--emerald-accent)' 
                  : 'var(--text-muted)'
              }}
            >
              {isDone ? (
                <CheckCircleIcon size={12} color="var(--emerald-accent)" />
              ) : (
                <span>0{idx + 1}</span>
              )}
              <span>{step.title.split(':')[1] || step.title}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
