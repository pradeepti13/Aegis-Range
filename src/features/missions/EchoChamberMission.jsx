import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MISSIONS } from './missionsData';
import { GuideDialogue } from './components/GuideDialogue';
import { StepArrow } from './components/StepArrow';
import { TheoryCard } from './components/TheoryCard';
import { MissionProgress } from './components/MissionProgress';
import { MissionDebrief } from './components/MissionDebrief';
import { TerminalIcon, ShieldIcon, CheckCircleIcon, SparklesIcon } from '../../platform/components/Icons';
import { useAuth } from '../../platform/context/AuthContext';

export const EchoChamberMission = () => {
  const mission = MISSIONS['xss-001'];
  const { addScore, logEvent } = useAuth();
  const navigate = useNavigate();

  // Tutorial State
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [tutorialSkipped, setTutorialSkipped] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Simulated Message Board State
  const [inputMessage, setInputMessage] = useState('Hello Operative');
  const [messages, setMessages] = useState([
    { id: 1, author: 'System Sentinel', text: 'Welcome to the Aegis community feed.', isHtml: false },
    { id: 2, author: 'Cipher_09', text: 'Perimeter check completed.', isHtml: false }
  ]);
  const [simulatedAlertTriggered, setSimulatedAlertTriggered] = useState(false);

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

  // Post message to simulated board
  const handlePostMessage = (e) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim()) return;

    // Detect if message contains HTML / script tags
    const containsHtml = /<[a-z/][\s\S]*>/i.test(inputMessage);
    const containsScript = /script|onerror|onload|alert/i.test(inputMessage);

    const newMessage = {
      id: Date.now(),
      author: 'ApexOperator',
      text: inputMessage,
      isHtml: containsHtml // simulated unsafe rendering!
    };

    setMessages(prev => [...prev, newMessage]);

    logEvent('SIMULATION_XSS_POST', mission.id, currentStep?.id || 'BOARD', 'MESSAGE_POSTED', {
      text: inputMessage,
      containsHtml,
      containsScript
    });

    if (currentStepIndex === 0 && !containsHtml) {
      advanceStep();
    } else if (currentStepIndex === 1 && (containsHtml || containsScript)) {
      if (containsScript) {
        setSimulatedAlertTriggered(true);
      }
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
      setSubmissionFeedback({ type: 'error', message: 'Incorrect flag. Check the discovered session token flag.' });
      logEvent('FLAG_REJECTED', mission.id, 'FLAG_INPUT', 'WRONG_FLAG', { input: flagInput });
    }
  };

  const handleReplay = () => {
    setCurrentStepIndex(0);
    setTutorialSkipped(false);
    setIsCompleted(false);
    setInputMessage('Hello Operative');
    setMessages([
      { id: 1, author: 'System Sentinel', text: 'Welcome to the Aegis community feed.', isHtml: false },
      { id: 2, author: 'Cipher_09', text: 'Perimeter check completed.', isHtml: false }
    ]);
    setSimulatedAlertTriggered(false);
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

      {/* Main Message Board Sandbox Card */}
      <div className="crt-frame" style={{ padding: '28px', background: 'rgba(10, 16, 28, 0.95)' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '10px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--cyan-primary)', fontWeight: 700 }}>
            // SIMULATED AEGIS COMMUNITY MESSAGE BOARD
          </div>
          <span className="badge badge-emerald">● LIVE DOM FEED</span>
        </div>

        {/* Message Feed Display */}
        <div style={{
          background: '#060a14',
          border: '1px solid rgba(56, 189, 248, 0.2)',
          borderRadius: '4px',
          padding: '16px',
          minHeight: '160px',
          maxHeight: '260px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          marginBottom: '20px'
        }}>
          {messages.map((msg) => (
            <div key={msg.id} style={{
              background: 'rgba(255, 255, 255, 0.03)',
              padding: '10px 14px',
              borderRadius: '4px',
              borderLeft: `3px solid ${msg.isHtml ? 'var(--rose-danger)' : 'var(--cyan-primary)'}`
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                <span>{msg.author}</span>
                {msg.isHtml && <span className="badge badge-amber" style={{ fontSize: '0.62rem' }}>UNSAFE HTML RENDERED</span>}
              </div>
              
              {/* If isHtml, simulate unsafe innerHTML rendering safely */}
              <div style={{ marginTop: '6px', fontSize: '0.88rem', color: '#f1f5f9' }}>
                {msg.isHtml ? (
                  <span dangerouslySetInnerHTML={{ __html: msg.text.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '<b>[SCRIPT EXECUTED: SESSION TOKEN DISCLOSED]</b>') }} />
                ) : (
                  <span>{msg.text}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Simulated Browser Alert Pop-up */}
        {simulatedAlertTriggered && (
          <div style={{
            background: 'rgba(244, 63, 94, 0.1)',
            border: '2px solid var(--rose-danger)',
            padding: '16px 20px',
            borderRadius: '4px',
            marginBottom: '20px',
            boxShadow: '0 0 25px rgba(244, 63, 94, 0.25)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <strong style={{ color: 'var(--rose-danger)', fontFamily: 'var(--font-mono)', fontSize: '0.88rem' }}>
                ⚠️ SIMULATED XSS POPUP DIALOG: alert(document.domain)
              </strong>
              <span className="badge badge-amber">DOM EXPLOIT CONFIRMED</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
              The application injected unencoded user input directly into the page. The injected script triggered and exposed the secret challenge token!
            </p>
            <div style={{
              marginTop: '10px',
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
                <span style={{ fontSize: '0.72rem', color: 'var(--cyan-primary)', display: 'block', fontFamily: 'var(--font-mono)' }}>DISCLOSED FLAG:</span>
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
        )}

        {/* Message Input Form */}
        <form onSubmit={handlePostMessage} style={{ display: 'flex', gap: '12px', alignItems: 'flex-end', marginBottom: '20px' }}>
          <div style={{ flex: 1 }}>
            <label htmlFor="board-message-input" style={{ display: 'block', fontSize: '0.76rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              MESSAGE CONTENT // ENTER TEXT OR HTML PAYLOAD
            </label>
            <input
              id="board-message-input"
              type="text"
              className="input-field"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="e.g. <u><b>Operative Alert</b></u> or <script>alert(1)</script>"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ height: '44px' }}>
            Post Message
          </button>
        </form>

        {/* Quick Payload Fill Buttons for Learner */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', alignSelf: 'center' }}>
            Suggested Payloads:
          </span>
          <button
            type="button"
            onClick={() => setInputMessage('<u><b>Operative Alert</b></u>')}
            className="btn btn-secondary"
            style={{ fontSize: '0.72rem', padding: '4px 10px' }}
          >
            HTML Formatting
          </button>
          <button
            type="button"
            onClick={() => setInputMessage('<script>alert(1)</script>')}
            className="btn btn-secondary"
            style={{ fontSize: '0.72rem', padding: '4px 10px' }}
          >
            &lt;script&gt;alert(1)&lt;/script&gt;
          </button>
        </div>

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
              id="board-flag-input"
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
