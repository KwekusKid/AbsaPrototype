import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/home';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import About from './pages/about';

import SimulationOverview from './pages/simulationOverview';
import SimulationDetailed from './pages/simulationDetailed';
import FinancialProfile from './pages/financialProfile';
import FinancialPriority from './pages/financialPriority';
import SignIn from './pages/signIn';
import CreateAccount from './pages/createAccount';
import FinancialJournal from "./pages/financialJournal";
import DebtPage from "./pages/debtPage";
import TrackDetails from "./pages/trackDetails";
import StrategyOverview from './pages/strategyOverview';

import { UserProvider, useUser } from './context/userContext';

// ── Redirects to /sign-in if not logged in ──
const ProtectedRoute = ({ children }) => {
  const { username } = useUser();
  if (!username) return <Navigate to="/sign-in" replace />;
  return children;
};

// ── Allows access during onboarding (pendingUser set) OR when already logged in ──
// financialPriority and financialProfile sit between create-account and login(),
// so neither ProtectedRoute (needs username) nor AuthRoute (redirects if username)
// is appropriate. This guard only requires that account creation has started.
const OnboardingRoute = ({ children }) => {
  const { username } = useUser();
  const hasPendingUser = !!localStorage.getItem('pendingUser');
  if (!username && !hasPendingUser) return <Navigate to="/sign-in" replace />;
  return children;
};

// ── Redirects logged-in users away from auth pages ──
// Prevents a logged-in user from landing back on /sign-in
const AuthRoute = ({ children }) => {
  const { username } = useUser();
  if (username) return <Navigate to="/home" replace />;
  return children;
};

// ── Header — only shown on protected pages when logged in ──
const AppShell = ({ children }) => {
  const { username } = useUser();
  const location = useLocation();
  const authRoutes = ['/sign-in', '/create-account', '/financialProfile', '/'];
  const isAuthPage = authRoutes.includes(location.pathname);

  return (
    <>
      {!isAuthPage && username && <Navbar />}
      {children}
    </>
  );
};

// ── Inner app ──
function AppInner() {
  const { username } = useUser();

  return (
    <>
      <AppShell>
        <main className="page-content">
          <Routes>
            {/* Auth routes — redirect home if already logged in */}
            <Route path="/" element={<AuthRoute><SignIn /></AuthRoute>} />
            <Route path="/sign-in" element={<AuthRoute><SignIn /></AuthRoute>} />
            <Route path="/create-account" element={<AuthRoute><CreateAccount /></AuthRoute>} />

            {/* Onboarding routes — accessible with a pendingUser (pre-login) or when already logged in */}
            <Route path="/financialPriority" element={<OnboardingRoute><FinancialPriority /></OnboardingRoute>} />
            <Route path="/financialProfile" element={<OnboardingRoute><FinancialProfile /></OnboardingRoute>} />

            {/* Protected routes — require login */}
            <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
            <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
            <Route path="/simulationOverview" element={<ProtectedRoute><SimulationOverview /></ProtectedRoute>} />
            <Route path="/simulation/:simulationId" element={<ProtectedRoute><SimulationDetailed /></ProtectedRoute>} />
            <Route path="/strategyOverview" element={<ProtectedRoute><StrategyOverview /></ProtectedRoute>} />
            <Route path="/financialJournal" element={<ProtectedRoute><FinancialJournal /></ProtectedRoute>} />
            <Route path="/debtPage" element={<ProtectedRoute><DebtPage /></ProtectedRoute>} />
            <Route path="/track/:trackId" element={<ProtectedRoute><TrackDetails /></ProtectedRoute>} />

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/sign-in" replace />} />
          </Routes>
        </main>
      </AppShell>
    </>
  );
}

function App() {
  return (
    <UserProvider>
      <Router>
        <AppInner />
      </Router>
    </UserProvider>
  );
}

export default App;