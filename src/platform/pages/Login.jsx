import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { WandererSkyline } from '../components/WandererSkyline';

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [callsign, setCallsign] = useState('ApexOperator');
  const [password, setPassword] = useState('demo-pass-2026');
  const [role, setRole] = useState('Red Cadet');
  const [activeMenu, setActiveMenu] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [bootText, setBootText] = useState('');
  const [bootDone, setBootDone] = useState(false);

  const bootLines = [
    'AEGIS RANGE OS v0.3.0',
    'Initializing secure enclave...',
    'Loading operator credentials...',
    'CRT display: OK',
    'Ready.',
  ];

  useEffect(() => {
    let line = 0;
    let char = 0;
    let output = '';
    const tick = setInterval(() => {
      if (line >= bootLines.length) {
        clearInterval(tick);
        setBootDone(true);
        return;
      }
      if (char < bootLines[line].length) {
        output += bootLines[line][char];
        char++;
      } else {
        output += '\n';
        line++;
        char = 0;
      }
      setBootText(output);
    }, 28);
    return () => clearInterval(tick);
  }, []);

  const menuItems = [
    { label: 'CONTINUE', sublabel: 'Resume existing session' },
    { label: 'NEW GAME', sublabel: 'Register new operator' },
    { label: 'QUICK DEMO', sublabel: 'Auto-login for reviewers' },
    { label: 'ABOUT', sublabel: 'v0.3.0 — Aegis Range Alpha' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!callsign.trim()) return;
    login(callsign.trim(), `${callsign.toLowerCase().replace(/\s+/g, '')}@aegis.range`);
    navigate('/dashboard');
  };

  const handleQuickDemo = () => {
    login('ApexOperator', 'operator@aegis.range');
    navigate('/dashboard');
  };

  const handleMenuSelect = (idx) => {
    setActiveMenu(idx);
    if (idx === 2) {
      handleQuickDemo();
    } else if (idx === 0 || idx === 1) {
      setShowForm(true);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-deep)',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* CRT scanline overlay */}
      <div style={{
        position: 'fixed',
        inset: 0,
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,240,255,0.012) 2px, rgba(0,240,255,0.012) 4px)',
        pointerEvents: 'none',
        zIndex: 1,
      }} />

      {/* WandererSkyline background */}
      <div style={{ width: '100%', flexShrink: 0, position: 'relative', zIndex: 2 }}>
        <WandererSkyline />
      </div>

      {/* Main content */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: '32px',
        paddingBottom: '40px',
        position: 'relative',
        zIndex: 2,
        gap: '28px',
      }}>

        {/* Game Title */}
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: 'clamp(1.2rem, 4vw, 2rem)',
            color: 'var(--cyan-primary)',
            letterSpacing: '0.12em',
            animation: 'titleGlow 2.5s ease-in-out infinite',
            lineHeight: 1.3,
          }}>
            AEGIS RANGE
          </div>
          <div style={{
            fontFamily: 'var(--font-pixel-sm)',
            fontSize: '0.6rem',
            color: 'var(--text-secondary)',
            letterSpacing: '0.18em',
            marginTop: '8px',
          }}>
            TRAIN. BREAK. DEFEND. EVOLVE.
          </div>
          <div style={{
            fontFamily: 'var(--font-term)',
            fontSize: '0.95rem',
            color: 'var(--text-muted)',
            marginTop: '6px',
            letterSpacing: '0.08em',
          }}>
            v0.3.0 — A CYBERSECURITY LEARNING ECOSYSTEM
          </div>
        </div>

        {/* Boot terminal */}
        {!bootDone && (
          <div style={{
            width: '100%',
            maxWidth: '460px',
            background: 'rgba(5, 8, 17, 0.95)',
            border: '2px solid rgba(0,240,255,0.3)',
            padding: '16px 20px',
            fontFamily: 'var(--font-term)',
            fontSize: '1rem',
            color: 'var(--cyan-primary)',
            whiteSpace: 'pre-wrap',
            lineHeight: 1.7,
            minHeight: '120px',
          }}>
            {'Aegis@range:~$ boot\n'}{bootText}
            <span style={{ animation: 'pixelBlink 0.8s steps(1) infinite', display: 'inline-block' }}>█</span>
          </div>
        )}

        {/* RPG Menu */}
        {bootDone && !showForm && (
          <div style={{ width: '100%', maxWidth: '460px', display: 'flex', flexDirection: 'column', gap: '0px' }}>
            <div style={{
              border: '4px solid var(--cyan-primary)',
              boxShadow: 'inset 0 0 0 2px rgba(0,240,255,0.15), 0 0 24px rgba(0,240,255,0.2)',
              background: 'rgba(5, 8, 17, 0.97)',
              padding: '8px 0',
            }}>
              {menuItems.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleMenuSelect(idx)}
                  onMouseEnter={() => setActiveMenu(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '12px 24px',
                    width: '100%',
                    background: activeMenu === idx ? 'rgba(0,240,255,0.06)' : 'transparent',
                    border: 'none',
                    borderLeft: activeMenu === idx ? '3px solid var(--cyan-primary)' : '3px solid transparent',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <span style={{
                    fontFamily: 'var(--font-pixel-sm)',
                    fontSize: '0.7rem',
                    color: 'var(--cyan-primary)',
                    width: '14px',
                    display: 'inline-block',
                    animation: activeMenu === idx ? 'pixelBlink 0.8s steps(1) infinite' : 'none',
                    opacity: activeMenu === idx ? 1 : 0,
                  }}>
                    ▶
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-pixel-sm)',
                    fontSize: '0.72rem',
                    color: activeMenu === idx ? 'var(--cyan-primary)' : 'var(--text-secondary)',
                    flex: 1,
                    marginLeft: '8px',
                    letterSpacing: '0.05em',
                  }}>
                    {item.label}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-term)',
                    fontSize: '0.85rem',
                    color: 'var(--text-muted)',
                    opacity: activeMenu === idx ? 1 : 0.4,
                  }}>
                    {item.sublabel}
                  </span>
                </button>
              ))}
            </div>
            <div style={{
              fontFamily: 'var(--font-term)',
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              textAlign: 'center',
              marginTop: '12px',
              letterSpacing: '0.06em',
            }}>
              [ CLICK OR HOVER TO SELECT ]
            </div>
          </div>
        )}

        {/* Auth Form */}
        {bootDone && showForm && (
          <div style={{ width: '100%', maxWidth: '460px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-term)',
              fontSize: '1rem',
              color: 'var(--cyan-primary)',
            }}>
              <span>Aegis@range:~$</span>
              <span style={{ color: 'var(--text-secondary)' }}>authenticate --operator</span>
              <span style={{ animation: 'pixelBlink 0.8s steps(1) infinite' }}>█</span>
            </div>

            <div style={{
              border: '4px solid var(--cyan-primary)',
              boxShadow: 'inset 0 0 0 2px rgba(0,240,255,0.1), 0 0 24px rgba(0,240,255,0.15)',
              background: 'rgba(5, 8, 17, 0.97)',
              padding: '24px',
            }}>
              <div style={{
                fontFamily: 'var(--font-pixel-sm)',
                fontSize: '0.6rem',
                color: 'var(--cyan-primary)',
                marginBottom: '20px',
                letterSpacing: '0.08em',
                borderBottom: '2px solid rgba(0,240,255,0.2)',
                paddingBottom: '10px',
              }}>
                // OPERATOR AUTHENTICATION TERMINAL
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-pixel-sm)', fontSize: '0.58rem', color: 'var(--text-muted)', marginBottom: '6px', letterSpacing: '0.06em' }}>
                    OPERATOR CALLSIGN
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="e.g. ApexOperator, Cipher, Ghost"
                    value={callsign}
                    onChange={(e) => setCallsign(e.target.value)}
                    required
                    style={{ fontFamily: 'var(--font-mono)' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-pixel-sm)', fontSize: '0.58rem', color: 'var(--text-muted)', marginBottom: '6px', letterSpacing: '0.06em' }}>
                    ACCESS KEY
                  </label>
                  <input
                    type="password"
                    className="input-field"
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{ fontFamily: 'var(--font-mono)' }}
                  />
                  <div style={{ fontFamily: 'var(--font-term)', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    * Review 1 mode accepts any simulated key
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-pixel-sm)', fontSize: '0.58rem', color: 'var(--text-muted)', marginBottom: '6px', letterSpacing: '0.06em' }}>
                    ASSIGNED DISCIPLINE
                  </label>
                  <select
                    className="input-field"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    style={{ cursor: 'pointer', fontFamily: 'var(--font-mono)' }}
                  >
                    <option value="Red Cadet">Offensive Security / Web Exploitation (Solo)</option>
                    <option value="Blue Guardian">Defensive Ops / Blue Team (Locked - Phase 8)</option>
                    <option value="Purple Analyst">Full-Spectrum Cyber Analyst</option>
                  </select>
                </div>

                <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="btn-pixel-secondary"
                    style={{ flex: 1 }}
                  >
                    ← BACK
                  </button>
                  <button
                    type="submit"
                    className="btn-pixel-primary"
                    style={{ flex: 2 }}
                  >
                    {'>'} INITIALIZE
                  </button>
                </div>
              </form>
            </div>

            <button
              type="button"
              onClick={handleQuickDemo}
              style={{
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-term)',
                fontSize: '0.9rem',
                padding: '10px',
                cursor: 'pointer',
                letterSpacing: '0.06em',
              }}
            >
              [ QUICK DEMO AUTO-LOGIN — REVIEWER MODE ]
            </button>
          </div>
        )}

        {/* Status footer */}
        <div style={{
          fontFamily: 'var(--font-term)',
          fontSize: '0.85rem',
          color: 'var(--text-muted)',
          textAlign: 'center',
          letterSpacing: '0.06em',
          opacity: 0.6,
        }}>
          [SYSTEM]: Review 1 Shell Ready | Secure Enclave Active | Session: LOCAL
        </div>

      </div>
    </div>
  );
};
