import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShieldIcon, 
  TerminalIcon, 
  TargetIcon, 
  TrophyIcon, 
  UserIcon, 
  LockIcon, 
  ArrowRightIcon, 
  PlayIcon,
  ActivityIcon,
  CheckCircleIcon,
  LayersIcon,
  SparklesIcon,
  CompassIcon,
  MapIcon,
  LogOutIcon
} from '../components/Icons';
import { useAuth } from '../context/AuthContext';
import { OperatorAvatarSprite } from '../components/OperatorAvatarSprite';
import { AegisCompanionSprite } from '../components/AegisCompanionSprite';

export const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [selectedNav, setSelectedNav] = useState('dashboard');

  const isChallengeSolved = user.completedChallenges.includes('SQL-001');
  const isXssSolved = user.completedChallenges.includes('XSS-001');
  const isReconSolved = user.completedChallenges.includes('RECON-001');
  const completedCount = user.completedChallenges.length;

  // Render 5 discrete square pixel blocks for each skill (Reference: panel 2 SKILLS box)
  const renderSkillRow = (name, value = 0, max = 5) => {
    return (
      <div className="pixel-skill-row" key={name}>
        <span style={{ color: 'var(--text-secondary)' }}>{name}</span>
        <div className="pixel-skill-blocks">
          {Array.from({ length: max }).map((_, idx) => (
            <div
              key={idx}
              className={`pixel-skill-block ${idx < value ? 'filled' : ''}`}
            />
          ))}
        </div>
      </div>
    );
  };

  // Determine current companion quote based on learner progress
  const getCompanionQuote = () => {
    if (completedCount === 3) {
      return "All sectors cleared, Operator. Superb precision.";
    }
    if (completedCount > 0) {
      return "Small steps, deeper systems. Keep the momentum.";
    }
    return "Ready when you are.";
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '28px' }}>
      
      {/* TOP HEADER BAR */}
      <div style={{
        padding: '10px 18px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(6, 11, 22, 0.98)',
        borderBottom: '2px solid rgba(0,240,255,0.18)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '28px',
            height: '28px',
            border: '1px solid var(--cyan-primary)',
            background: 'rgba(0, 240, 255, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <UserIcon size={16} color="var(--cyan-primary)" />
          </div>
          <span style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: '0.85rem',
            letterSpacing: '0.08em',
            color: 'var(--text-primary)'
          }}>
            AEGIS RANGE <span style={{ color: 'var(--cyan-primary)' }}>// OPERATOR TERMINAL</span>
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-pixel-sm)', fontSize: '0.74rem' }}>
            <span className="pulse-dot" />
            <span style={{ color: 'var(--emerald-accent)' }}>ONLINE</span>
          </div>
          <span style={{ color: 'var(--text-dim)', fontFamily: 'var(--font-pixel-sm)', fontSize: '0.72rem' }}>
            v0.3.0
          </span>
        </div>
      </div>

      {/* =========================================================================
          MAIN TERMINAL GRID: SIDEBAR MENU + STATUS / SKILLS / MISSIONS
          ========================================================================= */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '220px 1fr',
        gap: '20px',
        alignItems: 'start'
      }}>

        {/* LEFT COLUMN: PIXEL RPG NAVIGATION MENU */}
        <div className="pixel-box" style={{ padding: '12px 8px' }}>
          <div style={{
            padding: '8px 12px 12px',
            borderBottom: '1px solid var(--border-subtle)',
            fontFamily: 'var(--font-pixel-sm)',
            fontSize: '0.7rem',
            color: 'var(--cyan-primary)',
            letterSpacing: '0.08em'
          }}>
            // DIRECTORY //
          </div>

          <div className="pixel-menu-list" style={{ marginTop: '8px' }}>
            <button 
              className={`pixel-menu-btn ${selectedNav === 'dashboard' ? 'active' : ''}`}
              onClick={() => { setSelectedNav('dashboard'); navigate('/dashboard'); }}
            >
              DASHBOARD
            </button>
            <button 
              className={`pixel-menu-btn ${selectedNav === 'learning' ? 'active' : ''}`}
              onClick={() => { setSelectedNav('learning'); navigate('/learning'); }}
            >
              LEARNING PATH
            </button>
            <button 
              className={`pixel-menu-btn ${selectedNav === 'range' ? 'active' : ''}`}
              onClick={() => { setSelectedNav('range'); navigate('/range'); }}
            >
              CYBER RANGE
            </button>
            <button 
              className={`pixel-menu-btn ${selectedNav === 'team-ops' ? 'active' : ''}`}
              onClick={() => { setSelectedNav('team-ops'); navigate('/team-ops'); }}
            >
              TEAM OPS
            </button>
            <button 
              className="pixel-menu-btn"
              onClick={() => navigate('/onboarding')}
            >
              BRIEFING DOSSIER
            </button>
            <button 
              className="pixel-menu-btn"
              onClick={logout}
              style={{ color: 'var(--rose-danger)' }}
            >
              LOGOUT
            </button>
          </div>

          {/* Mini CRT Decal at bottom of menu */}
          <div style={{
            margin: '20px 8px 8px',
            padding: '10px',
            background: 'rgba(0,0,0,0.4)',
            border: '1px solid rgba(0, 240, 255, 0.15)',
            fontSize: '0.68rem',
            fontFamily: 'var(--font-mono)',
            color: 'var(--text-muted)',
            lineHeight: 1.4
          }}>
            SYS_ADDR: 0x7F000001<br />
            CRYPT_MODE: ACTIVE<br />
            STATUS: NOMINAL
          </div>
        </div>

        {/* RIGHT COLUMN: OPERATOR TERMINAL HUB */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* TOP SECTION: OPERATOR CARD + SKILLS */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.6fr 1fr',
            gap: '16px'
          }}>
            
            {/* 1. OPERATOR CARD */}
            <div className="pixel-box" style={{ padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{
                  width: '68px',
                  height: '68px',
                  border: '2px solid var(--cyan-primary)',
                  boxShadow: '0 0 8px rgba(0, 240, 255, 0.2)',
                  background: '#040814',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <OperatorAvatarSprite size={64} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                    OPERATOR: <span style={{ color: '#ffffff', fontWeight: 700 }}>{user.callsign}</span>
                  </div>
                  <div style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    RANK: <span style={{ color: 'var(--text-secondary)' }}>{user.rank}</span>
                  </div>
                  <div style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.7rem', color: 'var(--cyan-primary)' }}>
                    XP: <span style={{ color: '#ffffff' }}>{user.score} / 300</span>
                  </div>

                  {/* Pixel Progress Bar */}
                  <div style={{
                    width: '180px',
                    height: '8px',
                    background: '#040712',
                    border: '1px solid rgba(0,240,255,0.2)',
                    display: 'flex',
                    marginTop: '4px'
                  }}>
                    <div style={{
                      width: `${Math.min(100, Math.max(8, (user.score / 300) * 100))}%`,
                      background: 'var(--cyan-primary)',
                      boxShadow: '0 0 4px var(--cyan-primary)'
                    }} />
                  </div>

                  {/* Inline progress stats */}
                  <div style={{ display: 'flex', gap: '16px', marginTop: '4px' }}>
                    <span style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.58rem', color: 'var(--text-muted)' }}>
                      MISSIONS: <span style={{ color: 'var(--text-secondary)' }}>{completedCount}/3</span>
                    </span>
                    <span style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.58rem', color: 'var(--text-muted)' }}>
                      SECTOR: <span style={{ color: 'var(--purple-cosmic)' }}>Web Security</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Companion quote */}
              <div style={{
                marginTop: '12px',
                paddingTop: '8px',
                borderTop: '1px solid rgba(255,255,255,0.06)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
                color: 'var(--text-muted)',
                fontStyle: 'italic'
              }}>
                &quot;{getCompanionQuote()}&quot; <span style={{ color: 'var(--cyan-primary)', fontStyle: 'normal' }}>— AEGIS</span>
              </div>
            </div>

            {/* 2. SKILLS MATRIX BOX */}
            <div className="pixel-box" style={{ padding: '14px 16px' }}>
              <div style={{
                fontFamily: 'var(--font-pixel-sm)',
                fontSize: '0.68rem',
                color: 'var(--cyan-primary)',
                marginBottom: '10px',
                paddingBottom: '4px',
                borderBottom: '1px solid rgba(255,255,255,0.06)'
              }}>
                SKILLS
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {renderSkillRow('RECON', user.skills?.reconnaissance || 1, 5)}
                {renderSkillRow('ENUMERATION', user.skills?.enumeration || 2, 5)}
                {renderSkillRow('EXPLOITATION', user.skills?.exploitation || (isChallengeSolved ? 3 : 1), 5)}
                {renderSkillRow('DEFENSE', user.skills?.defense || 1, 5)}
                {renderSkillRow('EFFICIENCY', user.skills?.efficiency || (isChallengeSolved ? 3 : 1), 5)}
              </div>
            </div>

          </div>

          {/* MIDDLE SECTION: CURRENT MISSION */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 2fr',
            gap: '16px'
          }}>
            
            {/* CURRENT MISSION CARD */}
            <div className="case-file-polaroid pixel-box" style={{ justifyContent: 'space-between' }}>
              <div>
                <div style={{
                  fontFamily: 'var(--font-pixel-sm)',
                  fontSize: '0.66rem',
                  color: 'var(--text-muted)',
                  marginBottom: '10px',
                  display: 'flex',
                  justifyContent: 'space-between'
                }}>
                  <span>CURRENT MISSION</span>
                  <span style={{ color: isChallengeSolved ? 'var(--emerald-accent)' : 'var(--amber-warning)' }}>
                    {isChallengeSolved ? '[SOLVED]' : '[ACTIVE]'}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                  <div className="case-file-photo" style={{ width: '80px', height: '80px', flexShrink: 0 }}>
                    <svg width="64" height="64" viewBox="0 0 32 32" style={{ imageRendering: 'pixelated' }}>
                      <rect x="6" y="4" width="20" height="24" fill="#0b1329" stroke="#00f0ff" strokeWidth="1" />
                      <rect x="9" y="8" width="14" height="18" fill="#141f42" />
                      <rect x="20" y="16" width="2" height="3" fill="#fbbf24" />
                      <rect x="11" y="11" width="10" height="2" fill="#00f0ff" opacity="0.8" />
                    </svg>
                  </div>

                  <div>
                    <h3 style={{ fontFamily: 'var(--font-pixel)', fontSize: '0.78rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>
                      01. BREAK THE GATE
                    </h3>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      SQL Injection
                    </div>
                    <div style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.64rem', color: 'var(--cyan-primary)', marginTop: '4px' }}>
                      +100 XP
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '14px' }}>
                <button
                  onClick={() => navigate('/missions/sql-001')}
                  className="btn-pixel-primary"
                  style={{ width: '100%', fontSize: '0.72rem', padding: '8px 12px' }}
                >
                  {isChallengeSolved ? '> REPLAY MISSION' : '> BEGIN MISSION'}
                </button>
              </div>
            </div>

            {/* AEGIS COMPANION */}
            <div className="pixel-box" style={{
              padding: '14px',
              display: 'flex',
              gap: '14px',
              alignItems: 'center',
            }}>
              <div style={{
                width: '52px',
                height: '52px',
                border: '1px solid rgba(0,240,255,0.25)',
                background: 'rgba(0, 240, 255, 0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <AegisCompanionSprite size={44} />
              </div>

              <div>
                <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '0.68rem', color: 'var(--cyan-primary)', letterSpacing: '0.05em', marginBottom: '6px' }}>
                  [ AEGIS ]
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: '#c8e6ff', lineHeight: 1.5 }}>
                  {getCompanionQuote()}
                  <span className="undertale-continue-indicator">▼</span>
                </div>
              </div>
            </div>

          </div>

          {/* BOTTOM SECTION: THREE MISSION DOSSIERS */}
          <div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '14px'
            }}>
              <div style={{
                fontFamily: 'var(--font-pixel-sm)',
                fontSize: '0.68rem',
                color: 'var(--text-secondary)',
                letterSpacing: '0.06em'
              }}>
                MISSIONS
              </div>

              <button
                onClick={() => navigate('/learning')}
                className="btn-pixel-secondary"
                style={{ fontSize: '0.62rem', padding: '4px 10px' }}
              >
                &gt; CAMPAIGN MAP
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
              
              {/* DOSSIER 01 */}
              <div className="pixel-box" style={{ padding: '14px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.6rem', color: 'var(--cyan-primary)' }}>01</span>
                    <span style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.58rem', color: isChallengeSolved ? 'var(--emerald-accent)' : 'var(--text-muted)' }}>
                      {isChallengeSolved ? 'SOLVED' : 'AVAILABLE'}
                    </span>
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-pixel)', fontSize: '0.72rem', color: 'var(--text-primary)', marginBottom: '6px' }}>
                    BREAK THE GATE
                  </h4>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                    SQL injection auth bypass.
                  </p>
                </div>
                <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                  <span style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.6rem', color: 'var(--text-muted)' }}>+100 XP</span>
                  <button onClick={() => navigate('/missions/sql-001')} className="btn-pixel-primary" style={{ fontSize: '0.62rem', padding: '4px 10px' }}>
                    {isChallengeSolved ? '> REPLAY' : '> OPEN'}
                  </button>
                </div>
              </div>

              {/* DOSSIER 02 */}
              <div className="pixel-box" style={{ padding: '14px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.6rem', color: 'var(--purple-cosmic)' }}>02</span>
                    <span style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.58rem', color: isXssSolved ? 'var(--emerald-accent)' : 'var(--text-muted)' }}>
                      {isXssSolved ? 'SOLVED' : 'AVAILABLE'}
                    </span>
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-pixel)', fontSize: '0.72rem', color: 'var(--text-primary)', marginBottom: '6px' }}>
                    ECHO CHAMBER
                  </h4>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                    DOM-reflected XSS exploit.
                  </p>
                </div>
                <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                  <span style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.6rem', color: 'var(--text-muted)' }}>+100 XP</span>
                  <button onClick={() => navigate('/missions/xss-001')} className="btn-pixel-primary" style={{ fontSize: '0.62rem', padding: '4px 10px' }}>
                    {isXssSolved ? '> REPLAY' : '> OPEN'}
                  </button>
                </div>
              </div>

              {/* DOSSIER 03 */}
              <div className="pixel-box" style={{ padding: '14px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.6rem', color: 'var(--emerald-accent)' }}>03</span>
                    <span style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.58rem', color: isReconSolved ? 'var(--emerald-accent)' : 'var(--text-muted)' }}>
                      {isReconSolved ? 'SOLVED' : 'AVAILABLE'}
                    </span>
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-pixel)', fontSize: '0.72rem', color: 'var(--text-primary)', marginBottom: '6px' }}>
                    GHOST IN THE NETWORK
                  </h4>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                    Network recon and enumeration.
                  </p>
                </div>
                <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                  <span style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.6rem', color: 'var(--text-muted)' }}>+100 XP</span>
                  <button onClick={() => navigate('/missions/recon-001')} className="btn-pixel-primary" style={{ fontSize: '0.62rem', padding: '4px 10px' }}>
                    {isReconSolved ? '> REPLAY' : '> OPEN'}
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
