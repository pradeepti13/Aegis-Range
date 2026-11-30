import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  TargetIcon, 
  LayersIcon, 
  LockIcon, 
  PlayIcon, 
  TerminalIcon,
  CheckCircleIcon
} from '../components/Icons';
import { useAuth } from '../context/AuthContext';

export const CyberRange = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: '1040px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '28px' }}>
      
      {/* Header */}
      <div style={{
        padding: '20px 24px',
        borderBottom: '2px solid rgba(0,240,255,0.15)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div>
          <div style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.6rem', color: 'var(--text-muted)', letterSpacing: '0.08em', marginBottom: '6px' }}>
            // RANGE ENVIRONMENTS
          </div>
          <h1 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
            CYBER RANGE SECTOR
          </h1>
        </div>

        <button
          type="button"
          onClick={() => navigate('/learning')}
          className="btn btn-primary"
        >
          Learning Path →
        </button>
      </div>

      {/* Range Modes Grid */}
      <div className="grid grid-cols-3" style={{ gap: '18px' }}>
        
        {/* MODE 01: SOLO RANGE (AVAILABLE) */}
        <div className="crt-frame" style={{
          padding: '22px',
          border: '1px solid rgba(0,240,255,0.35)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span className="badge badge-emerald">AVAILABLE</span>
              <TargetIcon size={20} color="var(--cyan-primary)" />
            </div>

            <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
              Solo Training Range
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '14px' }}>
              Single-player sandbox with guided tutorials and real-time execution feedback.
            </p>

            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <div>• Break the Gate (SQLi)</div>
              <div>• Echo Chamber (XSS)</div>
              <div>• Ghost in the Network (Recon)</div>
            </div>
          </div>

          <div style={{ marginTop: '20px' }}>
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

        {/* MODE 02: TEAM RANGE (LOCKED) */}
        <div className="crt-frame" style={{
          padding: '22px',
          opacity: 0.65,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span className="badge badge-muted"><LockIcon size={10} /> PHASE 8</span>
              <LayersIcon size={20} color="var(--text-muted)" />
            </div>

            <h3 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Team Operations Range
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
              Multiplayer Red vs Blue collaborative range with White Team oversight.
            </p>
          </div>

          <div style={{ marginTop: '20px' }}>
            <button
              type="button"
              onClick={() => navigate('/team-ops')}
              className="btn btn-secondary"
              style={{ width: '100%' }}
            >
              View Briefing
            </button>
          </div>
        </div>

        {/* MODE 03: CUSTOM SCENARIOS (FUTURE) */}
        <div className="crt-frame" style={{
          padding: '22px',
          opacity: 0.55,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span className="badge badge-muted"><LockIcon size={10} /> FUTURE</span>
              <TerminalIcon size={20} color="var(--text-muted)" />
            </div>

            <h3 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Custom Scenarios & CTF
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
              User-authored vulnerable apps, custom flags, CTFd imports, and community challenges.
            </p>
          </div>

          <div style={{ marginTop: '20px' }}>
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

