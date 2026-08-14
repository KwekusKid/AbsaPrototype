import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../pagesCss/signIn.css';
import ABSALogo from "../images/AbsaLogo.png";
import ABSABackground from "../images/ABSABackground.jpg";
import { useUser } from '../context/userContext';

const SignIn = () => {
  const navigate = useNavigate();
  const { login, logout } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // Clear any stale session when landing on sign-in
  useEffect(() => {
    logout();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) { setError('Please enter your email.'); return; }
    if (!password.trim()) { setError('Please enter your password.'); return; }

    const storedEmail = localStorage.getItem('userEmail');
    if (!storedEmail) { setError('No account found. Please create an account.'); return; }

    if (storedEmail !== email.trim().toLowerCase()) {
      setError('Email not found.');
      return;
    }

    const storedUsername = localStorage.getItem('username') || email.split('@')[0];
    login(storedUsername);
    navigate('/home');
  };

  return (
    <div className="si-shell">

      {/* ── LEFT — image panel ── */}
      <div
        className="si-image-panel"
        style={{ backgroundImage: `url(${ABSABackground})` }}
      >
        {/* Transparent overlay */}
        <div className="si-image-overlay" />

        {/* Content sitting on top of overlay — centred */}
        <div className="si-image-content">
          <h1 className="si-panel-title">NextGen Wealth Studio</h1>
          <p className="si-panel-subtitle">First five years</p>
        </div>
      </div>

      {/* ── RIGHT — form panel ── */}
      <div className="si-form-panel">
        <div className="si-form-inner">

          <div className="si-form-header">
            <img src={ABSALogo} alt="ABSA" className="si-panel-logo" />
            <h2 className="si-welcome">Welcome</h2>
            <p className="si-form-subtitle">Please enter your details</p>
          </div>

          <div className="si-form-group">
            <label htmlFor="si-email">Email</label>
            <input
              id="si-email"
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              placeholder="you@example.com"
            />
          </div>

          <div className="si-form-group">
            <label htmlFor="si-password">Password</label>
            <div className="si-password-wrap">
              <input
                id="si-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                placeholder="Your password"
              />
              <button
                type="button"
                className="si-reveal-btn"
                onClick={() => setShowPassword(prev => !prev)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {error && <p className="si-error">{error}</p>}

          <button className="si-submit-btn" onClick={handleSubmit}>
            Sign in
          </button>

          <p className="si-create-link" onClick={() => navigate('/create-account')}>
            Don't have an account? <span>Create one</span>
          </p>

        </div>
      </div>

    </div>
  );
};

export default SignIn;