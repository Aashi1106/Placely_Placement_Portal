import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Universe from './components/Universe';
import ExploreChallenges from './components/ExploreChallenges';
import BossBattle from './components/BossBattle';
import EscapeRoom from './components/EscapeRoom';
import Duel from './components/Duel';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Dashboard from './pages/Dashboard';
import CompanyExplorer from './pages/CompanyExplorer';
import Aptitude from './pages/Aptitude';
import CompanyChallenge from './pages/CompanyChallenge';
import CodingArena from './pages/CodingArena';

import './App.css';

function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Universe />
      <ExploreChallenges />
      <Features />
      <Testimonials />
      <Footer />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Protected routes: only open after Login or Sign Up */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/companies"
            element={
              <ProtectedRoute>
                <CompanyExplorer />
              </ProtectedRoute>
            }
          />

          <Route path="/aptitude" element={<Aptitude />} />
          <Route path="/coding" element={<CodingArena />} />
          <Route path="/company-challenge/:company" element={<CompanyChallenge />} />

          <Route
            path="/boss-battle"
            element={
              <>
                <Navbar />
                <BossBattle />
                <Footer />
              </>
            }
          />

          <Route
            path="/escape-room"
            element={
              <>
                <Navbar />
                <EscapeRoom />
                <Footer />
              </>
            }
          />

          <Route
            path="/duel"
            element={
              <>
                <Navbar />
                <Duel />
                <Footer />
              </>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
