import React from 'react';
import { ShieldIcon, TerminalIcon, SparklesIcon } from '../../../platform/components/Icons';

export const TheoryCard = ({ theory }) => {
  if (!theory) return null;

  return (
    <div className="crt-frame" style={{
      padding: '20px',
      margin: '16px 0',
      background: 'rgba(8, 14, 25, 0.95)',
      border: '1px solid rgba(168, 85, 247, 0.35)',
      boxShadow: '0 0 20px rgba(168, 85, 247, 0.12)'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '14px',
        borderBottom: '1px solid rgba(168, 85, 247, 0.2)',
        paddingBottom: '8px'
      }}>
        <SparklesIcon size={16} color="var(--purple-cosmic)" />
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.8rem',
          fontWeight: 700,
          color: 'var(--purple-cosmic)',
          letterSpacing: '0.06em',
          textTransform: 'uppercase'
        }}>
          // TACTICAL SECURITY THEORY
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px', fontSize: '0.84rem' }}>
        {theory.what && (
          <div>
            <strong style={{ color: 'var(--cyan-primary)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', display: 'block', marginBottom: '2px' }}>
              WHAT HAPPENED?
            </strong>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              {theory.what}
            </p>
          </div>
        )}

        {theory.why && (
          <div>
            <strong style={{ color: 'var(--amber-warning)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', display: 'block', marginBottom: '2px' }}>
              WHY DID IT OCCUR?
            </strong>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              {theory.why}
            </p>
          </div>
        )}

        {theory.defense && (
          <div style={{
            background: 'rgba(16, 185, 129, 0.06)',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            padding: '10px 14px',
            borderRadius: '4px',
            marginTop: '4px'
          }}>
            <strong style={{ color: 'var(--emerald-accent)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
              <ShieldIcon size={14} color="var(--emerald-accent)" />
              REAL-WORLD DEFENSE
            </strong>
            <p style={{ color: '#a7f3d0', fontSize: '0.82rem', lineHeight: '1.5' }}>
              {theory.defense}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
