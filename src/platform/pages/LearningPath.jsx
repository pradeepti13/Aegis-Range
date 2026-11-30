import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShieldIcon, 
  TerminalIcon, 
  TargetIcon, 
  TrophyIcon, 
  LockIcon, 
  CheckCircleIcon,
  PlayIcon,
  SparklesIcon,
  ArrowRightIcon
} from '../components/Icons';
import { useAuth } from '../context/AuthContext';
import { PixelDialogueBox } from '../components/PixelDialogueBox';
import { AegisCompanionSprite } from '../components/AegisCompanionSprite';

export const LearningPath = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedNode, setSelectedNode] = useState('01');

  const isCompleted = (id) => user.completedChallenges.includes(id);

  const missionsInfo = {
    '01': {
      id: 'sql-001',
      code: 'SQL-001',
      title: 'BREAK THE GATE',
      category: 'SQL Injection',
      difficulty: 'Beginner',
      xp: '+100 XP',
      summary: 'Inspect the authentication query logic. Inject boolean bypass conditions to manipulate raw SQL concatenation and retrieve the root access flag.',
      status: isCompleted('SQL-001') ? 'SOLVED' : 'AVAILABLE',
      target: 'http://localhost/auth/v1/login'
    },
    '02': {
      id: 'xss-001',
      code: 'XSS-001',
      title: 'ECHO CHAMBER',
      category: 'Cross-Site Scripting (XSS)',
      difficulty: 'Beginner',
      xp: '+100 XP',
      summary: 'Analyze unencoded input reflection in client JavaScript. Construct an SVG / image payload to execute script execution inside the browser DOM.',
      status: isCompleted('XSS-001') ? 'SOLVED' : 'AVAILABLE',
      target: 'http://localhost/feed/v1/echo'
    },
    '03': {
      id: 'recon-001',
      code: 'RECON-001',
      title: 'GHOST IN THE NETWORK',
      category: 'Network Reconnaissance',
      difficulty: 'Beginner',
      xp: '+100 XP',
      summary: 'Probe simulated target training.aegis across common service ports. Enumerate web services and analyze exposed surface areas for intelligence.',
      status: isCompleted('RECON-001') ? 'SOLVED' : 'AVAILABLE',
      target: 'training.aegis'
    },
    '04': {
      id: null,
      code: 'AUTH-002',
      title: 'AUTH ATTACKS',
      category: 'Token & Session Security',
      difficulty: 'Intermediate',
      xp: '+150 XP',
      summary: 'Analyze JWT signature vulnerabilities and cookie manipulation in distributed session architectures.',
      status: 'LOCKED // PHASE 4'
    },
    '05': {
      id: null,
      code: 'IDOR-001',
      title: 'IDOR',
      category: 'Access Control',
      difficulty: 'Intermediate',
      xp: '+150 XP',
      summary: 'Manipulate object parameters to access unauthorized learner profiles and private database records.',
      status: 'LOCKED // PHASE 4'
    },
    '06': {
      id: null,
      code: 'RCE-001',
      title: 'COMMAND INJECTION',
      category: 'System Exploitation',
      difficulty: 'Advanced',
      xp: '+200 XP',
      summary: 'Chain command separators in unsanitized diagnostic tools to execute arbitrary shell commands.',
      status: 'LOCKED // PHASE 4'
    }
  };

  const currentMission = missionsInfo[selectedNode];

  return (
    <div style={{ maxWidth: '1140px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* =========================================================================
          HEADER BAR: ! LEARNING PATH // WEB SECURITY
          ========================================================================= */}
      <div className="pixel-box pixel-box-cyan" style={{
        padding: '16px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(6, 11, 24, 0.98)'
      }}>
        <div>
          <div style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: '0.92rem',
            color: 'var(--cyan-primary)',
            letterSpacing: '0.08em'
          }}>
            ! LEARNING PATH <span style={{ color: '#ffffff' }}>// WEB SECURITY</span>
          </div>
          <div style={{
            fontFamily: 'var(--font-pixel-sm)',
            fontSize: '0.72rem',
            color: 'var(--text-secondary)',
            marginTop: '4px'
          }}>
            CAMPAIGN TARGET: 3 ACTIVE HUBS • 3 FUTURE CLUSTERS
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div style={{
            padding: '6px 14px',
            background: 'rgba(0, 240, 255, 0.1)',
            border: '1px solid var(--cyan-primary)',
            fontFamily: 'var(--font-pixel-sm)',
            fontSize: '0.72rem',
            color: 'var(--cyan-primary)'
          }}>
            SOLVED: {user.completedChallenges.length} / 3
          </div>
          <button 
            onClick={() => navigate('/dashboard')}
            className="btn-pixel-secondary"
            style={{ fontSize: '0.72rem', padding: '6px 12px' }}
          >
            &lt; HUB TERMINAL
          </button>
        </div>
      </div>

      {/* =========================================================================
          BRANCHING PIXEL NODE MAP CANVAS (Reference: panel 4)
          ========================================================================= */}
      <div className="pixel-box" style={{
        padding: '36px 24px',
        background: 'radial-gradient(circle at 80% 20%, #0d1b3e 0%, #050813 80%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Pixel Moon Graphic (Upper Right) */}
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '50px',
          width: '70px',
          height: '70px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, #e0f2fe 30%, #38bdf8 80%, transparent 100%)',
          boxShadow: '0 0 35px rgba(0, 240, 255, 0.35)',
          opacity: 0.85,
          pointerEvents: 'none'
        }}>
          {/* Moon craters */}
          <div style={{ position: 'absolute', top: '15px', left: '20px', width: '10px', height: '8px', background: '#93c5fd', opacity: 0.6 }} />
          <div style={{ position: 'absolute', top: '35px', left: '38px', width: '14px', height: '10px', background: '#93c5fd', opacity: 0.5 }} />
          <div style={{ position: 'absolute', top: '42px', left: '16px', width: '8px', height: '8px', background: '#93c5fd', opacity: 0.4 }} />
        </div>

        {/* Stars scattered */}
        <div style={{ position: 'absolute', top: '30px', left: '80px', width: '3px', height: '3px', background: '#ffffff', opacity: 0.8 }} />
        <div style={{ position: 'absolute', top: '80px', left: '260px', width: '3px', height: '3px', background: '#00f0ff', opacity: 0.9 }} />
        <div style={{ position: 'absolute', top: '160px', left: '520px', width: '2px', height: '2px', background: '#a855f7', opacity: 0.7 }} />
        <div style={{ position: 'absolute', top: '40px', left: '680px', width: '3px', height: '3px', background: '#ffffff', opacity: 0.8 }} />

        {/* =========================================================================
            ROW 1: PLAYABLE HUBS 01, 02, 03 CONNECTED BY DASHED CYAN LINES
            ========================================================================= */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
          padding: '10px 40px'
        }}>
          {/* Dashed Connecting Line behind nodes */}
          <div style={{
            position: 'absolute',
            top: '32px',
            left: '120px',
            right: '120px',
            height: '2px',
            borderTop: '2px dashed var(--cyan-primary)',
            zIndex: 1,
            opacity: 0.8
          }} />

          {/* NODE 01 */}
          <div 
            onClick={() => setSelectedNode('01')}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              cursor: 'pointer',
              zIndex: 2
            }}
          >
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: isCompleted('SQL-001') ? '#064e3b' : '#042f4b',
              border: selectedNode === '01' ? '3px solid #ffffff' : isCompleted('SQL-001') ? '3px solid var(--emerald-accent)' : '3px solid var(--cyan-primary)',
              boxShadow: selectedNode === '01' ? '0 0 24px #00f0ff, inset 0 0 10px #00f0ff' : '0 0 14px rgba(0, 240, 255, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-pixel)',
              fontSize: '1rem',
              color: '#ffffff',
              transition: 'transform 0.15s ease',
              transform: selectedNode === '01' ? 'scale(1.12)' : 'scale(1)'
            }}>
              01
            </div>
            <div style={{
              marginTop: '10px',
              fontFamily: 'var(--font-pixel-sm)',
              fontSize: '0.74rem',
              color: selectedNode === '01' ? 'var(--cyan-primary)' : '#ffffff',
              fontWeight: 700,
              textAlign: 'center'
            }}>
              BREAK THE GATE
            </div>
            <div style={{
              fontFamily: 'var(--font-pixel-sm)',
              fontSize: '0.62rem',
              color: isCompleted('SQL-001') ? 'var(--emerald-accent)' : 'var(--cyan-primary)',
              marginTop: '2px'
            }}>
              {isCompleted('SQL-001') ? '✓ SOLVED' : '• ACTIVE'}
            </div>
          </div>

          {/* NODE 02 */}
          <div 
            onClick={() => setSelectedNode('02')}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              cursor: 'pointer',
              zIndex: 2
            }}
          >
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: isCompleted('XSS-001') ? '#064e3b' : '#1e1b4b',
              border: selectedNode === '02' ? '3px solid #ffffff' : isCompleted('XSS-001') ? '3px solid var(--emerald-accent)' : '3px solid #38bdf8',
              boxShadow: selectedNode === '02' ? '0 0 24px #00f0ff, inset 0 0 10px #00f0ff' : '0 0 14px rgba(56, 189, 248, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-pixel)',
              fontSize: '1rem',
              color: '#ffffff',
              transition: 'transform 0.15s ease',
              transform: selectedNode === '02' ? 'scale(1.12)' : 'scale(1)'
            }}>
              02
            </div>
            <div style={{
              marginTop: '10px',
              fontFamily: 'var(--font-pixel-sm)',
              fontSize: '0.74rem',
              color: selectedNode === '02' ? 'var(--cyan-primary)' : '#ffffff',
              fontWeight: 700,
              textAlign: 'center'
            }}>
              ECHO CHAMBER
            </div>
            <div style={{
              fontFamily: 'var(--font-pixel-sm)',
              fontSize: '0.62rem',
              color: isCompleted('XSS-001') ? 'var(--emerald-accent)' : '#38bdf8',
              marginTop: '2px'
            }}>
              {isCompleted('XSS-001') ? '✓ SOLVED' : '• ACTIVE'}
            </div>
          </div>

          {/* NODE 03 */}
          <div 
            onClick={() => setSelectedNode('03')}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              cursor: 'pointer',
              zIndex: 2
            }}
          >
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: isCompleted('RECON-001') ? '#064e3b' : '#2e1065',
              border: selectedNode === '03' ? '3px solid #ffffff' : isCompleted('RECON-001') ? '3px solid var(--emerald-accent)' : '3px solid var(--purple-cosmic)',
              boxShadow: selectedNode === '03' ? '0 0 24px #a855f7, inset 0 0 10px #a855f7' : '0 0 14px rgba(168, 85, 247, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-pixel)',
              fontSize: '1rem',
              color: '#ffffff',
              transition: 'transform 0.15s ease',
              transform: selectedNode === '03' ? 'scale(1.12)' : 'scale(1)'
            }}>
              03
            </div>
            <div style={{
              marginTop: '10px',
              fontFamily: 'var(--font-pixel-sm)',
              fontSize: '0.74rem',
              color: selectedNode === '03' ? 'var(--purple-cosmic)' : '#ffffff',
              fontWeight: 700,
              textAlign: 'center'
            }}>
              GHOST IN THE NETWORK
            </div>
            <div style={{
              fontFamily: 'var(--font-pixel-sm)',
              fontSize: '0.62rem',
              color: isCompleted('RECON-001') ? 'var(--emerald-accent)' : 'var(--purple-cosmic)',
              marginTop: '2px'
            }}>
              {isCompleted('RECON-001') ? '✓ SOLVED' : '• ACTIVE'}
            </div>
          </div>
        </div>

        {/* =========================================================================
            ROW 2: VERTICAL CONNECTING CABLES DOWN TO LOCKED NODES 04, 05, 06
            ========================================================================= */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
          marginTop: '36px',
          padding: '0 40px'
        }}>
          {/* Vertical Drop Line 01 -> 04 */}
          <div style={{
            position: 'absolute',
            top: '-36px',
            left: 'calc(16.6% + 38px)',
            width: '2px',
            height: '36px',
            borderLeft: '2px dashed rgba(0, 240, 255, 0.35)'
          }} />
          {/* Vertical Drop Line 02 -> 05 */}
          <div style={{
            position: 'absolute',
            top: '-36px',
            left: '50%',
            width: '2px',
            height: '36px',
            borderLeft: '2px dashed rgba(0, 240, 255, 0.35)'
          }} />
          {/* Vertical Drop Line 03 -> 06 */}
          <div style={{
            position: 'absolute',
            top: '-36px',
            right: 'calc(16.6% + 38px)',
            width: '2px',
            height: '36px',
            borderLeft: '2px dashed rgba(0, 240, 255, 0.35)'
          }} />

          {/* NODE 04 (LOCKED) */}
          <div 
            onClick={() => setSelectedNode('04')}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              cursor: 'pointer',
              opacity: selectedNode === '04' ? 1 : 0.65
            }}
          >
            <div style={{
              width: '54px',
              height: '54px',
              borderRadius: '8px',
              background: '#040711',
              border: selectedNode === '04' ? '2px solid #ffffff' : '2px solid rgba(255, 255, 255, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2px'
            }}>
              <LockIcon size={14} color="var(--text-muted)" />
              <span style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.62rem', color: 'var(--text-muted)' }}>04</span>
            </div>
            <div style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
              AUTH ATTACKS
            </div>
          </div>

          {/* NODE 05 (LOCKED) */}
          <div 
            onClick={() => setSelectedNode('05')}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              cursor: 'pointer',
              opacity: selectedNode === '05' ? 1 : 0.65
            }}
          >
            <div style={{
              width: '54px',
              height: '54px',
              borderRadius: '8px',
              background: '#040711',
              border: selectedNode === '05' ? '2px solid #ffffff' : '2px solid rgba(255, 255, 255, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2px'
            }}>
              <LockIcon size={14} color="var(--text-muted)" />
              <span style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.62rem', color: 'var(--text-muted)' }}>05</span>
            </div>
            <div style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
              IDOR
            </div>
          </div>

          {/* NODE 06 (LOCKED) */}
          <div 
            onClick={() => setSelectedNode('06')}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              cursor: 'pointer',
              opacity: selectedNode === '06' ? 1 : 0.65
            }}
          >
            <div style={{
              width: '54px',
              height: '54px',
              borderRadius: '8px',
              background: '#040711',
              border: selectedNode === '06' ? '2px solid #ffffff' : '2px solid rgba(255, 255, 255, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2px'
            }}>
              <LockIcon size={14} color="var(--text-muted)" />
              <span style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.62rem', color: 'var(--text-muted)' }}>06</span>
            </div>
            <div style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
              COMMAND INJECTION
            </div>
          </div>
        </div>

      </div>

      {/* SELECTED NODE DOSSIER */}
      {selectedNode && missionsInfo[selectedNode] && (
        <div className="pixel-box pixel-box-cyan" style={{ padding: '24px', marginTop: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', borderBottom: '2px solid rgba(0,240,255,0.2)', paddingBottom: '12px' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.6rem', color: 'var(--cyan-primary)', letterSpacing: '0.08em', marginBottom: '6px' }}>
                // CASE FILE — NODE {selectedNode}
              </div>
              <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '0.7rem', color: 'var(--text-primary)' }}>
                {missionsInfo[selectedNode].title}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
              <span style={{
                fontFamily: 'var(--font-pixel-sm)', fontSize: '0.58rem',
                color: missionsInfo[selectedNode].status.startsWith('LOCKED') ? 'var(--text-muted)' : missionsInfo[selectedNode].status === 'SOLVED' ? '#00ff88' : 'var(--cyan-primary)',
                border: `1px solid ${missionsInfo[selectedNode].status.startsWith('LOCKED') ? 'rgba(255,255,255,0.1)' : missionsInfo[selectedNode].status === 'SOLVED' ? '#00ff88' : 'var(--cyan-primary)'}`,
                padding: '3px 8px'
              }}>
                {missionsInfo[selectedNode].status}
              </span>
              <span style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.58rem', color: 'var(--purple-cosmic)' }}>
                {missionsInfo[selectedNode].xp}
              </span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.55rem', color: 'var(--text-muted)', marginBottom: '4px' }}>CATEGORY</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--cyan-primary)' }}>{missionsInfo[selectedNode].category}</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.55rem', color: 'var(--text-muted)', marginBottom: '4px' }}>DIFFICULTY</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{missionsInfo[selectedNode].difficulty}</div>
            </div>
          </div>

          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '20px' }}>
            {missionsInfo[selectedNode].summary}
          </p>

          {missionsInfo[selectedNode].id ? (
            <button
              type="button"
              className="btn-pixel-primary"
              onClick={() => navigate(`/missions/${missionsInfo[selectedNode].id}`)}
              style={{ width: '100%' }}
            >
              {missionsInfo[selectedNode].status === 'SOLVED' ? '> REPLAY MISSION' : '> LAUNCH MISSION'}
            </button>
          ) : (
            <div style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.6rem', color: 'var(--text-muted)', textAlign: 'center', padding: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
              [ LOCKED — AVAILABLE IN PHASE 4 ]
            </div>
          )}
        </div>
      )}

      {/* Undertale Dialogue Box */}
      <PixelDialogueBox
        speaker="AEGIS"
        dialogueText="Every system has a story. Let's find out what this one is hiding."
        continueLabel="NEXT BRIEFING"
        onContinue={() => navigate('/missions/sql-001')}
      />

    </div>
  );
};
