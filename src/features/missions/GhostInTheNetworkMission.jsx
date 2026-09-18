import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MISSIONS } from './missionsData';
import { GuideDialogue } from './components/GuideDialogue';
import { StepArrow } from './components/StepArrow';
import { TheoryCard } from './components/TheoryCard';
import { MissionProgress } from './components/MissionProgress';
import { MissionDebrief } from './components/MissionDebrief';
import { TerminalIcon, ShieldIcon, CheckCircleIcon, ActivityIcon } from '../../platform/components/Icons';
import { useAuth } from '../../platform/context/AuthContext';

export const GhostInTheNetworkMission = () => {
  const mission = MISSIONS['recon-001'];
  const { addScore, logEvent } = useAuth();
  const navigate = useNavigate();

  // Tutorial State
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [tutorialSkipped, setTutorialSkipped] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Recon Scanner State
  const [isScanning, setIsScanning] = useState(false);
  const [scanCompleted, setScanCompleted] = useState(false);
  const [selectedPort, setSelectedPort] = useState(null);

  // Flag Submission State
  const [flagInput, setFlagInput] = useState('');
  const [submissionFeedback, setSubmissionFeedback] = useState(null);

  const currentStep = mission.steps[currentStepIndex];

  const advanceStep = () => {
    if (currentStepIndex < mission.steps.length - 1) {
      const nextIndex = currentStepIndex + 1;
      setCurrentStepIndex(nextIndex);
      logEvent('TUTORIAL_STEP_ADVANCE', mission.id, mission.steps[nextIndex].id, 'ADVANCED', {});
    }
  };

  // Perform Simulated Host Scan
  const handleScanHost = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setScanCompleted(true);
      logEvent('RECON_SCAN', mission.id, 'SCAN_HOST', 'PORTS_DISCOVERED', { target: 'training.aegis', ports: [22, 80, 443] });
      if (currentStepIndex === 0) {
        advanceStep();
      }
    }, 900);
  };

  const handleSelectPort = (portNum) => {
    setSelectedPort(portNum);
    logEvent('RECON_INSPECT_PORT', mission.id, 'PORT_DETAILS', 'INSPECTED', { port: portNum });
    if (currentStepIndex === 1 && portNum === 80) {
      advanceStep();
    }
  };

  const handleSubmitFlag = (e) => {
    if (e) e.preventDefault();
    if (flagInput.trim() === mission.flag) {
      setSubmissionFeedback({ type: 'success', message: 'Correct flag! +100 XP awarded.' });
      addScore(mission.points, mission.id, mission.skillContribution);
      setIsCompleted(true);
      logEvent('MISSION_SUCCESS', mission.id, 'FINAL_FLAG', 'SOLVED', {});
    } else {
      setSubmissionFeedback({ type: 'error', message: 'Incorrect flag. Check the port 80 reconnaissance banner.' });
      logEvent('FLAG_REJECTED', mission.id, 'FLAG_INPUT', 'WRONG_FLAG', { input: flagInput });
    }
  };

  const handleReplay = () => {
    setCurrentStepIndex(0);
    setTutorialSkipped(false);
    setIsCompleted(false);
    setIsScanning(false);
    setScanCompleted(false);
    setSelectedPort(null);
    setFlagInput('');
    setSubmissionFeedback(null);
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
          buttonLabel="Proceed →"
        />
      )}

      {/* Directional Step Arrow */}
      {!tutorialSkipped && currentStep && (
        <div style={{ textAlign: 'center' }}>
          <StepArrow instruction={currentStep.instruction} />
        </div>
      )}

      {/* Main Reconnaissance Sandbox Card */}
      <div className="crt-frame" style={{ padding: '28px', background: 'rgba(10, 16, 28, 0.95)' }}>
        
        {/* Target Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px', marginBottom: '20px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '14px' }}>
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', display: 'block' }}>TARGET SPECIFICATION</span>
            <div style={{ fontSize: '1.15rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--cyan-primary)' }}>
              HOST: training.aegis [IP: 10.13.37.5]
            </div>
          </div>

          <button
            id="btn-scan-host"
            type="button"
            onClick={handleScanHost}
            disabled={isScanning}
            className="btn btn-primary"
            style={{ padding: '10px 20px' }}
          >
            {isScanning ? 'Probing Network Ports...' : scanCompleted ? 'Re-scan Host ↺' : 'Scan Host (SYN Probe) 🔍'}
          </button>
        </div>

        {/* Port Enumeration Results */}
        {scanCompleted && (
          <div style={{ marginBottom: '24px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
              &gt;&gt; DISCOVERED LISTENING SERVICES // SELECT A SERVICE TO ANALYZE:
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
              {/* Port 22 */}
              <div 
                onClick={() => handleSelectPort(22)}
                style={{
                  background: selectedPort === 22 ? 'rgba(0, 240, 255, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                  border: `1px solid ${selectedPort === 22 ? 'var(--cyan-primary)' : 'var(--border-subtle)'}`,
                  padding: '16px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-primary)' }}>PORT 22/TCP</span>
                  <span className="badge badge-emerald" style={{ fontSize: '0.62rem' }}>OPEN</span>
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '6px' }}>Service: SSH (Remote Terminal)</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '2px' }}>OpenSSH 8.2p1</div>
              </div>

              {/* Port 80 (Target) */}
              <div 
                id="port-row-80"
                onClick={() => handleSelectPort(80)}
                style={{
                  background: selectedPort === 80 ? 'rgba(0, 240, 255, 0.15)' : 'rgba(0, 240, 255, 0.05)',
                  border: `1px solid ${selectedPort === 80 ? 'var(--cyan-primary)' : 'rgba(0, 240, 255, 0.3)'}`,
                  boxShadow: selectedPort === 80 ? 'var(--cyan-glow)' : 'none',
                  padding: '16px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--cyan-primary)' }}>PORT 80/TCP</span>
                  <span className="badge badge-amber" style={{ fontSize: '0.62rem' }}>UNENCRYPTED</span>
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-primary)', marginTop: '6px' }}>Service: HTTP (Web Portal)</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--emerald-accent)', marginTop: '2px' }}>★ Primary Attack Surface</div>
              </div>

              {/* Port 443 */}
              <div 
                onClick={() => handleSelectPort(443)}
                style={{
                  background: selectedPort === 443 ? 'rgba(0, 240, 255, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                  border: `1px solid ${selectedPort === 443 ? 'var(--cyan-primary)' : 'var(--border-subtle)'}`,
                  padding: '16px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-primary)' }}>PORT 443/TCP</span>
                  <span className="badge badge-emerald" style={{ fontSize: '0.62rem' }}>SECURE</span>
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '6px' }}>Service: HTTPS (TLS 1.3)</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '2px' }}>Encrypted Transport</div>
              </div>
            </div>
          </div>
        )}

        {/* Selected Service Banner Inspection */}
        {selectedPort && (
          <div style={{
            background: '#060a14',
            border: '1px solid rgba(56, 189, 248, 0.25)',
            padding: '16px',
            borderRadius: '4px',
            marginBottom: '20px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.82rem'
          }}>
            <div style={{ color: 'var(--cyan-primary)', fontWeight: 700, marginBottom: '8px' }}>
              &gt;&gt; HTTP BANNER TELEMETRY // PORT {selectedPort}
            </div>

            {selectedPort === 80 ? (
              <div>
                <pre style={{ color: '#a5f3fc', lineHeight: '1.4', margin: 0 }}>
{`HTTP/1.1 200 OK
Server: Apache/2.4.41 (Ubuntu)
Content-Type: text/html; charset=UTF-8
X-Powered-By: Legacy-PHP-Portal-v1.2
X-Aegis-Recon-Flag: ${mission.flag}`}
                </pre>
                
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
                    <span style={{ fontSize: '0.72rem', color: 'var(--cyan-primary)', display: 'block' }}>RECONNAISSANCE INTEL FLAG:</span>
                    <code style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff' }}>{mission.flag}</code>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFlagInput(mission.flag)}
                    className="btn btn-outline"
                    style={{ fontSize: '0.74rem', padding: '4px 10px' }}
                  >
                    Auto-Fill Flag ↵
                  </button>
                </div>
              </div>
            ) : selectedPort === 22 ? (
              <div style={{ color: 'var(--text-secondary)' }}>
                SSH-2.0-OpenSSH_8.2p1 Ubuntu-4ubuntu0.5
                <br />
                Authentication methods: publickey, password. (No direct web attack surface discovered).
              </div>
            ) : (
              <div style={{ color: 'var(--text-secondary)' }}>
                TLS 1.3 handshake successful. Valid certificate for *.training.aegis. Transport layer protected.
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
              id="recon-flag-input"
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
