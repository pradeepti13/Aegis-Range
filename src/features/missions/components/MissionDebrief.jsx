import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  TrophyIcon, 
  CheckCircleIcon, 
  ShieldIcon, 
  ArrowRightIcon, 
  SparklesIcon,
  PlayIcon
} from '../../../platform/components/Icons';

export const MissionDebrief = ({ 
  mission, 
  onReplay, 
  onReturnToPath 
}) => {
  const navigate = useNavigate();

  return (
    <div className="crt-frame" style={{
      maxWidth: '820px',
      margin: '20px auto',
      padding: '36px',
      background: 'linear-gradient(180deg, rgba(10, 16, 30, 0.95) 0%, rgba(6, 10, 20, 0.98) 100%)',
      boxShadow: '0 0 35px rgba(16, 185, 129, 0.2)',
      border: '1px solid var(--emerald-accent)'
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'rgba(16, 185, 129, 0.15)',
          border: '2px solid var(--emerald-accent)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '14px',
          boxShadow: 'var(--emerald-glow)'
        }}>
          <CheckCircleIcon size={32} color="var(--emerald-accent)" />
        </div>

        <span className="badge badge-emerald" style={{ display: 'inline-block', marginBottom: '8px' }}>
          MISSION ACCOMPLISHED // DEBRIEF
        </span>
        <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
          {mission.title}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
          {mission.subtitle}
        </p>
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-2" style={{ marginBottom: '28px' }}>
        <div style={{
          background: 'rgba(0, 240, 255, 0.06)',
          border: '1px solid var(--border-bright)',
          padding: '20px',
          borderRadius: '4px',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            EXPERIENCE EARNED
          </span>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--cyan-primary)', fontFamily: 'var(--font-mono)', margin: '4px 0' }}>
            +{mission.points} XP
          </div>
          <span style={{ fontSize: '0.72rem', color: 'var(--emerald-accent)' }}>Recorded to Operator Dossier</span>
        </div>

        <div style={{
          background: 'rgba(168, 85, 247, 0.06)',
          border: '1px solid rgba(168, 85, 247, 0.3)',
          padding: '20px',
          borderRadius: '4px',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            SKILL ADVANCEMENT
          </span>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', margin: '8px 0', flexWrap: 'wrap' }}>
            {mission.skillContribution && Object.entries(mission.skillContribution).map(([skill, pts]) => (
              <span key={skill} className="badge badge-purple" style={{ fontSize: '0.75rem' }}>
                {skill.toUpperCase()} +{pts}
              </span>
            ))}
          </div>
          <span style={{ fontSize: '0.72rem', color: 'var(--purple-cosmic)' }}>Combat Vectors Upgraded</span>
        </div>
      </div>

      {/* What You Learned / Debrief Summary */}
      <div style={{
        background: 'rgba(6, 11, 20, 0.85)',
        border: '1px solid var(--border-subtle)',
        padding: '20px',
        borderRadius: '4px',
        marginBottom: '28px'
      }}>
        <h4 style={{
          fontSize: '0.85rem',
          fontFamily: 'var(--font-mono)',
          color: 'var(--cyan-primary)',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          marginBottom: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <ShieldIcon size={16} color="var(--cyan-primary)" />
          What You Learned & Security Takeaways
        </h4>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: '1.6', marginBottom: '14px' }}>
          {mission.debrief?.summary}
        </p>

        <ul style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {mission.debrief?.takeaways?.map((item, idx) => (
            <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.84rem', color: 'var(--text-primary)' }}>
              <span style={{ color: 'var(--emerald-accent)', fontFamily: 'var(--font-mono)' }}>▸</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Action CTA Buttons */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <button
          type="button"
          onClick={onReplay}
          className="btn btn-secondary"
        >
          Replay Mission ↺
        </button>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            type="button"
            onClick={onReturnToPath || (() => navigate('/learning'))}
            className="btn btn-secondary"
          >
            Learning Path Map
          </button>

          {mission.debrief?.nextMissionSlug ? (
            <button
              type="button"
              onClick={() => navigate(`/missions/${mission.debrief.nextMissionSlug}`)}
              className="btn btn-primary"
            >
              Next Mission →
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="btn btn-primary"
            >
              Return to Dashboard →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
