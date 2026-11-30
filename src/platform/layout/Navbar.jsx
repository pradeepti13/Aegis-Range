import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ShieldIcon, 
  TrophyIcon, 
  LogOutIcon,
} from '../components/Icons';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/dashboard' && (location.pathname === '/' || location.pathname === '/dashboard')) return true;
    return location.pathname === path;
  };

  // Hide navbar entirely on login page (it has its own full-screen UI)
  if (location.pathname === '/login' || location.pathname === '/onboarding') {
    return null;
  }

  const navLinks = [
    { to: '/dashboard', label: 'TERMINAL' },
    { to: '/learning', label: 'CAMPAIGN' },
    { to: '/range', label: 'RANGE' },
    { to: '/team-ops', label: 'TEAM OPS' },
  ];

  return (
    <header style={{
      borderBottom: '2px solid rgba(0, 240, 255, 0.2)',
      backgroundColor: 'rgba(5, 8, 17, 0.97)',
      backdropFilter: 'blur(12px)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      padding: '0',
    }}>
      {/* Top pixel bar — system status line */}
      <div style={{
        background: 'rgba(0, 240, 255, 0.04)',
        borderBottom: '1px solid rgba(0,240,255,0.1)',
        padding: '3px 0',
        display: 'flex',
        justifyContent: 'center',
        gap: '32px',
      }}>
        {[
          'AEGIS RANGE OS v0.3.0',
          'SECURE ENCLAVE: ACTIVE',
          'SESSION: LOCAL',
        ].map((txt, i) => (
          <span key={i} style={{
            fontFamily: 'var(--font-term)',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            letterSpacing: '0.06em',
          }}>
            {txt}
          </span>
        ))}
      </div>

      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0' }}>
        {/* Brand Logo */}
        <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{
            width: '34px',
            height: '34px',
            background: 'rgba(0, 240, 255, 0.08)',
            border: '2px solid var(--cyan-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 8px rgba(0,240,255,0.3)',
            imageRendering: 'pixelated',
          }}>
            <ShieldIcon size={18} color="var(--cyan-primary)" />
          </div>
          <div>
            <div style={{
              fontFamily: 'var(--font-pixel)',
              fontSize: '0.7rem',
              color: 'var(--text-primary)',
              letterSpacing: '0.08em',
              lineHeight: 1.2,
            }}>
              AEGIS <span style={{ color: 'var(--cyan-primary)' }}>RANGE</span>
            </div>
            <div style={{
              fontFamily: 'var(--font-term)',
              fontSize: '0.7rem',
              color: 'var(--text-muted)',
              letterSpacing: '0.06em',
            }}>
              CYBER RPG TACTICAL RANGE
            </div>
          </div>
        </Link>

        {/* Navigation */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              style={{
                padding: '8px 14px',
                fontFamily: 'var(--font-pixel-sm)',
                fontSize: '0.6rem',
                color: isActive(to) ? 'var(--cyan-primary)' : 'var(--text-muted)',
                textDecoration: 'none',
                letterSpacing: '0.06em',
                borderBottom: isActive(to) ? '2px solid var(--cyan-primary)' : '2px solid transparent',
                background: isActive(to) ? 'rgba(0,240,255,0.04)' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                transition: 'color 0.1s, border-color 0.1s',
              }}
            >
              {isActive(to) && (
                <span style={{ color: 'var(--cyan-primary)', fontSize: '0.55rem', animation: 'pixelBlink 1s steps(1) infinite' }}>▶</span>
              )}
              {label}
            </Link>
          ))}
        </nav>

        {/* User area */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {isAuthenticated ? (
            <>
              {/* XP pill */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '5px 10px',
                background: 'rgba(0, 240, 255, 0.06)',
                border: '2px solid rgba(0,240,255,0.25)',
                fontFamily: 'var(--font-pixel-sm)',
                fontSize: '0.55rem',
                color: 'var(--cyan-primary)',
                letterSpacing: '0.04em',
              }}>
                <TrophyIcon size={12} color="var(--cyan-primary)" />
                <span>{user.score} / 300 XP</span>
              </div>

              {/* Callsign */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                padding: '5px 10px',
                background: 'rgba(255,255,255,0.02)',
                border: '2px solid rgba(255,255,255,0.08)',
              }}>
                <span style={{
                  width: '7px',
                  height: '7px',
                  background: '#00ff88',
                  display: 'inline-block',
                  boxShadow: '0 0 6px #00ff88',
                  imageRendering: 'pixelated',
                }} />
                <span style={{
                  fontFamily: 'var(--font-pixel-sm)',
                  fontSize: '0.6rem',
                  color: 'var(--text-primary)',
                  letterSpacing: '0.04em',
                }}>
                  {user.callsign}
                </span>
              </div>

              {/* Logout */}
              <button
                onClick={logout}
                title="Disconnect Session"
                style={{
                  padding: '7px 10px',
                  background: 'rgba(255,255,255,0.02)',
                  border: '2px solid rgba(255,255,255,0.1)',
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <LogOutIcon size={14} />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              style={{
                padding: '8px 16px',
                fontFamily: 'var(--font-pixel-sm)',
                fontSize: '0.6rem',
                color: 'var(--bg-deep)',
                background: 'var(--cyan-primary)',
                textDecoration: 'none',
                letterSpacing: '0.06em',
                border: '2px solid var(--cyan-primary)',
              }}
            >
              {'>'} LOGIN
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
