import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PlatformLayout } from './layout/PlatformLayout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { SoloMode } from './pages/SoloMode';
import { Onboarding } from './pages/Onboarding';
import { LearningPath } from './pages/LearningPath';
import { CyberRange } from './pages/CyberRange';
import { TeamOps } from './pages/TeamOps';
import { MissionHost } from '../features/missions/MissionHost';
import Challenge from '../features/challenge';
import './styles/platform.css';

// Exact Phase 3 Challenge Container for /challenge route preservation
const ChallengeContainer = () => {
  const { addScore } = useAuth();
  const navigate = useNavigate();

  const handleScoreUpdate = (points) => {
    if (points > 0) {
      addScore(points, 'SQL-001', { exploitation: 2, efficiency: 1 });
    }
  };

  const handleComplete = (payload) => {
    if (payload?.scoreAwarded > 0) {
      addScore(payload.scoreAwarded, payload.challengeId || 'SQL-001', { exploitation: 2, efficiency: 1 });
    }
  };

  const handleReturn = (e) => {
    if (e?.target?.textContent?.includes('Dashboard')) {
      navigate('/dashboard');
    } else {
      navigate('/solo');
    }
  };

  return (
    <Challenge
      onScoreUpdate={handleScoreUpdate}
      onComplete={handleComplete}
      onReturn={handleReturn}
    />
  );
};

// Route protection component with first-login onboarding check (Section 3)
const ProtectedRoute = ({ children, allowOnboarding = false }) => {
  const { isAuthenticated, isOnboardingCompleted } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If first login and onboarding is not completed, redirect to /onboarding
  if (!allowOnboarding && !isOnboardingCompleted) {
    return <Navigate to="/onboarding" replace />;
  }

  return children;
};

export const PlatformApp = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Authentication Route */}
          <Route path="/login" element={<Login />} />

          {/* First-Login Briefing / Onboarding */}
          <Route 
            path="/onboarding" 
            element={
              <ProtectedRoute allowOnboarding={true}>
                <Onboarding />
              </ProtectedRoute>
            } 
          />

          {/* Authenticated Platform Shell Routes */}
          <Route element={<PlatformLayout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/learning" 
              element={
                <ProtectedRoute>
                  <LearningPath />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/range" 
              element={
                <ProtectedRoute>
                  <CyberRange />
                </ProtectedRoute>
              } 
            />

            <Route 
              path="/solo" 
              element={
                <ProtectedRoute>
                  <SoloMode />
                </ProtectedRoute>
              } 
            />

            <Route 
              path="/team-ops" 
              element={
                <ProtectedRoute>
                  <TeamOps />
                </ProtectedRoute>
              } 
            />

            {/* Reusable Data-Driven Mission Host Route */}
            <Route 
              path="/missions/:missionId" 
              element={
                <ProtectedRoute>
                  <MissionHost />
                </ProtectedRoute>
              } 
            />

            {/* Preserved Review 1 Integration Route */}
            <Route 
              path="/challenge" 
              element={
                <ProtectedRoute>
                  <ChallengeContainer />
                </ProtectedRoute>
              } 
            />
          </Route>

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default PlatformApp;
