import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { tracks } from '../components/tracks';
import '../pagesCss/home.css';
import { useUser, userKey } from '../context/userContext';
import HeroImage from '../images/HeroSection.png';

// ── Tiny pie chart ────────────────────────────────────────────────────────────
const PieChart = ({ slices }) => {
  const size = 120;
  const cx = size / 2;
  const cy = size / 2;
  const r = 46;
  const total = slices.reduce((s, d) => s + d.value, 0);
  if (total === 0) {
    return (
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#2a2a3a" strokeWidth="22" />
        <text x={cx} y={cy + 5} textAnchor="middle" fontSize="10" fill="#555">No data</text>
      </svg>
    );
  }
  let cursor = -Math.PI / 2;
  const paths = slices.map((slice) => {
    const angle = (slice.value / total) * 2 * Math.PI;
    const x1 = cx + r * Math.cos(cursor);
    const y1 = cy + r * Math.sin(cursor);
    cursor += angle;
    const x2 = cx + r * Math.cos(cursor);
    const y2 = cy + r * Math.sin(cursor);
    const large = angle > Math.PI ? 1 : 0;
    return { d: `M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${large},1 ${x2},${y2} Z`, color: slice.color };
  });
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {paths.map((p, i) => (
        <path key={i} d={p.d} fill={p.color} stroke="#0d0d14" strokeWidth="2" />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.52} fill="#0d0d14" />
    </svg>
  );
};

// ── Progress bar row ──────────────────────────────────────────────────────────
const BarRow = ({ label, amount, total, color }) => {
  const pct = total > 0 ? Math.round((amount / total) * 100) : 0;
  return (
    <div className="ms-bar-row">
      <div className="ms-bar-meta">
        <span className="ms-bar-label">{label}</span>
        <span className="ms-bar-pct">{pct}%</span>
      </div>
      <div className="ms-bar-track">
        <div className="ms-bar-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
      <span className="ms-bar-amount">R{amount.toLocaleString()}</span>
    </div>
  );
};

const getTrackProgressSummaries = () => {
  return Object.entries(tracks)
    .map(([trackId, track]) => {
      try {
        const stored = localStorage.getItem(`trackProgress_${trackId}`);
        const parsed = stored ? JSON.parse(stored) : { checkedTasks: {}, completedYears: {} };
        const checkedTasks = parsed.checkedTasks || {};
        const completedYears = parsed.completedYears || {};

        let done = 0;
        let total = 0;

        Object.entries(track.years).forEach(([yearKey, yearData]) => {
          yearData.milestones.forEach((milestone) => {
            milestone.tasks.forEach((_, taskIndex) => {
              total += 1;
              const taskKey = `${yearKey}-${milestone.id}-${taskIndex}`;
              if (checkedTasks[taskKey]) done += 1;
            });
          });
        });

        const completedCount = Object.values(completedYears).filter(Boolean).length;
        const hasProgress = done > 0 || completedCount > 0;

        let statusLabel = 'Not started';
        if (hasProgress) {
          const allYearsComplete = completedCount === Object.keys(track.years).length;
          if (allYearsComplete) {
            statusLabel = 'Completed';
          } else if (completedCount > 0) {
            const nextYearKey = Object.keys(track.years).find((key) => !completedYears[key]);
            statusLabel = nextYearKey ? `${track.years[nextYearKey].label} in progress` : 'In progress';
          } else {
            statusLabel = 'Started';
          }
        }

        return {
          title: track.name,
          track: track.name,
          year: track.years.year1?.label || 'Year 1',
          trackId,
          statusLabel,
          hasProgress,
        };
      } catch {
        return null;
      }
    })
    .filter(Boolean)
    .filter((item) => item.hasProgress);
};

const normalizeDebt = (debt) => {
  const totalDebt = Number(debt.totalDebt ?? debt.totalAmount ?? 0);
  const totalPaid = Number(debt.totalPaid ?? debt.paidAmount ?? 0);
  const balance = Number(debt.balance ?? 0);
  const fallbackPaid = totalDebt > 0 ? Math.max(totalDebt - balance, 0) : 0;
  const paid = totalPaid > 0 ? totalPaid : fallbackPaid;
  const total = totalDebt > 0 ? totalDebt : (paid > 0 ? paid + balance : 0);
  const pct = total > 0 ? Math.round((paid / total) * 100) : 0;

  return {
    ...debt,
    normalizedPaid: paid,
    normalizedTotal: total,
    normalizedPct: pct,
  };
};

// ── Main Dashboard ────────────────────────────────────────────────────────────
const Home = () => {
  const { username, financialProfile, isNewUser, clearNewUser } = useUser();
  const [showHero, setShowHero] = useState(isNewUser);

  useEffect(() => {
    if (showHero) {
       window.scrollTo(0, 0);
      clearNewUser();
    }
  }, []);

  const dashboardRef = useRef(null);
  const milestonesRef = useRef(null);

  const scrollToDashboard = () => {
    dashboardRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const [journalEntries, setJournalEntries] = useState(() => {
    try { return JSON.parse(localStorage.getItem(userKey('journalEntries')) || localStorage.getItem('journalEntries') || '[]'); } catch { return []; }
  });
  const [simulationHistory, setSimulationHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem(userKey('simulationHistory')) || localStorage.getItem('simulationHistory') || '[]'); } catch { return []; }
  });
  const [debts, setDebts] = useState(() => {
    try { return JSON.parse(localStorage.getItem(userKey('debts')) || localStorage.getItem('debts') || '[]'); } catch { return []; }
  });
  const [strategyProgressItems, setStrategyProgressItems] = useState(() => getTrackProgressSummaries());

  useEffect(() => {
    const sync = () => {
      try { setJournalEntries(JSON.parse(localStorage.getItem(userKey('journalEntries')) || localStorage.getItem('journalEntries') || '[]')); } catch {}
      try { setSimulationHistory(JSON.parse(localStorage.getItem(userKey('simulationHistory')) || localStorage.getItem('simulationHistory') || '[]')); } catch {}
      try { setDebts(JSON.parse(localStorage.getItem(userKey('debts')) || localStorage.getItem('debts') || '[]')); } catch {}
      setStrategyProgressItems(getTrackProgressSummaries());
    };
    window.addEventListener('focus', sync);
    const interval = setInterval(sync, 1500);
    return () => { window.removeEventListener('focus', sync); clearInterval(interval); };
  }, []);

  const incomeEntries = journalEntries.filter(e => e.type === 'income');
  const totalIncome = incomeEntries.reduce((s, e) => s + e.amount, 0);
  const salaryIncome = incomeEntries.filter(e => e.category === 'salary').reduce((s, e) => s + e.amount, 0);
  const investmentIncome = incomeEntries.filter(e => e.category === 'investment').reduce((s, e) => s + e.amount, 0);
  const giftIncome = incomeEntries.filter(e => e.category === 'gift').reduce((s, e) => s + e.amount, 0);
  const normalizedDebts = debts.map(normalizeDebt);

  const getSimulationTypeLabel = (type) => {
    switch (type) {
      case 'comparison': return 'Comparison';
      case 'calculator': return 'Calculator';
      default: return type ? type.charAt(0).toUpperCase() + type.slice(1) : 'Simulation';
    }
  };

  const DEBT_COLORS = ['#6366f1', '#22d3ee', '#f59e0b', '#10b981', '#f43f5e', '#a78bfa'];

  useEffect(() => {
    const items = milestonesRef.current?.querySelectorAll('.ms-milestone-item');
    items?.forEach((el, i) => {
      el.style.animationDelay = `${0.1 + i * 0.12}s`;
      el.classList.add('ms-rise');
    });
  }, []);

 

  return (
    <div className="ms-page">

      {/* ── Hero Section ── */}
      {showHero && (
        <section className="ms-hero">
          <div className="ms-hero-left">
            <p className="ms-hero-eyebrow">Welcome, {username || 'there'}</p>
            <h1 className="ms-hero-title">
              <span className="ms-hero-brand">ABSA</span> NextGen<br />Wealth Studio
            </h1>
            <p className="ms-hero-body">
              Your personal financial command centre, built to help you understand your money, plan your future, and take control of your wealth one decision at a time.
            </p>
            <button className="ms-hero-btn" onClick={scrollToDashboard}>
              Go to dashboard
            </button>
          </div>
          <div className="ms-hero-right">
            <img src={HeroImage} alt="NextGen Wealth Studio" className="ms-hero-img" />
          </div>
        </section>
      )}

      {/* ── Dashboard ── */}
      <div className="ms-dashboard-section" ref={dashboardRef}>
        <div className="ms-page-title">
          <h1 className="ms-greeting">Hello, {username || 'there'}</h1>
          <p className="ms-subtitle">Moneyshot Dashboard</p>
          {financialProfile && (
            <p className="ms-subtitle">
              Priority: {financialProfile.priority} 
            </p>
          )}
        </div>

        <div className="ms-grid">
          <div className="ms-left-col">
            <div className="ms-panel ms-milestones" ref={milestonesRef}>
              <h2 className="ms-panel-title">Milestones</h2>
              <Link to="/strategyOverview" className="ms-panel-link">Open Strategy Tracks →</Link>
              {strategyProgressItems.length === 0 ? (
                <p className="ms-empty">No strategy tracks started</p>
              ) : (
                strategyProgressItems.map((item) => (
                  <div key={item.trackId} className="ms-milestone-item">
                    <span className="ms-milestone-title">{item.title}</span>
                    <div className="ms-tags">
                      <span className="ms-tag ms-tag-track">{item.track}</span>
                      <span className="ms-tag ms-tag-year">{item.statusLabel}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="ms-panel ms-debts">
              <h2 className="ms-panel-title">Debts</h2>
              <div className="ms-debts-inner">
                <div className="ms-debts-list">
                  {normalizedDebts.length === 0 ? (
                    <p className="ms-empty">No debts recorded.</p>
                  ) : (
                    normalizedDebts.slice(0, 4).map((debt, i) => {
                      const paid = Number(debt.normalizedPaid || 0);
                      const total = Number(debt.normalizedTotal || 0);
                      const pct = Number(debt.normalizedPct || 0);
                      return (
                        <div key={i} className="ms-debt-row">
                          <div className="ms-debt-meta">
                            <span className="ms-debt-name">{debt.name}</span>
                            <span className="ms-debt-pct">{pct}%</span>
                          </div>
                          <div className="ms-bar-track">
                            <div className="ms-bar-fill" style={{ width: `${pct}%`, background: DEBT_COLORS[i % DEBT_COLORS.length] }} />
                          </div>
                          <span className="ms-debt-amounts">R{paid.toLocaleString()} / R{total.toLocaleString()}</span>
                        </div>
                      );
                    })
                  )}
                </div>
                <div className="ms-debts-chart">
                  <PieChart
                    slices={normalizedDebts.map((d, i) => ({
                      label: d.name,
                      value: Number(d.normalizedTotal || 0),
                      color: DEBT_COLORS[i % DEBT_COLORS.length],
                    }))}
                  />
                  <div className="ms-pie-legend">
                    {normalizedDebts.slice(0, 4).map((d, i) => (
                      <div key={i} className="ms-legend-item">
                        <span className="ms-legend-dot" style={{ background: DEBT_COLORS[i % DEBT_COLORS.length] }} />
                        <span className="ms-legend-label">{d.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <Link to="/debtPage" className="ms-panel-link">View Debts →</Link>
            </div>
          </div>

          <div className="ms-panel ms-income">
            <div className="ms-stat-header">
              <span className="ms-big-number">R{totalIncome.toLocaleString()}</span>
              <span className="ms-stat-label">Total income this month</span>
            </div>
            <div className="ms-bars">
              <BarRow label="Salary" amount={salaryIncome} total={totalIncome} color="#6366f1" />
              <BarRow label="Investments" amount={investmentIncome} total={totalIncome} color="#22d3ee" />
              <BarRow label="Gifts" amount={giftIncome} total={totalIncome} color="#f59e0b" />
            </div>
            <Link to="/financialJournal" className="ms-panel-link">View Journal →</Link>
          </div>

          <div className="ms-panel ms-history">
            <h2 className="ms-panel-title">Recent Simulation History</h2>
            {simulationHistory.length === 0 ? (
              <p className="ms-empty">No simulations have been run yet.</p>
            ) : (
              simulationHistory.slice(0, 4).map((entry) => (
                <div key={entry.historyId} className="ms-history-item">
                  <div className="ms-history-meta">
                    <span className="ms-history-title">{entry.title}</span>
                    <span className="ms-history-type">{getSimulationTypeLabel(entry.type)}</span>
                  </div>
                  <p className="ms-history-desc">{entry.description}</p>
                  <span className="ms-history-date">{new Date(entry.date).toLocaleDateString()}</span>
                </div>
              ))
            )}
            <Link to="/simulationOverview" className="ms-panel-link">View all simulations →</Link>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Home;