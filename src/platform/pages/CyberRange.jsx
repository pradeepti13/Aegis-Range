import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  TargetIcon, 
  LayersIcon, 
  LockIcon, 
  PlayIcon, 
  TerminalIcon, 
  ShieldIcon,
  CheckCircleIcon
} from '../components/Icons';
import { useAuth } from '../context/AuthContext';

export const CyberRange = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: '1040px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
      {/* Header */}
      <div className="crt-frame" style={{
        padding: '28px 32px',
        background: 'linear-gradient(180deg, rgba(14, 22, 38, 0.95) 0%, rgba(8, 13, 24, 0.98) 100%)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span className="badge badge-cyan">RANGE ENVIRONMENTS</span>
            <span className="badge badge-emerald">SOLO READY</span>
          </div>
          <h1 style={{ fontSize: '1.85rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginTop: '6px' }}>
            CYBER RANGE SECTOR
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '2px' }}>
            Live execution environments for offensive security, penetration testing, and tactical defense.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            type="button"
            onClick={() => navigate('/learning')}
            className="btn btn-primary"
          >
            Open Learning Path →
          </button>
        </div>
      </div>

      {/* Range Modes Grid */}
      <div className="grid grid-cols-3" style={{ gap: '20px' }}>
        
        {/* MODE 01: SOLO RANGE (AVAILABLE) */}
        <div className="crt-frame" style={{
          padding: '24px',
          border: '1px solid var(--cyan-primary)',
          boxShadow: 'var(--cyan-glow)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(180deg, rgba(14, 22, 38, 0.9) 0%, rgba(8, 13, 24, 0.95) 100%)'
        }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span className="badge badge-emerald">AVAILABLE NOW</span>
              <TargetIcon size={22} color="var(--cyan-primary)" />
            </div>

            <h3 style={{ fontSize: '1.3rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
              Solo Training Range
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '16px' }}>
              Single-player tactical sandbox with guided tutorials, theory explainers, and real-time execution feedback.
            </p>

            <div style={{
              background: 'rgba(0, 240, 255, 0.05)',
              border: '1px solid rgba(0, 240, 255, 0.2)',
              borderRadius: '4px',
              padding: '12px',
              fontSize: '0.78rem',
              fontFamily: 'var(--font-mono)',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--cyan-primary)' }}>
                <span>PLAYABLE MISSIONS:</span>
                <span>3 / 3 ACTIVE</span>
              </div>
              <div style={{ color: 'var(--text-secondary)' }}>• 01: Break the Gate (SQLi)</div>
              <div style={{ color: 'var(--text-secondary)' }}>• 02: Echo Chamber (XSS)</div>
              <div style={{ color: 'var(--text-secondary)' }}>• 03: Ghost in the Network (Recon)</div>
            </div>
          </div>

          <div style={{ marginTop: '24px' }}>
            <button
              type="button"
              onClick={() => navigate('/solo')}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              Enter Solo Range <PlayIcon size={14} />
            </button>
          </div>
        </div>

        {/* MODE 02: TEAM RANGE (LOCKED - PHASE 8) */}
        <div className="crt-frame" style={{
          padding: '24px',
          opacity: 0.7,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'rgba(10, 15, 26, 0.85)'
        }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span className="badge badge-muted"><LockIcon size={10} /> LOCKED // PHASE 8</span>
              <LayersIcon size={22} color="var(--text-muted)" />
            </div>

            <h3 style={{ fontSize: '1.3rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Team Operations Range
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '16px' }}>
              Multiplayer collaborative range. Red Team offensive operations, Blue Team telemetry detection, Purple Team collaborative review, and White Team rules control.
            </p>

            <div style={{
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '4px',
              padding: '12px',
              fontSize: '0.78rem',
              fontFamily: 'var(--font-mono)',
              color: 'var(--text-dim)'
            }}>
              STATUS: ARCHITECTURAL ROADMAP
              <div style={{ marginTop: '4px' }}>Docker Swarm / Kubernetes Isolated Range</div>
            </div>
          </div>

          <div style={{ marginTop: '24px' }}>
            <button
              type="button"
              onClick={() => navigate('/team-ops')}
              className="btn btn-secondary"
              style={{ width: '100%' }}
            >
              View Team Ops Briefing
            </button>
          </div>
        </div>

        {/* MODE 03: CUSTOM SCENARIOS (LOCKED - FUTURE) */}
        <div className="crt-frame" style={{
          padding: '24px',
          opacity: 0.65,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'rgba(10, 15, 26, 0.85)'
        }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span className="badge badge-muted"><LockIcon size={10} /> LOCKED // FUTURE</span>
              <TerminalIcon size={22} color="var(--text-muted)" />
            </div>

            <h3 style={{ fontSize: '1.3rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Custom Scenarios & CTF
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '16px' }}>
              User-authored vulnerable application blueprints, custom flag generation, CTFd scenario imports, and community challenges.
            </p>

            <div style={{
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '4px',
              padding: '12px',
              fontSize: '0.78rem',
              fontFamily: 'var(--font-mono)',
              color: 'var(--text-dim)'
            }}>
              STATUS: FUTURE PHASE
              <div style={{ marginTop: '4px' }}>Community Blueprint Engine</div>
            </div>
          </div>

          <div style={{ marginTop: '24px' }}>
            <button
              disabled
              className="btn btn-secondary"
              style={{ width: '100%', opacity: 0.5, cursor: 'not-allowed' }}
            >
              <LockIcon size={14} /> Locked
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
