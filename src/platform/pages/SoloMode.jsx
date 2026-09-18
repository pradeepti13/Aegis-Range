import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShieldIcon, 
  TerminalIcon, 
  TargetIcon, 
  TrophyIcon, 
  ArrowRightIcon, 
  CheckCircleIcon,
  PlayIcon,
  SparklesIcon
} from '../components/Icons';
import { useAuth } from '../context/AuthContext';

export const SoloMode = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const isCompleted = (id) => user.completedChallenges.includes(id);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', maxWidth: '1040px', margin: '0 auto' }}>
      
      {/* Navigation Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', fontFamily: 'var(--font-mono)' }}>
        <Link to="/dashboard" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
          DASHBOARD
        </Link>
        <span style={{ color: 'var(--text-muted)' }}>/</span>
        <Link to="/range" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
          CYBER RANGE
        </Link>
        <span style={{ color: 'var(--text-muted)' }}>/</span>
        <span style={{ color: 'var(--cyan-primary)' }}>SOLO TRAINING SECTOR</span>
      </div>

      {/* Header Banner */}
      <div className="crt-frame" style={{
        padding: '24px 28px',
        background: 'linear-gradient(180deg, rgba(14, 22, 38, 0.95) 0%, rgba(8, 13, 24, 0.98) 100%)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <h1 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-mono)' }}>
              SOLO TRAINING SECTOR
            </h1>
            <span className="badge badge-emerald">3 Playable Missions</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '4px' }}>
            Single-operator tactical arena. Master web exploits and network service reconnaissance.
          </p>
        </div>

        <Link to="/dashboard" className="btn btn-secondary">
          ← Back to Dashboard
        </Link>
      </div>

      {/* Playable Missions Grid */}
      <div className="grid grid-cols-3" style={{ gap: '20px' }}>
        
        {/* Mission 01: Break the Gate */}
        <div className="crt-frame" style={{
          padding: '24px',
          border: isCompleted('SQL-001') ? '1px solid var(--emerald-accent)' : '1px solid var(--cyan-primary)',
          boxShadow: 'var(--cyan-glow)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span className="badge badge-cyan">MISSION 01</span>
              {isCompleted('SQL-001') ? (
                <span className="badge badge-emerald"><CheckCircleIcon size={12} /> SOLVED</span>
              ) : (
                <span className="badge badge-emerald">AVAILABLE</span>
              )}
            </div>

            <h2 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
              Break the Gate
            </h2>
            <div style={{ fontSize: '0.78rem', color: 'var(--purple-cosmic)', fontFamily: 'var(--font-mono)', marginBottom: '10px' }}>
              SQL Injection — Login Bypass
            </div>

            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '16px' }}>
              Craft an SQL injection boolean payload to manipulate backend authentication and retrieve administrative flags.
            </p>

            <div style={{
              background: 'rgba(0, 240, 255, 0.05)',
              border: '1px solid rgba(0, 240, 255, 0.2)',
              borderRadius: '4px',
              padding: '10px',
              fontSize: '0.75rem',
              fontFamily: 'var(--font-mono)',
              display: 'flex',
              justifyContent: 'space-between',
              color: 'var(--cyan-primary)'
            }}>
              <span>REWARD:</span>
              <span style={{ fontWeight: 700 }}>+100 XP</span>
            </div>
          </div>

          <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button
              onClick={() => navigate('/missions/sql-001')}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              <PlayIcon size={14} />
              {isCompleted('SQL-001') ? 'Replay Mission ↺' : 'Launch Mission →'}
            </button>
            <button
              onClick={() => navigate('/challenge')}
              className="btn btn-secondary"
              style={{ width: '100%', fontSize: '0.75rem' }}
            >
              Direct /challenge Route ↵
            </button>
          </div>
        </div>

        {/* Mission 02: Echo Chamber */}
        <div className="crt-frame" style={{
          padding: '24px',
          border: isCompleted('XSS-001') ? '1px solid var(--emerald-accent)' : '1px solid var(--border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span className="badge badge-purple">MISSION 02</span>
              {isCompleted('XSS-001') ? (
                <span className="badge badge-emerald"><CheckCircleIcon size={12} /> SOLVED</span>
              ) : (
                <span className="badge badge-emerald">AVAILABLE</span>
              )}
            </div>

            <h2 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
              Echo Chamber
            </h2>
            <div style={{ fontSize: '0.78rem', color: 'var(--purple-cosmic)', fontFamily: 'var(--font-mono)', marginBottom: '10px' }}>
              Cross-Site Scripting (XSS)
            </div>

            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '16px' }}>
              Submit simulated unescaped HTML into an active feed to observe browser DOM script execution and session leakage.
            </p>

            <div style={{
              background: 'rgba(168, 85, 247, 0.05)',
              border: '1px solid rgba(168, 85, 247, 0.2)',
              borderRadius: '4px',
              padding: '10px',
              fontSize: '0.75rem',
              fontFamily: 'var(--font-mono)',
              display: 'flex',
              justifyContent: 'space-between',
              color: 'var(--purple-cosmic)'
            }}>
              <span>REWARD:</span>
              <span style={{ fontWeight: 700 }}>+100 XP</span>
            </div>
          </div>

          <div style={{ marginTop: '20px' }}>
            <button
              onClick={() => navigate('/missions/xss-001')}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              <PlayIcon size={14} />
              {isCompleted('XSS-001') ? 'Replay Mission ↺' : 'Launch Mission →'}
            </button>
          </div>
        </div>

        {/* Mission 03: Ghost in the Network */}
        <div className="crt-frame" style={{
          padding: '24px',
          border: isCompleted('RECON-001') ? '1px solid var(--emerald-accent)' : '1px solid var(--border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span className="badge badge-purple">MISSION 03</span>
              {isCompleted('RECON-001') ? (
                <span className="badge badge-emerald"><CheckCircleIcon size={12} /> SOLVED</span>
              ) : (
                <span className="badge badge-emerald">AVAILABLE</span>
              )}
            </div>

            <h2 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
              Ghost in the Network
            </h2>
            <div style={{ fontSize: '0.78rem', color: 'var(--cyan-primary)', fontFamily: 'var(--font-mono)', marginBottom: '10px' }}>
              Reconnaissance & Enumeration
            </div>

            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '16px' }}>
              Scan host training.aegis to enumerate open network ports and analyze the public web attack surface.
            </p>

            <div style={{
              background: 'rgba(0, 240, 255, 0.05)',
              border: '1px solid rgba(0, 240, 255, 0.2)',
              borderRadius: '4px',
              padding: '10px',
              fontSize: '0.75rem',
              fontFamily: 'var(--font-mono)',
              display: 'flex',
              justifyContent: 'space-between',
              color: 'var(--cyan-primary)'
            }}>
              <span>REWARD:</span>
              <span style={{ fontWeight: 700 }}>+100 XP</span>
            </div>
          </div>

          <div style={{ marginTop: '20px' }}>
            <button
              onClick={() => navigate('/missions/recon-001')}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              <PlayIcon size={14} />
              {isCompleted('RECON-001') ? 'Replay Mission ↺' : 'Launch Mission →'}
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
