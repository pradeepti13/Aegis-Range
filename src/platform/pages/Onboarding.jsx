import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  AegisGuideSprite, 
  ShieldIcon, 
  TargetIcon, 
  TerminalIcon, 
  TrophyIcon, 
  LayersIcon, 
  ActivityIcon,
  ArrowRightIcon, 
  SparklesIcon,
  LockIcon
} from '../components/Icons';
import { useAuth } from '../context/AuthContext';

export const Onboarding = () => {
  const { completeOnboarding } = useAuth();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);

  const totalSteps = 7;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    } else {
      finishOnboarding();
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const finishOnboarding = () => {
    completeOnboarding();
    navigate('/dashboard');
  };

  return (
    <div style={{
      minHeight: '85vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px 16px'
    }}>
      <div className="crt-frame" style={{
        maxWidth: '840px',
        width: '100%',
        padding: '36px',
        background: 'linear-gradient(180deg, rgba(12, 19, 34, 0.95) 0%, rgba(6, 10, 18, 0.98) 100%)',
        boxShadow: '0 0 40px rgba(0, 240, 255, 0.15)',
        display: 'flex',
        flexDirection: 'column',
        gap: '28px'
      }}>
        {/* Top Meta Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid var(--border-subtle)',
          paddingBottom: '14px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.78rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--cyan-primary)' }}>
            <div className="pulse-dot" />
            <span>AEGIS_ONBOARDING_PROTOCOL // STEP 0{currentStep} OF 0{totalSteps}</span>
          </div>

          <button
            type="button"
            onClick={finishOnboarding}
            className="btn btn-secondary"
            style={{ padding: '4px 12px', fontSize: '0.74rem' }}
          >
            Skip Briefing ✕
          </button>
        </div>

        {/* Dynamic Content Per Step */}
        <div style={{ minHeight: '340px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          
          {/* SCREEN 01: SIGNAL DETECTED */}
          {currentStep === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '20px' }}>
              <div style={{
                width: '84px',
                height: '84px',
                borderRadius: '16px',
                background: 'radial-gradient(circle, rgba(0, 240, 255, 0.25) 0%, rgba(6, 11, 20, 0.9) 70%)',
                border: '2px solid var(--cyan-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--cyan-glow)'
              }}>
                <AegisGuideSprite size={60} />
              </div>

              <div>
                <span className="badge badge-cyan" style={{ marginBottom: '8px' }}>
                  &gt;&gt; SIGNAL DETECTED
                </span>
                <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Welcome to Aegis Range
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', marginTop: '8px', maxWidth: '540px' }}>
                  Your cybersecurity training begins here. You have entered an adaptive cyber warfare simulator built for offensive reasoning and tactical defense.
                </p>
              </div>

              <div className="terminal-box" style={{ maxWidth: '480px', width: '100%', textAlign: 'left', fontSize: '0.78rem' }}>
                &gt; INITIALIZING AGENT INTERFACE... OK<br />
                &gt; LOADING OPERATOR BRIEFING DOSSIER... OK<br />
                &gt; SYSTEM STATE: SECURE SANDBOX ACTIVE
              </div>
            </div>
          )}

          {/* SCREEN 02: LEARNING PATH */}
          {currentStep === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className="badge badge-purple">SECTOR 01 // OVERVIEW</span>
                <h2 style={{ fontSize: '1.6rem', fontFamily: 'var(--font-mono)' }}>LEARNING PATH</h2>
              </div>

              <div className="dialogue-box">
                &quot;Your Learning Path is where your cybersecurity journey unfolds. Master fundamentals before descending into advanced offensive operations.&quot;
                <span className="typewriter-cursor" />
              </div>

              <div className="grid grid-cols-3" style={{ marginTop: '8px' }}>
                <div style={{ background: 'rgba(0, 240, 255, 0.05)', border: '1px solid rgba(0, 240, 255, 0.2)', padding: '16px', borderRadius: '4px' }}>
                  <div style={{ color: 'var(--cyan-primary)', fontWeight: 700, fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>01. MISSIONS</div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                    Hands-on interactive scenarios covering Web Security, Recon, and Logic Flaws.
                  </p>
                </div>
                <div style={{ background: 'rgba(168, 85, 247, 0.05)', border: '1px solid rgba(168, 85, 247, 0.2)', padding: '16px', borderRadius: '4px' }}>
                  <div style={{ color: 'var(--purple-cosmic)', fontWeight: 700, fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>02. TRACKS</div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                    Foundations, Web Exploitation, Network Recon, and Incident Mitigation.
                  </p>
                </div>
                <div style={{ background: 'rgba(245, 158, 11, 0.05)', border: '1px solid rgba(245, 158, 11, 0.2)', padding: '16px', borderRadius: '4px' }}>
                  <div style={{ color: 'var(--amber-warning)', fontWeight: 700, fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>03. PROGRESSION</div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                    Unlock advanced tiers as you earn XP and master target vulnerability classes.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 03: CYBER RANGE */}
          {currentStep === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className="badge badge-emerald">SECTOR 02 // ENVIRONMENT</span>
                <h2 style={{ fontSize: '1.6rem', fontFamily: 'var(--font-mono)' }}>CYBER RANGE</h2>
              </div>

              <div className="dialogue-box">
                &quot;The Range is where theory becomes action. You will experiment directly with simulated vulnerabilities and observe system internals.&quot;
                <span className="typewriter-cursor" />
              </div>

              <div className="grid grid-cols-2" style={{ marginTop: '8px' }}>
                <div style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid var(--emerald-accent)', padding: '20px', borderRadius: '4px' }}>
                  <span className="badge badge-emerald" style={{ marginBottom: '8px' }}>CURRENT // PHASE 3</span>
                  <h3 style={{ fontSize: '1.1rem', color: 'var(--emerald-accent)', fontFamily: 'var(--font-mono)' }}>Simulated Interactive Training</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '6px', lineHeight: '1.5' }}>
                    Controlled browser-side sandboxes for SQL Injection, XSS, and Reconnaissance. Safe, immediate feedback with zero server hazards.
                  </p>
                </div>

                <div style={{ background: 'rgba(100, 116, 139, 0.08)', border: '1px solid var(--border-subtle)', padding: '20px', borderRadius: '4px', opacity: 0.85 }}>
                  <span className="badge badge-muted" style={{ marginBottom: '8px' }}>FUTURE // PHASE 4 ROADMAP</span>
                  <h3 style={{ fontSize: '1.1rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Isolated Live Cyber Range</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '6px', lineHeight: '1.5' }}>
                    Docker-provisioned vulnerable machines (Juice Shop / DVWA), CTFd challenge scoring engine, and live network routing.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 04: YOUR PROGRESS */}
          {currentStep === 4 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className="badge badge-cyan">SECTOR 03 // METRICS</span>
                <h2 style={{ fontSize: '1.6rem', fontFamily: 'var(--font-mono)' }}>YOUR PROGRESS</h2>
              </div>

              <div className="dialogue-box">
                &quot;Every mission contributes to your learning progression. Track your combat readiness across 5 primary cybersecurity vectors.&quot;
                <span className="typewriter-cursor" />
              </div>

              <div className="grid grid-cols-4" style={{ marginTop: '8px' }}>
                <div style={{ background: 'rgba(10, 15, 26, 0.8)', border: '1px solid var(--border-subtle)', padding: '14px', borderRadius: '4px', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>TOTAL XP</span>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--cyan-primary)', fontFamily: 'var(--font-mono)' }}>0 / 300</div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--emerald-accent)' }}>+100 XP / Mission</span>
                </div>
                <div style={{ background: 'rgba(10, 15, 26, 0.8)', border: '1px solid var(--border-subtle)', padding: '14px', borderRadius: '4px', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>CADET LEVEL</span>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', marginTop: '6px' }}>LEVEL 1</div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Cadet Initiate</span>
                </div>
                <div style={{ background: 'rgba(10, 15, 26, 0.8)', border: '1px solid var(--border-subtle)', padding: '14px', borderRadius: '4px', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>ACTIVE MISSIONS</span>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--purple-cosmic)', fontFamily: 'var(--font-mono)' }}>3</div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--cyan-primary)' }}>Playable Now</span>
                </div>
                <div style={{ background: 'rgba(10, 15, 26, 0.8)', border: '1px solid var(--border-subtle)', padding: '14px', borderRadius: '4px', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>SKILL RADAR</span>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--amber-warning)', fontFamily: 'var(--font-mono)', marginTop: '6px' }}>5 VECTORS</div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Offense & Defense</span>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 05: LEARNING PARTNER */}
          {currentStep === 5 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className="badge badge-purple">ROADMAP // PHASE 5–7</span>
                <h2 style={{ fontSize: '1.6rem', fontFamily: 'var(--font-mono)' }}>YOUR LEARNING PARTNER IS COMING</h2>
              </div>

              <div className="dialogue-box">
                &quot;Aegis is designed to learn from how you approach cybersecurity challenges — not only whether you complete them.&quot;
                <span className="typewriter-cursor" />
              </div>

              {/* Pipeline Diagram */}
              <div style={{
                background: 'rgba(4, 7, 15, 0.9)',
                border: '1px solid rgba(168, 85, 247, 0.3)',
                padding: '20px',
                borderRadius: '4px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem'
              }}>
                <div style={{ color: 'var(--purple-cosmic)', fontWeight: 700, marginBottom: '12px' }}>
                  // TARGET ADAPTIVE LEARNING PIPELINE:
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ color: 'var(--cyan-primary)', background: 'rgba(0, 240, 255, 0.1)', padding: '6px 10px', borderRadius: '3px' }}>YOUR ACTIONS</span>
                  <span>→</span>
                  <span style={{ color: 'var(--text-primary)', background: 'rgba(255, 255, 255, 0.05)', padding: '6px 10px', borderRadius: '3px' }}>TELEMETRY</span>
                  <span>→</span>
                  <span style={{ color: 'var(--text-primary)', background: 'rgba(255, 255, 255, 0.05)', padding: '6px 10px', borderRadius: '3px' }}>BEHAVIORAL ANALYSIS</span>
                  <span>→</span>
                  <span style={{ color: 'var(--purple-cosmic)', background: 'rgba(168, 85, 247, 0.1)', padding: '6px 10px', borderRadius: '3px' }}>CYBER TWIN</span>
                  <span>→</span>
                  <span style={{ color: 'var(--emerald-accent)', background: 'rgba(16, 185, 129, 0.1)', padding: '6px 10px', borderRadius: '3px' }}>ADAPTIVE COACHING</span>
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '12px' }}>
                  * Current Review 1 build runs client-side telemetry modeling; persistent ML & Cyber Twin are scheduled for future phases.
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 06: TEAM OPERATIONS */}
          {currentStep === 6 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className="badge badge-amber">ROADMAP // PHASE 8</span>
                <h2 style={{ fontSize: '1.6rem', fontFamily: 'var(--font-mono)' }}>TEAM OPERATIONS</h2>
              </div>

              <div className="dialogue-box">
                &quot;Eventually, you won't train alone. Cyber warfare is a full-spectrum team effort.&quot;
                <span className="typewriter-cursor" />
              </div>

              <div className="grid grid-cols-4" style={{ marginTop: '8px' }}>
                <div style={{ background: 'rgba(244, 63, 94, 0.06)', border: '1px solid rgba(244, 63, 94, 0.25)', padding: '14px', borderRadius: '4px' }}>
                  <div style={{ color: 'var(--rose-danger)', fontWeight: 700, fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>RED TEAM</div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Offensive Operations & Exploitation</div>
                  <span className="badge badge-muted" style={{ fontSize: '0.62rem', marginTop: '8px' }}><LockIcon size={10} /> PHASE 8</span>
                </div>
                <div style={{ background: 'rgba(56, 189, 248, 0.06)', border: '1px solid rgba(56, 189, 248, 0.25)', padding: '14px', borderRadius: '4px' }}>
                  <div style={{ color: 'var(--cyan-primary)', fontWeight: 700, fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>BLUE TEAM</div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Defensive Hardening & Monitoring</div>
                  <span className="badge badge-muted" style={{ fontSize: '0.62rem', marginTop: '8px' }}><LockIcon size={10} /> PHASE 8</span>
                </div>
                <div style={{ background: 'rgba(168, 85, 247, 0.06)', border: '1px solid rgba(168, 85, 247, 0.25)', padding: '14px', borderRadius: '4px' }}>
                  <div style={{ color: 'var(--purple-cosmic)', fontWeight: 700, fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>PURPLE TEAM</div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Adversary Simulation & Collaboration</div>
                  <span className="badge badge-muted" style={{ fontSize: '0.62rem', marginTop: '8px' }}><LockIcon size={10} /> PHASE 8</span>
                </div>
                <div style={{ background: 'rgba(245, 158, 11, 0.06)', border: '1px solid rgba(245, 158, 11, 0.25)', padding: '14px', borderRadius: '4px' }}>
                  <div style={{ color: 'var(--amber-warning)', fontWeight: 700, fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>WHITE TEAM</div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Range Control & Rules Oversight</div>
                  <span className="badge badge-muted" style={{ fontSize: '0.62rem', marginTop: '8px' }}><LockIcon size={10} /> PHASE 8</span>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 07: ENTER THE RANGE */}
          {currentStep === 7 && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '20px' }}>
              <span className="badge badge-emerald">
                &gt;&gt; MISSION READY
              </span>
              <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                ENTER THE RANGE
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '520px' }}>
                Your first mission is waiting. Analyze the target portal, uncover input flaws, and bypass administrative controls.
              </p>

              <div style={{
                background: 'rgba(0, 240, 255, 0.05)',
                border: '1px solid var(--cyan-primary)',
                padding: '20px 32px',
                borderRadius: '6px',
                maxWidth: '460px',
                width: '100%',
                boxShadow: 'var(--cyan-glow)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--cyan-primary)' }}>
                  <span>MISSION 01</span>
                  <span>+100 XP</span>
                </div>
                <h3 style={{ fontSize: '1.3rem', color: 'var(--text-primary)', margin: '6px 0' }}>
                  BREAK THE GATE
                </h3>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                  <span className="badge badge-purple" style={{ fontSize: '0.68rem' }}>SQL Injection</span>
                  <span className="badge badge-emerald" style={{ fontSize: '0.68rem' }}>Beginner</span>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Bottom Navigation Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid var(--border-subtle)',
          paddingTop: '18px'
        }}>
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handlePrev}
              className="btn btn-secondary"
            >
              ← Back
            </button>
          ) : (
            <div />
          )}

          {/* Step Dots */}
          <div style={{ display: 'flex', gap: '6px' }}>
            {Array.from({ length: totalSteps }).map((_, idx) => (
              <div
                key={idx}
                style={{
                  width: idx + 1 === currentStep ? '20px' : '8px',
                  height: '8px',
                  borderRadius: '4px',
                  backgroundColor: idx + 1 === currentStep ? 'var(--cyan-primary)' : 'rgba(255,255,255,0.15)',
                  transition: 'all 0.2s ease'
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="btn btn-primary"
            style={{ padding: '12px 24px' }}
          >
            {currentStep === 1 && 'BEGIN BRIEFING →'}
            {currentStep > 1 && currentStep < totalSteps && 'CONTINUE →'}
            {currentStep === totalSteps && 'ENTER AEGIS RANGE →'}
          </button>
        </div>
      </div>
    </div>
  );
};
