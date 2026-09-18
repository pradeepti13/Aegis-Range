import React from 'react';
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
  MapIcon
} from '../components/Icons';
import { StatsCard } from '../components/StatsCard';
import { useAuth } from '../context/AuthContext';

export const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const isChallengeSolved = user.completedChallenges.includes('SQL-001');
  const completedCount = user.completedChallenges.length;

  // Helper to render segmented pixel bars (e.g. [████░░])
  const renderSegmentedSkill = (label, value = 0, max = 6, colorClass = 'cyan') => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', fontFamily: 'var(--font-mono)' }}>
          <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
          <span style={{ color: `var(--${colorClass === 'cyan' ? 'cyan-primary' : colorClass === 'emerald' ? 'emerald-accent' : colorClass === 'purple' ? 'purple-cosmic' : 'amber-warning'})`, fontWeight: 700 }}>
            {value} / {max}
          </span>
        </div>
        <div className="segmented-bar">
          {Array.from({ length: max }).map((_, idx) => (
            <div
              key={idx}
              className={`segmented-bar-segment ${idx < value ? `active-${colorClass}` : ''}`}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
      {/* OPERATOR HEADER (Section 4) */}
      <div className="crt-frame" style={{
        padding: '24px 32px',
        background: 'linear-gradient(180deg, rgba(14, 22, 38, 0.95) 0%, rgba(8, 13, 24, 0.98) 100%)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px',
        boxShadow: 'var(--border-glow)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '6px',
            background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.15) 0%, rgba(2, 132, 199, 0.3) 100%)',
            border: '1px solid var(--cyan-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--cyan-glow)'
          }}>
            <UserIcon size={30} color="var(--cyan-primary)" />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span className="badge badge-cyan" style={{ fontSize: '0.65rem' }}>OPERATOR DOSSIER</span>
              <span className="badge badge-emerald">
                <span className="pulse-dot" /> ACTIVE SESSION
              </span>
            </div>
            <h1 style={{ fontSize: '1.65rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginTop: '4px' }}>
              {user.callsign}
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', fontFamily: 'var(--font-mono)' }}>
              RANK: <strong style={{ color: 'var(--text-primary)' }}>{user.rank}</strong> • CLEARANCE: <span style={{ color: 'var(--cyan-primary)' }}>LEVEL 1 CADET</span>
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => navigate('/learning')} className="btn btn-primary">
            <MapIcon size={14} /> Open Learning Path
          </button>
          <button onClick={() => navigate('/range')} className="btn btn-secondary">
            <TargetIcon size={14} /> Cyber Range
          </button>
        </div>
      </div>

      {/* METRIC READOUTS */}
      <div className="grid grid-cols-4">
        <StatsCard
          title="OPERATOR XP"
          value={`${user.score} / 300`}
          subtitle={user.score > 0 ? "Combat XP Verified" : "Earn +100 XP per mission"}
          icon={TrophyIcon}
          badge={user.score > 0 ? "Rank Up!" : "Cadet"}
          accent="cyan"
        />
        <StatsCard
          title="MISSIONS SOLVED"
          value={`${completedCount} / 3`}
          subtitle="Campaign Target"
          icon={TargetIcon}
          badge={completedCount === 3 ? "Complete" : completedCount > 0 ? "Active" : "Begin"}
          accent={completedCount > 0 ? "emerald" : "amber"}
        />
        <StatsCard
          title="ACTIVE SECTOR"
          value="Web Sec"
          subtitle="Missions 01, 02, 03 Ready"
          icon={TerminalIcon}
          badge="Playable"
          accent="purple"
        />
        <StatsCard
          title="RANGE STATUS"
          value="Simulated"
          subtitle="Targeting CTFd in Phase 4"
          icon={ActivityIcon}
          badge="Ready"
          accent="emerald"
        />
      </div>

      {/* LEARNING PROGRESS & SKILL VECTORS (Section 4) */}
      <div className="crt-frame" style={{ padding: '24px 28px', background: 'rgba(10, 16, 28, 0.95)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-mono)' }}>
              YOUR TRAINING PROGRESS
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
              Real-time combat readiness vectors across five cybersecurity domains
            </p>
          </div>
          <span className="badge badge-purple">5 Vectors Active</span>
        </div>

        <div className="grid grid-cols-2" style={{ gap: '24px' }}>
          {/* Left Column: Progress Summary */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', background: 'rgba(0,0,0,0.25)', padding: '16px', borderRadius: '4px', border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.84rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>TOTAL CAMPAIGN XP:</span>
              <span style={{ color: 'var(--cyan-primary)', fontWeight: 700 }}>{user.score} / 300 XP</span>
            </div>
            <div className="segmented-bar" style={{ height: '12px' }}>
              <div className={`segmented-bar-segment ${user.score >= 100 ? 'active-cyan' : ''}`} />
              <div className={`segmented-bar-segment ${user.score >= 200 ? 'active-cyan' : ''}`} />
              <div className={`segmented-bar-segment ${user.score >= 300 ? 'active-cyan' : ''}`} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.84rem', marginTop: '6px' }}>
              <span style={{ color: 'var(--text-secondary)' }}>ACTIVE MISSIONS SOLVED:</span>
              <span style={{ color: 'var(--emerald-accent)', fontWeight: 700 }}>{completedCount} / 3 COMPLETED</span>
            </div>

            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '8px', lineHeight: '1.5' }}>
              * Values are tracked locally in Phase 3; structured telemetry hooks are ready for future database ingestion in Phase 5.
            </div>
          </div>

          {/* Right Column: Skill Vectors (Section 4) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {renderSegmentedSkill('RECONNAISSANCE', user.skills?.reconnaissance || 0, 6, 'purple')}
            {renderSegmentedSkill('ENUMERATION', user.skills?.enumeration || 0, 6, 'purple')}
            {renderSegmentedSkill('EXPLOITATION', user.skills?.exploitation || 0, 6, 'cyan')}
            {renderSegmentedSkill('DEFENSE', user.skills?.defense || 0, 6, 'emerald')}
            {renderSegmentedSkill('EFFICIENCY', user.skills?.efficiency || 0, 6, 'amber')}
          </div>
        </div>
      </div>

      {/* CURRENT PLAYABLE MISSIONS (Section 4) */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-mono)' }}>
              AVAILABLE TRAINING MISSIONS
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
              Interactive guided missions with tutorial engines and theory debriefs
            </p>
          </div>
          <Link to="/learning" className="btn btn-outline" style={{ fontSize: '0.76rem', padding: '6px 12px' }}>
            View Full Map →
          </Link>
        </div>

        <div className="grid grid-cols-3">
          {/* Mission 01 */}
          <div className="crt-frame" style={{
            padding: '20px',
            border: isChallengeSolved ? '1px solid var(--emerald-accent)' : '1px solid var(--cyan-primary)',
            boxShadow: 'var(--cyan-glow)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span className="badge badge-cyan">01 // SQL INJECTION</span>
                {isChallengeSolved ? (
                  <span className="badge badge-emerald"><CheckCircleIcon size={12} /> SOLVED</span>
                ) : (
                  <span className="badge badge-emerald">AVAILABLE</span>
                )}
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
                BREAK THE GATE
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                Bypass authentication portal by injecting boolean comments into raw query concatenation.
              </p>
            </div>

            <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '10px' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--cyan-primary)', fontWeight: 700 }}>+100 XP</span>
              <button onClick={() => navigate('/missions/sql-001')} className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '0.76rem' }}>
                {isChallengeSolved ? 'Replay ↺' : 'Enter Mission →'}
              </button>
            </div>
          </div>

          {/* Mission 02 */}
          <div className="crt-frame" style={{
            padding: '20px',
            border: user.completedChallenges.includes('XSS-001') ? '1px solid var(--emerald-accent)' : '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span className="badge badge-purple">02 // XSS DOM</span>
                {user.completedChallenges.includes('XSS-001') ? (
                  <span className="badge badge-emerald"><CheckCircleIcon size={12} /> SOLVED</span>
                ) : (
                  <span className="badge badge-emerald">AVAILABLE</span>
                )}
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
                ECHO CHAMBER
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                Inject malicious markup into an unencoded community message feed to trigger script execution.
              </p>
            </div>

            <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '10px' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--cyan-primary)', fontWeight: 700 }}>+100 XP</span>
              <button onClick={() => navigate('/missions/xss-001')} className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '0.76rem' }}>
                {user.completedChallenges.includes('XSS-001') ? 'Replay ↺' : 'Enter Mission →'}
              </button>
            </div>
          </div>

          {/* Mission 03 */}
          <div className="crt-frame" style={{
            padding: '20px',
            border: user.completedChallenges.includes('RECON-001') ? '1px solid var(--emerald-accent)' : '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span className="badge badge-purple">03 // RECONNAISSANCE</span>
                {user.completedChallenges.includes('RECON-001') ? (
                  <span className="badge badge-emerald"><CheckCircleIcon size={12} /> SOLVED</span>
                ) : (
                  <span className="badge badge-emerald">AVAILABLE</span>
                )}
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
                GHOST IN THE NETWORK
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                Scan host training.aegis, enumerate active network ports, and analyze web service attack surface.
              </p>
            </div>

            <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '10px' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--cyan-primary)', fontWeight: 700 }}>+100 XP</span>
              <button onClick={() => navigate('/missions/recon-001')} className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '0.76rem' }}>
                {user.completedChallenges.includes('RECON-001') ? 'Replay ↺' : 'Enter Mission →'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* FUTURE LEARNING PARTNER ROADMAP (Sections 4 & 18) */}
      <div className="crt-frame" style={{
        padding: '24px 28px',
        background: 'linear-gradient(180deg, rgba(20, 14, 32, 0.95) 0%, rgba(10, 8, 18, 0.98) 100%)',
        border: '1px solid rgba(168, 85, 247, 0.35)',
        boxShadow: '0 0 25px rgba(168, 85, 247, 0.12)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <SparklesIcon size={18} color="var(--purple-cosmic)" />
              <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-mono)', color: 'var(--purple-cosmic)' }}>
                YOUR LEARNING PARTNER
              </h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '2px' }}>
              &quot;Learning from how you learn.&quot; An adaptive cognitive model being developed for Phases 5–7.
            </p>
          </div>

          <span className="badge badge-purple" style={{ fontSize: '0.72rem' }}>
            STATUS: COMING SOON // PHASE 5–7
          </span>
        </div>

        <div style={{
          background: 'rgba(0, 0, 0, 0.35)',
          border: '1px solid rgba(168, 85, 247, 0.2)',
          padding: '16px',
          borderRadius: '4px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.78rem'
        }}>
          <div style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>
            // TARGET ARCHITECTURAL PIPELINE:
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', color: 'var(--text-muted)' }}>
            <span style={{ color: 'var(--cyan-primary)' }}>LEARNER ACTIONS</span>
            <span>→</span>
            <span>TELEMETRY INGEST</span>
            <span>→</span>
            <span>BEHAVIORAL FEATURES</span>
            <span>→</span>
            <span style={{ color: 'var(--purple-cosmic)' }}>CYBER TWIN</span>
            <span>→</span>
            <span style={{ color: 'var(--emerald-accent)' }}>ADAPTIVE COACHING</span>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '14px', flexWrap: 'wrap', gap: '10px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            * Current build uses local state modeling; persistent telemetry and ML models are scheduled for later phases.
          </span>
          <button onClick={() => navigate('/onboarding')} className="btn btn-secondary" style={{ fontSize: '0.74rem', padding: '4px 10px' }}>
            Revisit Onboarding Dossier ↺
          </button>
        </div>
      </div>

    </div>
  );
};
