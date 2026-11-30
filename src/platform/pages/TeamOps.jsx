import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LockIcon } from '../components/Icons';

export const TeamOps = () => {
  const navigate = useNavigate();

  const teams = [
    {
      id: 'red',
      label: 'RED TEAM',
      role: 'OFFENSIVE',
      color: 'var(--rose-danger)',
      border: 'rgba(244,63,94,0.3)',
      subtitle: 'Offensive Cyber Operations',
      desc: 'Infiltrate simulated networks, exploit misconfigurations, and escalate privileges across target clusters.',
      disciplines: ['Network Recon & Port Scanning', 'Web Exploitation (SQLi, XSS, RCE)', 'Lateral Movement & Privilege Escalation'],
    },
    {
      id: 'blue',
      label: 'BLUE TEAM',
      role: 'DEFENSIVE',
      color: 'var(--cyan-primary)',
      border: 'rgba(56,189,248,0.3)',
      subtitle: 'Defensive Operations & Threat Hunting',
      desc: 'Monitor assets, analyze telemetry logs, configure detection rules, and contain compromised endpoints.',
      disciplines: ['Telemetry Log Analysis & SIEM Triage', 'Real-time Threat Detection & IOC Hunting', 'Incident Response & Endpoint Containment'],
    },
    {
      id: 'purple',
      label: 'PURPLE TEAM',
      role: 'COLLABORATIVE',
      color: 'var(--purple-cosmic)',
      border: 'rgba(168,85,247,0.3)',
      subtitle: 'Adversary Emulation & Hardening',
      desc: 'Replay attack techniques, validate telemetry coverage, and tune detection engineering logic.',
      disciplines: ['MITRE ATT&CK Mapping & Emulation', 'Detection Gap Analysis & Tuning', 'Collaborative Attack & Defense Drills'],
    },
    {
      id: 'white',
      label: 'WHITE TEAM',
      role: 'OVERSIGHT',
      color: 'var(--amber-warning)',
      border: 'rgba(245,158,11,0.3)',
      subtitle: 'Range Control & Scenario Governance',
      desc: 'Orchestrate the simulation, manage scenario parameters, enforce rules of engagement, and oversee scoring.',
      disciplines: ['Scenario Configuration & Injects', 'Participant Isolation & Network Safety', 'Scoreboard Moderation & Adjudication'],
    },
  ];

  return (
    <div style={{ maxWidth: '1080px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '28px' }}>
      
      {/* Header */}
      <div style={{
        padding: '20px 24px',
        borderBottom: '2px solid rgba(168,85,247,0.15)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div>
          <div style={{ fontFamily: 'var(--font-pixel-sm)', fontSize: '0.6rem', color: 'var(--text-muted)', letterSpacing: '0.08em', marginBottom: '6px' }}>
            // PHASE 8 ARCHITECTURE
          </div>
          <h1 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
            TEAM CYBER OPERATIONS
          </h1>
        </div>
        <button type="button" onClick={() => navigate('/learning')} className="btn btn-primary">
          Learning Path →
        </button>
      </div>

      {/* Four Team Roles */}
      <div className="grid grid-cols-2" style={{ gap: '18px' }}>
        {teams.map((t) => (
          <div key={t.id} className="crt-frame" style={{
            padding: '22px',
            border: `1px solid ${t.border}`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{
                  fontFamily: 'var(--font-pixel-sm)', fontSize: '0.58rem', letterSpacing: '0.06em',
                  color: t.color, border: `1px solid ${t.border}`, padding: '3px 8px'
                }}>
                  {t.role}
                </span>
                <span className="badge badge-muted"><LockIcon size={10} /> PHASE 8</span>
              </div>

              <h2 style={{ fontSize: '1.4rem', color: t.color, fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>
                {t.label}
              </h2>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '10px' }}>
                {t.subtitle}
              </div>

              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: '1.55', marginBottom: '12px' }}>
                {t.desc}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {t.disciplines.map((d, i) => (
                  <div key={i} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    ▸ {d}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '18px' }}>
              <button disabled className="btn btn-secondary" style={{ width: '100%', opacity: 0.5, cursor: 'not-allowed' }}>
                <LockIcon size={14} /> Locked — Phase 8
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
