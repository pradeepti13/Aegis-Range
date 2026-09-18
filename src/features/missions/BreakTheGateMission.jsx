import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MISSIONS } from './missionsData';
import { simulateSqlQuery, validateFlag } from '../challenge/challengeData';
import { GuideDialogue } from './components/GuideDialogue';
import { StepArrow } from './components/StepArrow';
import { TheoryCard } from './components/TheoryCard';
import { MissionProgress } from './components/MissionProgress';
import { MissionDebrief } from './components/MissionDebrief';
import { TerminalIcon, ShieldIcon, CheckCircleIcon, TrophyIcon } from '../../platform/components/Icons';
import { useAuth } from '../../platform/context/AuthContext';

export const BreakTheGateMission = () => {
  const mission = MISSIONS['sql-001'];
  const { addScore, logEvent } = useAuth();
  const navigate = useNavigate();

  // Tutorial State
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [tutorialSkipped, setTutorialSkipped] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Simulated SQL Sandbox State
  const [simUsername, setSimUsername] = useState("admin' --");
  const [simPassword, setSimPassword] = useState('');
  const [simOutput, setSimOutput] = useState(null);

  // Flag Submission State
  const [flagInput, setFlagInput] = useState('');
  const [submissionFeedback, setSubmissionFeedback] = useState(null);
  const [attempts, setAttempts] = useState(0);

  const currentStep = mission.steps[currentStepIndex];

  // Advance Tutorial Step
  const advanceStep = () => {
    if (currentStepIndex < mission.steps.length - 1) {
      const nextIndex = currentStepIndex + 1;
      setCurrentStepIndex(nextIndex);
      logEvent('TUTORIAL_STEP_ADVANCE', mission.id, mission.steps[nextIndex].id, 'ADVANCED', {});
    }
  };

  // Run Query Simulation
  const handleTestQuery = (e) => {
    if (e) e.preventDefault();
    const result = simulateSqlQuery(simUsername, simPassword);
    setSimOutput(result);

    logEvent('SIMULATION_QUERY', mission.id, currentStep?.id || 'SANDBOX', 'QUERY_TESTED', {
      payload: simUsername,
      bypassed: result.bypassed
    });

    if (currentStepIndex === 1 && result.bypassed) {
      advanceStep();
    }
  };

  // Flag Submission
  const handleSubmitFlag = (e) => {
    if (e) e.preventDefault();
    setAttempts(prev => prev + 1);

    const validation = validateFlag(flagInput);
    if (validation.isValid) {
      setSubmissionFeedback({ type: 'success', message: validation.feedback });
      addScore(mission.points, mission.id, mission.skillContribution);
      setIsCompleted(true);
      logEvent('MISSION_SUCCESS', mission.id, 'FINAL_FLAG', 'SOLVED', { attempts: attempts + 1 });
    } else {
      setSubmissionFeedback({ type: 'error', message: validation.feedback });
      logEvent('FLAG_REJECTED', mission.id, 'FLAG_INPUT', 'WRONG_FLAG', { input: flagInput });
    }
  };

  const handleReplay = () => {
    setCurrentStepIndex(0);
    setTutorialSkipped(false);
    setIsCompleted(false);
    setSimUsername("admin' --");
    setSimPassword('');
    setSimOutput(null);
    setFlagInput('');
    setSubmissionFeedback(null);
    setAttempts(0);
  };

  if (isCompleted) {
    return (
      <MissionDebrief
        mission={mission}
        onReplay={handleReplay}
        onReturnToPath={() => navigate('/learning')}
      />
    );
  }

  return (
    <div style={{ maxWidth: '980px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span className="badge badge-cyan">MISSION {mission.number}</span>
            <span className="badge badge-purple">{mission.category}</span>
            <span className="badge badge-emerald">+{mission.points} XP</span>
          </div>
          <h1 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-mono)', marginTop: '4px' }}>
            {mission.title}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            {mission.subtitle}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          {!tutorialSkipped && (
            <button
              type="button"
              onClick={() => setTutorialSkipped(true)}
              className="btn btn-secondary"
              style={{ fontSize: '0.75rem' }}
            >
              Skip Guided Tutorial ✕
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate('/learning')}
            className="btn btn-outline"
            style={{ fontSize: '0.75rem' }}
          >
            ← Learning Path
          </button>
        </div>
      </div>

      {/* Tutorial Progress Tracker */}
      {!tutorialSkipped && (
        <MissionProgress steps={mission.steps} currentStepIndex={currentStepIndex} />
      )}

      {/* Guided RPG Dialogue Box */}
      {!tutorialSkipped && currentStep && (
        <GuideDialogue
          dialogueText={currentStep.dialogue}
          onContinue={currentStep.conditionType === 'ack' ? advanceStep : null}
          canAdvance={currentStep.conditionType === 'ack'}
          buttonLabel="Understood, Next Step →"
        />
      )}

      {/* Directional Step Arrow */}
      {!tutorialSkipped && currentStep && (
        <div style={{ textAlign: 'center' }}>
          <StepArrow instruction={currentStep.instruction} />
        </div>
      )}

      {/* Main Mission Sandbox Card */}
      <div className="crt-frame" style={{ padding: '28px', background: 'rgba(10, 16, 28, 0.95)' }}>
        
        {/* Vulnerable Code Preview */}
        <div id="tutorial-query-box" style={{
          background: '#060a14',
          border: '1px solid rgba(56, 189, 248, 0.25)',
          borderRadius: '4px',
          padding: '16px',
          marginBottom: '20px',
          fontFamily: 'var(--font-mono)'
        }}>
          <div style={{ fontSize: '0.74rem', color: 'var(--cyan-primary)', textTransform: 'uppercase', marginBottom: '6px' }}>
            &gt;&gt; BACKEND SQL CONSTRUCTION (VULNERABLE LOGIC)
          </div>
          <code style={{ color: '#a5f3fc', fontSize: '0.88rem', wordBreak: 'break-all' }}>
            SELECT * FROM users WHERE username = '{simUsername}' AND password = '{simPassword}';
          </code>
        </div>

        {/* Interactive Simulated Attack Form */}
        <form onSubmit={handleTestQuery} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '14px', alignItems: 'flex-end', marginBottom: '20px' }}>
          <div>
            <label htmlFor="sim-user-input" style={{ display: 'block', fontSize: '0.76rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              USERNAME INJECTION PAYLOAD
            </label>
            <input
              id="sim-user-input"
              type="text"
              className="input-field"
              value={simUsername}
              onChange={(e) => setSimUsername(e.target.value)}
              placeholder="e.g. admin' --"
              required
            />
          </div>

          <div>
            <label htmlFor="sim-pass-input" style={{ display: 'block', fontSize: '0.76rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              PASSWORD (IGNORED BY COMMENT)
            </label>
            <input
              id="sim-pass-input"
              type="text"
              className="input-field"
              value={simPassword}
              onChange={(e) => setSimPassword(e.target.value)}
              placeholder="e.g. anything"
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ height: '44px' }}>
            Test Query
          </button>
        </form>

        {/* Query Execution Result */}
        {simOutput && (
          <div style={{
            background: simOutput.bypassed ? 'rgba(16, 185, 129, 0.08)' : 'rgba(244, 63, 94, 0.08)',
            border: `1px solid ${simOutput.bypassed ? 'rgba(16, 185, 129, 0.3)' : 'rgba(244, 63, 94, 0.3)'}`,
            padding: '16px',
            borderRadius: '4px',
            marginBottom: '20px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.84rem'
          }}>
            <div>
              <strong style={{ color: simOutput.bypassed ? 'var(--emerald-accent)' : 'var(--rose-danger)' }}>
                {simOutput.bypassed ? '✓ STATUS: AUTHENTICATION BYPASSED' : '✕ STATUS: AUTHENTICATION REJECTED'}
              </strong>
            </div>
            <div style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
              {simOutput.message}
            </div>

            {simOutput.bypassed && simOutput.retrievedFlag && (
              <div style={{
                marginTop: '12px',
                padding: '10px 14px',
                background: 'rgba(0, 240, 255, 0.08)',
                border: '1px solid var(--cyan-primary)',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '8px'
              }}>
                <div>
                  <span style={{ fontSize: '0.72rem', color: 'var(--cyan-primary)', display: 'block' }}>RECOVERED ACCESS FLAG:</span>
                  <code style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff' }}>{simOutput.retrievedFlag}</code>
                </div>
                <button
                  type="button"
                  onClick={() => setFlagInput(simOutput.retrievedFlag)}
                  className="btn btn-outline"
                  style={{ fontSize: '0.74rem', padding: '4px 10px' }}
                >
                  Auto-Fill Flag Field ↵
                </button>
              </div>
            )}
          </div>
        )}

        {/* Contextual Security Theory Card */}
        {!tutorialSkipped && currentStep?.theory && (
          <TheoryCard theory={currentStep.theory} />
        )}

        {/* Flag Submission Gate */}
        <div style={{
          marginTop: '24px',
          paddingTop: '20px',
          borderTop: '1px solid var(--border-subtle)'
        }}>
          <h3 style={{ fontSize: '0.9rem', fontFamily: 'var(--font-mono)', color: 'var(--cyan-primary)', marginBottom: '10px' }}>
            MISSION VERIFICATION: SUBMIT FLAG
          </h3>

          <form onSubmit={handleSubmitFlag} style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              id="tutorial-flag-input"
              type="text"
              className="input-field"
              placeholder="AEGIS{flag_here}"
              value={flagInput}
              onChange={(e) => setFlagInput(e.target.value)}
              style={{ maxWidth: '380px' }}
              required
            />
            <button type="submit" className="btn btn-emerald">
              Submit Flag & Complete
            </button>
          </form>

          {submissionFeedback && (
            <div style={{
              marginTop: '12px',
              padding: '10px 14px',
              borderRadius: '4px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              background: submissionFeedback.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(244, 63, 94, 0.1)',
              border: `1px solid ${submissionFeedback.type === 'success' ? 'var(--emerald-accent)' : 'var(--rose-danger)'}`,
              color: submissionFeedback.type === 'success' ? '#a7f3d0' : '#fecdd3'
            }}>
              {submissionFeedback.message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
