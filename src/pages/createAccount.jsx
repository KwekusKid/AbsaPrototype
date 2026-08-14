import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../pagesCss/createAccount.css';
import ABSALogo from "../images/AbsaLogo.png";

const CreateAccount = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) { setError('Please enter your email.'); return; }
    if (!password.trim() || password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const existingEmail = localStorage.getItem('userEmail');
    if (existingEmail && existingEmail === email.trim().toLowerCase()) {
      setError('An account with this email already exists. Please sign in.');
      return;
    }

    const derivedUsername = email.split('@')[0];

    localStorage.setItem('userEmail', email.trim().toLowerCase());
    localStorage.setItem('pendingUser', derivedUsername);

    // Flag this as a brand new account — home.jsx reads this once
    // to show the hero section, then clears it so it never shows again
   // localStorage.setItem('isNewUser', 'true');

    navigate('/financialPriority');
  };

  return (
    <div className="create-account-page">
      <div className="create-account-center">

        <div className="create-account-logo">
          <img src={ABSALogo} alt="ABSA" />
        </div>

        <h1 className="create-account-app-title">NextGen Wealth Studio</h1>

        <div className="create-account-card">
          <h2 className="create-account-heading">Create an account</h2>

          <div className="create-account-form-group">
            <label htmlFor="ca-email">Email</label>
            <input
              id="ca-email"
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              placeholder="you@example.com"
            />
          </div>

          <div className="create-account-form-group">
            <label htmlFor="ca-password">Create a password</label>
            <div className="password-input-wrap">
              <input
                id="ca-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                placeholder="At least 6 characters"
              />
              <button
                type="button"
                className="password-reveal-btn"
                onClick={() => setShowPassword(prev => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {error && <p className="create-account-error">{error}</p>}

          <button className="create-account-btn" onClick={handleSubmit}>
            Create Account
          </button>
        </div>

        <p className="create-account-signin" onClick={() => navigate('/sign-in')}>
          Already have an account? Sign in
        </p>

      </div>
    </div>
  );
};

export default CreateAccount;