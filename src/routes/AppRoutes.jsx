import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAppContext } from '../context/AppContext';
import AthleteDashboard from '../pages/athlete/Dashboard';
import AthleteProfile from '../pages/athlete/Profile';
import AthleteUploadVideo from '../pages/athlete/UploadVideo';
import AthleteVerification from '../pages/athlete/Verification';
import AthleteGoals from '../pages/athlete/DailyGoals';
import AthleteCertificates from '../pages/athlete/Certificates';
import AthleteLeaderboard from '../pages/athlete/Leaderboard';
import CoachVerificationGate from '../pages/coach/VerificationGate';
import CoachDashboard from '../pages/coach/Dashboard';
import CoachAthleteProfile from '../pages/coach/AthleteProfile';
import Feed from '../pages/common/Feed';
import Messaging from '../pages/common/Messaging';
import NotFound from '../pages/common/NotFound';

function RequireAuth({ children }) {
  const { currentUser } = useAppContext();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function RoleRedirect() {
  const { currentUser } = useAppContext();
  if (!currentUser) return <Navigate to="/login" replace />;
  if (currentUser.role === 'coach' && !currentUser.isVerified) {
    return <Navigate to="/app/coach/verification" replace />;
  }
  return <Navigate to={`/app/${currentUser.role}/dashboard`} replace />;
}

function CoachGate({ children }) {
  const { currentUser } = useAppContext();
  if (currentUser?.role === 'coach' && !currentUser.isVerified) {
    return <CoachVerificationGate />;
  }
  return children;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <RequireAuth>
            <DashboardLayout />
          </RequireAuth>
        }
      >
        <Route index element={<RoleRedirect />} />
        <Route path="feed" element={<Feed />} />
        <Route path="messages" element={<Messaging />} />
        <Route path="athlete/dashboard" element={<AthleteDashboard />} />
        <Route path="athlete/profile" element={<AthleteProfile />} />
        <Route path="athlete/upload" element={<AthleteUploadVideo />} />
        <Route path="athlete/verification" element={<AthleteVerification />} />
        <Route path="athlete/goals" element={<AthleteGoals />} />
        <Route path="athlete/certificates" element={<AthleteCertificates />} />
        <Route path="athlete/leaderboard" element={<AthleteLeaderboard />} />
        <Route path="coach/verification" element={<CoachVerificationGate />} />
        <Route
          path="coach/dashboard"
          element={
            <CoachGate>
              <CoachDashboard />
            </CoachGate>
          }
        />
        <Route
          path="coach/athlete/:id"
          element={
            <CoachGate>
              <CoachAthleteProfile />
            </CoachGate>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
