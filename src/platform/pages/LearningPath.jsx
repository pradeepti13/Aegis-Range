import React from 'react';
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

export const LearningPath = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const isCompleted = (id) => user.completedChallenges.includes(id);

  return (
    <div style={{ maxWidth: '1080px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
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
            <span className="badge badge-cyan">TACTICAL CAMPAIGN</span>
            <span className="badge badge-purple">3 MISSIONS UNLOCKED</span>
          </div>
          <h1 style={{ fontSize: '1.85rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginTop: '6px' }}>
            AEGIS TRAINING PATH
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '2px' }}>
            Tactical progression map. Master foundational offensive vectors and network enumeration.
          </p>
        </div>

        <div style={{
          background: 'rgba(0, 240, 255, 0.08)',
          border: '1px solid var(--cyan-primary)',
          borderRadius: '4px',
          padding: '12px 20px',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', display: 'block' }}>
            CAMPAIGN COMPLETION
          </span>
          <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--cyan-primary)', fontFamily: 'var(--font-mono)' }}>
            {user.completedChallenges.length} / 3 SOLVED
          </span>
        </div>
      </div>

      {/* TRACK 01: FOUNDATIONS (Theory / Prerequisite Track) */}
      <div className="crt-frame" style={{ padding: '24px', opacity: 0.85 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--cyan-primary)', fontWeight: 700 }}>
              01 // FOUNDATIONS
            </span>
          </div>
          <span className="badge badge-emerald">COMPLETED IN BRIEFING</span>
        </div>

        <div className="grid grid-cols-3">
          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-subtle)', padding: '14px', borderRadius: '4px' }}>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-primary)' }}>Cybersecurity Fundamentals</div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '4px' }}>Confidentiality, Integrity, Availability</div>
          </div>
          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-subtle)', padding: '14px', borderRadius: '4px' }}>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-primary)' }}>Linux Fundamentals</div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '4px' }}>File permissions, terminal, shell</div>
          </div>
          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-subtle)', padding: '14px', borderRadius: '4px' }}>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-primary)' }}>Networking Fundamentals</div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '4px' }}>TCP/IP, UDP, DNS, subnetting</div>
          </div>
        </div>
      </div>

      {/* TRACK 02: WEB SECURITY (Playable Missions) */}
      <div className="crt-frame" style={{ padding: '24px', border: '1px solid rgba(0, 240, 255, 0.35)', boxShadow: 'var(--cyan-glow)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--cyan-primary)', fontWeight: 700 }}>
              02 // WEB SECURITY TRACK
            </span>
          </div>
          <span className="badge badge-cyan">ACTIVE COMBAT SECTOR</span>
        </div>

        <div className="grid grid-cols-3" style={{ gap: '16px' }}>
          {/* Mission 01: Break the Gate */}
          <div style={{
            background: 'linear-gradient(180deg, rgba(14, 22, 38, 0.9) 0%, rgba(9, 14, 26, 0.9) 100%)',
            border: isCompleted('SQL-001') ? '1px solid var(--emerald-accent)' : '1px solid var(--cyan-primary)',
            padding: '20px',
            borderRadius: '4px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span className="badge badge-cyan">MISSION 01</span>
                {isCompleted('SQL-001') ? (
                  <span className="badge badge-emerald"><CheckCircleIcon size={12} /> SOLVED</span>
                ) : (
                  <span className="badge badge-emerald">AVAILABLE</span>
                )}
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
                ★ BREAK THE GATE
              </h3>
              <div style={{ fontSize: '0.78rem', color: 'var(--purple-cosmic)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>
                SQL Injection — Auth Bypass
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                Exploit raw SQL string concatenation in an authentication gate to obtain administrative elevation.
              </p>
            </div>

            <div style={{ marginTop: '16px', borderTop: '1px solid var(--border-subtle)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--cyan-primary)', fontWeight: 700 }}>
                +100 XP
              </span>
              <button
                type="button"
                onClick={() => navigate('/missions/sql-001')}
                className="btn btn-primary"
                style={{ padding: '6px 14px', fontSize: '0.78rem' }}
              >
                {isCompleted('SQL-001') ? 'Replay ↺' : 'Launch →'}
              </button>
            </div>
          </div>

          {/* Mission 02: Echo Chamber */}
          <div style={{
            background: 'linear-gradient(180deg, rgba(14, 22, 38, 0.9) 0%, rgba(9, 14, 26, 0.9) 100%)',
            border: isCompleted('XSS-001') ? '1px solid var(--emerald-accent)' : '1px solid var(--cyan-primary)',
            padding: '20px',
            borderRadius: '4px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span className="badge badge-cyan">MISSION 02</span>
                {isCompleted('XSS-001') ? (
                  <span className="badge badge-emerald"><CheckCircleIcon size={12} /> SOLVED</span>
                ) : (
                  <span className="badge badge-emerald">AVAILABLE</span>
                )}
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
                ★ ECHO CHAMBER
              </h3>
              <div style={{ fontSize: '0.78rem', color: 'var(--purple-cosmic)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>
                Cross-Site Scripting (XSS)
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                Submit payloads to an unsanitized community feed to demonstrate script execution and session leakage.
              </p>
            </div>

            <div style={{ marginTop: '16px', borderTop: '1px solid var(--border-subtle)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--cyan-primary)', fontWeight: 700 }}>
                +100 XP
              </span>
              <button
                type="button"
                onClick={() => navigate('/missions/xss-001')}
                className="btn btn-primary"
                style={{ padding: '6px 14px', fontSize: '0.78rem' }}
              >
                {isCompleted('XSS-001') ? 'Replay ↺' : 'Launch →'}
              </button>
            </div>
          </div>

          {/* Locked: Authentication Attacks */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid var(--border-subtle)',
            padding: '20px',
            borderRadius: '4px',
            opacity: 0.6,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span className="badge badge-muted">MISSION 04</span>
                <span className="badge badge-muted"><LockIcon size={10} /> LOCKED</span>
              </div>
              <h3 style={{ fontSize: '1.05rem', color: 'var(--text-muted)' }}>Authentication Attacks</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginTop: '6px' }}>
                JWT cracking, session fixation, and brute-force mitigation bypass.
              </p>
            </div>
            <div style={{ marginTop: '16px', fontSize: '0.72rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
              PREREQUISITE: COMPLETE 01 & 02
            </div>
          </div>
        </div>

        {/* Additional Locked Web Tracks */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '16px', opacity: 0.55 }}>
          <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.06)', padding: '12px', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>IDOR (Insecure Direct Object Reference)</span>
            <span className="badge badge-muted"><LockIcon size={10} /> LOCKED</span>
          </div>
          <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.06)', padding: '12px', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Command Injection & RCE</span>
            <span className="badge badge-muted"><LockIcon size={10} /> LOCKED</span>
          </div>
        </div>
      </div>

      {/* TRACK 03: RECONNAISSANCE TRACK (Playable Mission 03) */}
      <div className="crt-frame" style={{ padding: '24px', border: '1px solid rgba(168, 85, 247, 0.35)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--purple-cosmic)', fontWeight: 700 }}>
              03 // RECONNAISSANCE & ENUMERATION
            </span>
          </div>
          <span className="badge badge-purple">TACTICAL ENUMERATION</span>
        </div>

        <div className="grid grid-cols-3" style={{ gap: '16px' }}>
          {/* Mission 03: Ghost in the Network */}
          <div style={{
            background: 'linear-gradient(180deg, rgba(14, 22, 38, 0.9) 0%, rgba(9, 14, 26, 0.9) 100%)',
            border: isCompleted('RECON-001') ? '1px solid var(--emerald-accent)' : '1px solid var(--purple-cosmic)',
            padding: '20px',
            borderRadius: '4px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span className="badge badge-purple">MISSION 03</span>
                {isCompleted('RECON-001') ? (
                  <span className="badge badge-emerald"><CheckCircleIcon size={12} /> SOLVED</span>
                ) : (
                  <span className="badge badge-emerald">AVAILABLE</span>
                )}
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
                ★ GHOST IN THE NETWORK
              </h3>
              <div style={{ fontSize: '0.78rem', color: 'var(--cyan-primary)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>
                Service Enumeration & Recon
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                Inspect target host training.aegis, identify open ports (22, 80, 443), and isolate the web attack surface.
              </p>
            </div>

            <div style={{ marginTop: '16px', borderTop: '1px solid var(--border-subtle)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--cyan-primary)', fontWeight: 700 }}>
                +100 XP
              </span>
              <button
                type="button"
                onClick={() => navigate('/missions/recon-001')}
                className="btn btn-primary"
                style={{ padding: '6px 14px', fontSize: '0.78rem' }}
              >
                {isCompleted('RECON-001') ? 'Replay ↺' : 'Launch →'}
              </button>
            </div>
          </div>

          {/* Locked Recon Items */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid var(--border-subtle)',
            padding: '20px',
            borderRadius: '4px',
            opacity: 0.6,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span className="badge badge-muted">ADVANCED</span>
                <span className="badge badge-muted"><LockIcon size={10} /> LOCKED</span>
              </div>
              <h3 style={{ fontSize: '1.05rem', color: 'var(--text-muted)' }}>Automated Network Scanning</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginTop: '6px' }}>
                Nmap script scanning (NSE), service versioning, and banner fingerprinting.
              </p>
            </div>
            <div style={{ marginTop: '16px', fontSize: '0.72rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
              PREREQUISITE: COMPLETE 03
            </div>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid var(--border-subtle)',
            padding: '20px',
            borderRadius: '4px',
            opacity: 0.6,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span className="badge badge-muted">ADVANCED</span>
                <span className="badge badge-muted"><LockIcon size={10} /> LOCKED</span>
              </div>
              <h3 style={{ fontSize: '1.05rem', color: 'var(--text-muted)' }}>Web Recon & Directory Fuzzing</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginTop: '6px' }}>
                Gobuster/ffuf enumeration, hidden endpoint discovery, and robots.txt analysis.
              </p>
            </div>
            <div style={{ marginTop: '16px', fontSize: '0.72rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
              PREREQUISITE: COMPLETE 03
            </div>
          </div>
        </div>
      </div>

      {/* TRACK 04 & 05: ADVANCED & TEAM ROADMAP (Sections 5 & 17) */}
      <div className="grid grid-cols-2" style={{ opacity: 0.75 }}>
        <div className="crt-frame" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              04 // DEFENSIVE SECURITY
            </span>
            <span className="badge badge-muted"><LockIcon size={10} /> PHASE 8</span>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
            Log Analysis, Threat Detection, Incident Response, and SIEM Telemetry Parsing.
          </p>
        </div>

        <div className="crt-frame" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              05 // TEAM OPERATIONS
            </span>
            <span className="badge badge-muted"><LockIcon size={10} /> PHASE 8</span>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
            Red Team vs Blue Team collaborative cyber battle arenas and white team scenario control.
          </p>
        </div>
      </div>
    </div>
  );
};
