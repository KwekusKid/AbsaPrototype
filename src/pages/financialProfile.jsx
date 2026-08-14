import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../pagesCss/financialProfile.css';
import { useUser } from '../context/userContext';

const METROS = [
  { name: 'Buffalo City Metropolitan', province: 'Eastern Cape' },
  { name: 'City of Cape Town Metropolitan', province: 'Western Cape' },
  { name: 'City of Ekurhuleni Metropolitan', province: 'Gauteng' },
  { name: 'City of Johannesburg Metropolitan', province: 'Gauteng' },
  { name: 'City of Tshwane Metropolitan', province: 'Gauteng' },
  { name: 'eThekwini Metropolitan', province: 'KwaZulu-Natal' },
  { name: 'Mangaung Metropolitan', province: 'Free State' },
  { name: 'Nelson Mandela Bay Metropolitan', province: 'Eastern Cape' },
];

const OCCUPATIONS = ['Tech', 'Finance', 'Law', 'Medicine', 'Culture'];

const DEBT_FEELINGS = [
  { value: 'good',    label: 'Good',    sub: 'I feel in control of my debt situation.' },
  { value: 'average', label: 'Average', sub: 'I feel my debt situation is manageable.' },
  { value: 'bad',     label: 'Bad',     sub: 'I feel overwhelmed by my debt situation.' },
];

const FinancialProfile = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUsername, setFinancialProfile, login } = useUser();

  const [localUsername, setLocalUsername] = useState('');
  const [metro, setMetro] = useState('');
  const [occupation, setOccupation] = useState('');
  const [propertyStatus, setPropertyStatus] = useState('');
  const [monthlyRent, setMonthlyRent] = useState('');
  const [hasMortgage, setHasMortgage] = useState('');
  const [mortgageAmount, setMortgageAmount] = useState('');
  const [debtFeeling, setDebtFeeling] = useState('');
  const [takeHomePayMin, setTakeHomePayMin] = useState('');
  const [takeHomePayMax, setTakeHomePayMax] = useState('');
  const [monthlyDebtPaymentMin, setMonthlyDebtPaymentMin] = useState('');
  const [monthlyDebtPaymentMax, setMonthlyDebtPaymentMax] = useState('');

  const handleProfileSubmit = (e) => {
    e.preventDefault();

    const sanitizedUsername = localUsername.trim();
    if (sanitizedUsername) {
      login(sanitizedUsername);
    }

    const pendingUser = localStorage.getItem('pendingUser');
    if (pendingUser) {
      localStorage.removeItem('pendingUser');
    }

    const selectedPriority = location.state?.financialPriority || localStorage.getItem('financialPriority');
    if (selectedPriority) {
      localStorage.setItem('financialPriority', selectedPriority);
    }

    setFinancialProfile({
      metro,
      occupation,
      propertyStatus,
      monthlyRent: propertyStatus === 'rent' ? Number(monthlyRent) : null,
      hasMortgage: propertyStatus === 'own' ? hasMortgage : null,
      mortgageAmount: propertyStatus === 'own' && hasMortgage === 'yes' ? Number(mortgageAmount) : null,
      debtFeeling,
      takeHomePay: {
        min: Number(takeHomePayMin),
        max: Number(takeHomePayMax),
      },
      monthlyDebtPayment: {
        min: Number(monthlyDebtPaymentMin),
        max: Number(monthlyDebtPaymentMax),
      },
      financialPriority: selectedPriority,
      priority: selectedPriority,
    });

    navigate('/home');
  };

  return (
    <div className="financial-profile-page">
      <div className="financial-profile-card">
        <div className="profile-header">
          <h1>Financial Profile</h1>
          <p>Tell us about your situation so we can tailor the experience to you.</p>
        </div>

        <form className="profile-form" onSubmit={handleProfileSubmit}>

          {/* ── Metro ── */}
          <div className="form-group">
            <label htmlFor="metro">Your metro</label>
            <p>Choose the metro area you live in.</p>
            <select id="metro" value={metro} onChange={(e) => setMetro(e.target.value)} required>
              <option value="" disabled>Select your metro...</option>
              {METROS.map(m => (
                <option key={m.name} value={m.name}>{m.name} — {m.province}</option>
              ))}
            </select>
          </div>

          {/* ── Occupation ── */}
          <div className="form-group">
            <label htmlFor="occupation">Occupation Field</label>
            <p>Choose the field you work in.</p>
            <select id="occupation" value={occupation} onChange={(e) => setOccupation(e.target.value)} required>
              <option value="" disabled>Select your field...</option>
              {OCCUPATIONS.map(o => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </div>

          {/* ── Property status ── */}
          <div className="form-group">
            <label>Property status</label>
            <div className="radio-group">
              {[
                { value: 'none', label: 'I do not own a property' },
                { value: 'rent', label: 'I rent my property' },
                { value: 'own',  label: 'I own my property' },
              ].map(opt => (
                <label key={opt.value} className="radio-option">
                  <input
                    type="radio"
                    name="propertyStatus"
                    value={opt.value}
                    checked={propertyStatus === opt.value}
                    onChange={() => {
                      setPropertyStatus(opt.value);
                      setMonthlyRent('');
                      setHasMortgage('');
                      setMortgageAmount('');
                    }}
                  />
                  <span className="radio-label">{opt.label}</span>
                </label>
              ))}
            </div>

            {propertyStatus === 'rent' && (
              <div className="form-expansion">
                <label htmlFor="monthlyRent">Monthly rent amount (ZAR)</label>
                <input
                  id="monthlyRent"
                  type="number"
                  min="0"
                  value={monthlyRent}
                  onChange={(e) => setMonthlyRent(e.target.value)}
                  placeholder="e.g. 8500"
                  required
                />
              </div>
            )}

            {propertyStatus === 'own' && (
              <div className="form-expansion">
                <label>Do you have a bond / mortgage?</label>
                <div className="radio-group">
                  {[{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }].map(opt => (
                    <label key={opt.value} className="radio-option">
                      <input
                        type="radio"
                        name="hasMortgage"
                        value={opt.value}
                        checked={hasMortgage === opt.value}
                        onChange={() => { setHasMortgage(opt.value); setMortgageAmount(''); }}
                      />
                      <span className="radio-label">{opt.label}</span>
                    </label>
                  ))}
                </div>
                {hasMortgage === 'yes' && (
                  <div className="form-expansion">
                    <label htmlFor="mortgageAmount">Monthly bond repayment (ZAR)</label>
                    <input
                      id="mortgageAmount"
                      type="number"
                      min="0"
                      value={mortgageAmount}
                      onChange={(e) => setMortgageAmount(e.target.value)}
                      placeholder="e.g. 12000"
                      required
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ── Debt breakdown ── */}
          <div className="form-section-divider">
            <span>Debt Breakdown</span>
          </div>

          <div className="form-group">
            <label>How do you feel about your current debt situation?</label>
            <div className="debt-feeling-group">
              {DEBT_FEELINGS.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  className={`debt-feeling-btn ${debtFeeling === opt.value ? 'selected' : ''}`}
                  onClick={() => setDebtFeeling(opt.value)}
                >
                  <span className="debt-feeling-label">{opt.label}</span>
                  <span className="debt-feeling-sub">{opt.sub}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <div className="group-header">
              <label>Total monthly take-home pay range (ZAR)</label>
              <span className="group-subtitle">After tax and medical aid(If applicable)</span>
            </div>
            <div className="range-row">
              <input
                id="takeHomePayMin"
                type="number"
                min="0"
                value={takeHomePayMin}
                onChange={(e) => setTakeHomePayMin(e.target.value)}
                placeholder="Min"
                required
              />
              <input
                id="takeHomePayMax"
                type="number"
                min="0"
                value={takeHomePayMax}
                onChange={(e) => setTakeHomePayMax(e.target.value)}
                placeholder="Max"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <div className="group-header">
              <label>Total monthly debt payment range (ZAR)</label>
              <span className="group-subtitle">Combined total across all debt</span>
            </div>
            <div className="range-row">
              <input
                id="monthlyDebtPaymentMin"
                type="number"
                min="0"
                value={monthlyDebtPaymentMin}
                onChange={(e) => setMonthlyDebtPaymentMin(e.target.value)}
                placeholder="Min"
                required
              />
              <input
                id="monthlyDebtPaymentMax"
                type="number"
                min="0"
                value={monthlyDebtPaymentMax}
                onChange={(e) => setMonthlyDebtPaymentMax(e.target.value)}
                placeholder="Max"
                required
              />
            </div>
          </div>

          {/* ── Username ── */}
          <div className="form-section-divider">
            <span>Almost done</span>
          </div>

          <div className="form-group">
            <div className="group-header">
              <label htmlFor="username">Choose a username</label>
              <span className="group-subtitle">This will appear across your dashboard throughout the app.</span>
            </div>
            <input
              id="username"
              type="text"
              value={localUsername}
              onChange={(e) => setLocalUsername(e.target.value)}
              placeholder="e.g. alex_saves"
              required
              minLength={2}
              maxLength={24}
            />
          </div>

          <button type="submit" className="primary-button">
            Save profile and go to dashboard
          </button>
        </form>
      </div>
    </div>
  );
};

export default FinancialProfile;