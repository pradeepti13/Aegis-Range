import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const DEFAULT_USER = {
  callsign: 'ApexOperator',
  email: 'operator@aegis.range',
  rank: 'Level 1 Cyber Cadet',
  role: 'Ethical Hacker Trainee',
  score: 0,
  completedChallenges: [],
  skills: {
    reconnaissance: 0,
    enumeration: 0,
    exploitation: 0,
    defense: 0,
    efficiency: 0
  },
  joinedDate: '2026-09-18'
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('aegis_auth_user');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_USER,
          ...parsed,
          skills: { ...DEFAULT_USER.skills, ...(parsed.skills || {}) }
        };
      }
      return DEFAULT_USER;
    } catch {
      return DEFAULT_USER;
    }
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      const saved = localStorage.getItem('aegis_auth_status');
      return saved ? JSON.parse(saved) : true; // default logged in for demo
    } catch {
      return true;
    }
  });

  const [isOnboardingCompleted, setIsOnboardingCompleted] = useState(() => {
    try {
      return localStorage.getItem('aegis_onboarding_completed') === 'true';
    } catch {
      return false;
    }
  });

  const [telemetryEvents, setTelemetryEvents] = useState(() => {
    try {
      const saved = localStorage.getItem('aegis_telemetry_events');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('aegis_auth_user', JSON.stringify(user));
      localStorage.setItem('aegis_auth_status', JSON.stringify(isAuthenticated));
      localStorage.setItem('aegis_telemetry_events', JSON.stringify(telemetryEvents));
      localStorage.setItem('aegis_onboarding_completed', String(isOnboardingCompleted));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  }, [user, isAuthenticated, telemetryEvents, isOnboardingCompleted]);

  const login = (callsign, email = '') => {
    const newUser = {
      ...DEFAULT_USER,
      callsign: callsign || 'ApexOperator',
      email: email || `${(callsign || 'operator').toLowerCase()}@aegis.range`
    };
    setUser(newUser);
    setIsAuthenticated(true);
    logEvent('AUTH_LOGIN', 'SYSTEM', 'LOGIN_01', 'OPERATOR_AUTHENTICATED', { callsign: newUser.callsign });
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
    logEvent('AUTH_LOGOUT', 'SYSTEM', 'LOGOUT_01', 'OPERATOR_DISCONNECTED', {});
  };

  const completeOnboarding = () => {
    setIsOnboardingCompleted(true);
    localStorage.setItem('aegis_onboarding_completed', 'true');
    logEvent('ONBOARDING_COMPLETE', 'ONBOARDING', 'STEP_FINAL', 'COMPLETED_ONBOARDING', {});
  };

  // Structured event model for future telemetry pipeline (Section 15 & 18)
  const logEvent = (eventType, missionId, stepId, action, metadata = {}) => {
    const event = {
      id: `evt-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      eventType,
      missionId,
      stepId,
      timestamp: new Date().toISOString(),
      action,
      metadata
    };
    setTelemetryEvents(prev => [...prev.slice(-99), event]); // keep last 100 in memory
  };

  const addScore = (points, challengeId, skillUpdates = {}) => {
    setUser(prev => {
      if (prev.completedChallenges.includes(challengeId)) return prev;

      // Update skills based on challenge domain
      const newSkills = { ...prev.skills };
      if (skillUpdates && Object.keys(skillUpdates).length > 0) {
        Object.entries(skillUpdates).forEach(([skill, val]) => {
          if (typeof newSkills[skill] === 'number') {
            newSkills[skill] = Math.min(6, newSkills[skill] + val);
          }
        });
      } else {
        // Defaults based on ID
        if (challengeId === 'SQL-001') {
          newSkills.exploitation = Math.min(6, newSkills.exploitation + 2);
          newSkills.efficiency = Math.min(6, newSkills.efficiency + 1);
        } else if (challengeId === 'XSS-001') {
          newSkills.exploitation = Math.min(6, newSkills.exploitation + 1);
          newSkills.defense = Math.min(6, newSkills.defense + 2);
        } else if (challengeId === 'RECON-001') {
          newSkills.reconnaissance = Math.min(6, newSkills.reconnaissance + 2);
          newSkills.enumeration = Math.min(6, newSkills.enumeration + 2);
        }
      }

      const newScore = prev.score + points;
      let newRank = prev.rank;
      if (newScore >= 300) newRank = 'Specialist Cyber Operative';
      else if (newScore >= 200) newRank = 'Senior Cyber Vanguard';
      else if (newScore >= 100) newRank = 'Level 2 Red Cadet';

      logEvent('CHALLENGE_COMPLETE', challengeId, 'FINAL_SOLVE', 'AWARD_XP', {
        pointsAwarded: points,
        totalScore: newScore,
        skillsUpdated: newSkills
      });

      return {
        ...prev,
        score: newScore,
        rank: newRank,
        completedChallenges: [...prev.completedChallenges, challengeId],
        skills: newSkills
      };
    });
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated, 
      isOnboardingCompleted,
      completeOnboarding,
      login, 
      logout, 
      addScore,
      logEvent,
      telemetryEvents
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
