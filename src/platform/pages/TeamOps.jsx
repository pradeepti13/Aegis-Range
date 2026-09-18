import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldIcon, 
  TerminalIcon, 
  TargetIcon, 
  LayersIcon, 
  LockIcon, 
  ActivityIcon,
  SparklesIcon
} from '../components/Icons';

export const TeamOps = () => {
  const navigate = useNavigate();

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
            <span className="badge badge-amber">FUTURE ROADMAP</span>
            <span className="badge badge-muted"><LockIcon size={10} /> PHASE 8 ARCHITECTURE</span>
          </div>
          <h1 style={{ fontSize: '1.85rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginTop: '6px' }}>
            TEAM CYBER OPERATIONS
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '2px' }}>
            Multi-role collaborative warfare. In Phase 8, you will coordinate offensive strikes and automated defenses.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/learning')}
          className="btn btn-primary"
        >
          Return to Learning Path →
        </button>
      </div>

      {/* Four Large Team Modes Grid (Section 17) */}
      <div className="grid grid-cols-2" style={{ gap: '24px' }}>
        
        {/* RED TEAM */}
        <div className="crt-frame" style={{
          padding: '28px',
          background: 'linear-gradient(180deg, rgba(20, 10, 18, 0.9) 0%, rgba(10, 6, 12, 0.95) 100%)',
          border: '1px solid rgba(244, 63, 94, 0.35)',
          boxShadow: '0 0 25px rgba(244, 63, 94, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span className="badge" style={{ background: 'rgba(244, 63, 94, 0.15)', color: 'var(--rose-danger)', border: '1px solid var(--rose-danger)' }}>
                OFFENSIVE ROLE
              </span>
              <span className="badge badge-muted"><LockIcon size={10} /> PHASE 8</span>
            </div>

            <h2 style={{ fontSize: '1.6rem', color: 'var(--rose-danger)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>
              RED TEAM
            </h2>
            <div style={{ fontSize: '0.84rem', color: '#fda4af', fontFamily: 'var(--font-mono)', marginBottom: '12px' }}>
              Offensive Cyber Operations & Exploitation
            </div>

            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '16px' }}>
              Infiltrate simulated organizational network perimeters. Execute stealthy reconnaissance, discover misconfigurations, bypass access controls, and perform privilege escalation across target clusters.
            </p>

            <div style={{
              background: 'rgba(0, 0, 0, 0.4)',
              border: '1px solid rgba(244, 63, 94, 0.2)',
              borderRadius: '4px',
              padding: '12px 16px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}>
              <div style={{ color: 'var(--rose-danger)', fontWeight: 700 }}>CORE DISCIPLINES:</div>
              <div style={{ color: 'var(--text-secondary)' }}>▸ Network Reconnaissance & Port Scanning</div>
              <div style={{ color: 'var(--text-secondary)' }}>▸ Web Exploitation (SQLi, XSS, RCE, SSRF)</div>
              <div style={{ color: 'var(--text-secondary)' }}>▸ Lateral Movement & Privilege Escalation</div>
            </div>
          </div>

          <div style={{ marginTop: '24px' }}>
            <button disabled className="btn btn-secondary" style={{ width: '100%', opacity: 0.6, cursor: 'not-allowed' }}>
              <LockIcon size={14} /> Locked // Scheduled for Phase 8
            </button>
          </div>
        </div>

        {/* BLUE TEAM */}
        <div className="crt-frame" style={{
          padding: '28px',
          background: 'linear-gradient(180deg, rgba(10, 20, 36, 0.9) 0%, rgba(6, 12, 22, 0.95) 100%)',
          border: '1px solid rgba(56, 189, 248, 0.35)',
          boxShadow: 'var(--cyan-glow)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span className="badge badge-cyan">
                DEFENSIVE ROLE
              </span>
              <span className="badge badge-muted"><LockIcon size={10} /> PHASE 8</span>
            </div>

            <h2 style={{ fontSize: '1.6rem', color: 'var(--cyan-primary)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>
              BLUE TEAM
            </h2>
            <div style={{ fontSize: '0.84rem', color: '#bae6fd', fontFamily: 'var(--font-mono)', marginBottom: '12px' }}>
              Defensive Operations & Threat Hunting
            </div>

            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '16px' }}>
              Protect assets and maintain continuous monitoring. Analyze telemetry logs, configure IDS/IPS firewall rules, isolate compromised nodes, and mitigate incoming threat actor campaigns.
            </p>

            <div style={{
              background: 'rgba(0, 0, 0, 0.4)',
              border: '1px solid rgba(56, 189, 248, 0.2)',
              borderRadius: '4px',
              padding: '12px 16px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}>
              <div style={{ color: 'var(--cyan-primary)', fontWeight: 700 }}>CORE DISCIPLINES:</div>
              <div style={{ color: 'var(--text-secondary)' }}>▸ Telemetry Log Analysis & SIEM Triage</div>
              <div style={{ color: 'var(--text-secondary)' }}>▸ Real-time Threat Detection & IOC Hunting</div>
              <div style={{ color: 'var(--text-secondary)' }}>▸ Incident Response & Endpoint Containment</div>
            </div>
          </div>

          <div style={{ marginTop: '24px' }}>
            <button disabled className="btn btn-secondary" style={{ width: '100%', opacity: 0.6, cursor: 'not-allowed' }}>
              <LockIcon size={14} /> Locked // Scheduled for Phase 8
            </button>
          </div>
        </div>

        {/* PURPLE TEAM */}
        <div className="crt-frame" style={{
          padding: '28px',
          background: 'linear-gradient(180deg, rgba(22, 12, 34, 0.9) 0%, rgba(12, 6, 20, 0.95) 100%)',
          border: '1px solid rgba(168, 85, 247, 0.35)',
          boxShadow: '0 0 25px rgba(168, 85, 247, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span className="badge badge-purple">
                COLLABORATIVE ROLE
              </span>
              <span className="badge badge-muted"><LockIcon size={10} /> PHASE 8</span>
            </div>

            <h2 style={{ fontSize: '1.6rem', color: 'var(--purple-cosmic)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>
              PURPLE TEAM
            </h2>
            <div style={{ fontSize: '0.84rem', color: '#e9d5ff', fontFamily: 'var(--font-mono)', marginBottom: '12px' }}>
              Adversary Emulation & Collaborative Hardening
            </div>

            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '16px' }}>
              Bridge the offensive and defensive spectrum. Replay specific attack techniques, validate whether telemetry detected the action, and tune detection engineering logic.
            </p>

            <div style={{
              background: 'rgba(0, 0, 0, 0.4)',
              border: '1px solid rgba(168, 85, 247, 0.2)',
              borderRadius: '4px',
              padding: '12px 16px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}>
              <div style={{ color: 'var(--purple-cosmic)', fontWeight: 700 }}>CORE DISCIPLINES:</div>
              <div style={{ color: 'var(--text-secondary)' }}>▸ MITRE ATT&CK Mapping & Emulation</div>
              <div style={{ color: 'var(--text-secondary)' }}>▸ Detection Gap Analysis & Telemetry Tuning</div>
              <div style={{ color: 'var(--text-secondary)' }}>▸ Collaborative Attack & Defense Drills</div>
            </div>
          </div>

          <div style={{ marginTop: '24px' }}>
            <button disabled className="btn btn-secondary" style={{ width: '100%', opacity: 0.6, cursor: 'not-allowed' }}>
              <LockIcon size={14} /> Locked // Scheduled for Phase 8
            </button>
          </div>
        </div>

        {/* WHITE TEAM */}
        <div className="crt-frame" style={{
          padding: '28px',
          background: 'linear-gradient(180deg, rgba(24, 20, 10, 0.9) 0%, rgba(14, 11, 6, 0.95) 100%)',
          border: '1px solid rgba(245, 158, 11, 0.35)',
          boxShadow: 'var(--amber-glow)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span className="badge badge-amber">
                OVERSIGHT & RULES
              </span>
              <span className="badge badge-muted"><LockIcon size={10} /> PHASE 8</span>
            </div>

            <h2 style={{ fontSize: '1.6rem', color: 'var(--amber-warning)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>
              WHITE TEAM
            </h2>
            <div style={{ fontSize: '0.84rem', color: '#fde68a', fontFamily: 'var(--font-mono)', marginBottom: '12px' }}>
              Range Control, Scenario Logic & Rules Governance
            </div>

            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '16px' }}>
              Orchestrate the cyber simulation. Manage scenario parameters, inject dynamic events, enforce rules of engagement, and oversee scoring and participant safety.
            </p>

            <div style={{
              background: 'rgba(0, 0, 0, 0.4)',
              border: '1px solid rgba(245, 158, 11, 0.2)',
              borderRadius: '4px',
              padding: '12px 16px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}>
              <div style={{ color: 'var(--amber-warning)', fontWeight: 700 }}>CORE DISCIPLINES:</div>
              <div style={{ color: 'var(--text-secondary)' }}>▸ Exercise Scenario Configuration & Injects</div>
              <div style={{ color: 'var(--text-secondary)' }}>▸ Participant Isolation & Network Safety</div>
              <div style={{ color: 'var(--text-secondary)' }}>▸ Scoreboard Moderation & CTF Adjudication</div>
            </div>
          </div>

          <div style={{ marginTop: '24px' }}>
            <button disabled className="btn btn-secondary" style={{ width: '100%', opacity: 0.6, cursor: 'not-allowed' }}>
              <LockIcon size={14} /> Locked // Scheduled for Phase 8
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
