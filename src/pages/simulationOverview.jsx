import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaHome, FaPlaneDeparture, FaChartLine } from 'react-icons/fa';
import { FaPersonCane } from 'react-icons/fa6';
import { BsSafe2Fill } from 'react-icons/bs';
import { GiLightBackpack } from 'react-icons/gi';
import simulations from '../components/simulationData';
import '../pagesCss/simulationOverview.css';
import { useUser, userKey } from '../context/userContext';

const HISTORY_KEY = 'simulationHistory';

// ── Calculator icon (Font Awesome Free) ───────────────────────────────────────
const CalcIcon = () => (
  <svg className="sim-banner-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
    <path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 128C512 92.7 483.3 64 448 64L192 64zM224 128L416 128C433.7 128 448 142.3 448 160L448 192C448 209.7 433.7 224 416 224L224 224C206.3 224 192 209.7 192 192L192 160C192 142.3 206.3 128 224 128zM240 296C240 309.3 229.3 320 216 320C202.7 320 192 309.3 192 296C192 282.7 202.7 272 216 272C229.3 272 240 282.7 240 296zM320 320C306.7 320 296 309.3 296 296C296 282.7 306.7 272 320 272C333.3 272 344 282.7 344 296C344 309.3 333.3 320 320 320zM448 296C448 309.3 437.3 320 424 320C410.7 320 400 309.3 400 296C400 282.7 410.7 272 424 272C437.3 272 448 282.7 448 296zM216 416C202.7 416 192 405.3 192 392C192 378.7 202.7 368 216 368C229.3 368 240 378.7 240 392C240 405.3 229.3 416 216 416zM344 392C344 405.3 333.3 416 320 416C306.7 416 296 405.3 296 392C296 378.7 306.7 368 320 368C333.3 368 344 378.7 344 392zM424 416C410.7 416 400 405.3 400 392C400 378.7 410.7 368 424 368C437.3 368 448 378.7 448 392C448 405.3 437.3 416 424 416zM192 488C192 474.7 202.7 464 216 464L328 464C341.3 464 352 474.7 352 488C352 501.3 341.3 512 328 512L216 512C202.7 512 192 501.3 192 488zM424 464C437.3 464 448 474.7 448 488C448 501.3 437.3 512 424 512C410.7 512 400 501.3 400 488C400 474.7 410.7 464 424 464z"/>
  </svg>
);

// ── Recommended simulation map keyed by financialPriority onboarding value ───
// Keys must match exactly what financialPriority.jsx saves to localStorage ('balanced' | 'fire' | 'lifestyle')
const PRIORITY_RECOMMENDATIONS = {
  balanced: {
    id: 'rent-vs-buy',
    title: 'Buying Property vs Renting + REITs',
    subheading: 'Recommended for a Balanced approach',
    description: 'Compare the financial outcomes of property ownership versus renting and investing in REITs.',
    tags: ['property', 'REITs', 'wealth'],
  },
  fire: {
    id: 'income-growth-vs-frugality',
    title: 'Aggressive Income Growth vs Extreme Frugality',
    subheading: 'Recommended for FIRE Focused savers',
    description: 'Compare increasing your earning power through career growth versus aggressively cutting expenses to accelerate financial freedom.',
    tags: ['FIRE', 'frugality', 'income'],
  },
  lifestyle: {
    id: 'experience-gearing',
    title: 'Experience Gearing',
    subheading: 'Recommended for a Lifestyle Focused approach',
    description: 'Model how investing in experiences, skills, and personal growth compounds into long-term financial and life returns.',
    tags: ['lifestyle', 'experiences', 'growth'],
  },
  // Fallback when no onboarding priority is set
  default: {
    id: 'rent-vs-buy',
    title: 'Buying Property vs Renting + REITs',
    subheading: 'Popular simulation for wealth building',
    description: 'Compare the financial outcomes of property ownership versus renting and investing in REITs.',
    tags: ['property', 'REITs', 'wealth'],
  },
};

const SimulationOverview = () => {
  const navigate = useNavigate();
  const listRef = useRef(null);
  const { financialProfile } = useUser();

  // Read priority: context first, then localStorage (set by financialPriority.jsx onboarding)
  const rawPriority =
    financialProfile?.priority ||
    localStorage.getItem('financialPriority') ||
    'default';

  const recommended = PRIORITY_RECOMMENDATIONS[rawPriority] || PRIORITY_RECOMMENDATIONS.default;

  const [editingTags, setEditingTags] = useState(false);
  const [tags, setTags] = useState(recommended.tags);
  const [newTag, setNewTag] = useState('');

  const [history, setHistory] = useState([]);
  const [historyPriorityFilter, setHistoryPriorityFilter] = useState('all');
  const [historyTypeFilter, setHistoryTypeFilter] = useState('all');

  const allSimulations = Object.values(simulations).flat();

  const priorities = {
    wealthGrowth: 'Wealth Growth',
    financialFreedom: 'Financial Freedom',
  };

  useEffect(() => {
    const key = userKey('simulationHistory');
    const stored = JSON.parse(localStorage.getItem(key) || localStorage.getItem(HISTORY_KEY) || '[]');
    setHistory(stored);
  }, []);

  const filteredHistory = history.filter(entry => {
    const priorityMatch = historyPriorityFilter === 'all' || entry.priority === historyPriorityFilter;
    const typeMatch = historyTypeFilter === 'all' || entry.type === historyTypeFilter;
    return priorityMatch && typeMatch;
  });

  const handleSimulationClick = (simulationId) => {
    navigate(`/simulation/${simulationId}`);
  };

  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag)) {
      setTags([...tags, newTag]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const getSimulationTypeLabel = (type) => {
    switch (type) {
      case 'comparison': return 'Comparison';
      case 'calculator': return 'Calculator';
      default: return type;
    }
  };

  const getSimulationIcon = (id) => {
    switch (id) {
      case 'rent-vs-buy': return FaHome;
      case 'ra-vs-tfsa': return FaPersonCane;
      case 'local-vs-remote': return FaPlaneDeparture;
      case 'emergency-fund': return BsSafe2Fill;
      case 'experience-gearing': return GiLightBackpack;
      case 'income-growth-vs-frugality': return FaChartLine;
      default: return FaHome;
    }
  };

  const RecommendedIcon = getSimulationIcon(recommended.id);

  return (
    <div className="simulation-overview">

      {/* ── Hero Section ── */}
      <div className="sim-hero">
        <div className="sim-hero-left">
          <div className="sim-hero-left-inner">
            <p className="sim-hero-label">Recommended Simulation</p>
            <div
              className="recommended-card"
              onClick={() => handleSimulationClick(recommended.id)}
            >
              <div className="recommended-content">
                <div className="sim-card-header">
                  <span className="sim-card-icon-wrap">
                    <RecommendedIcon />
                  </span>
                  <h3>{recommended.title}</h3>
                </div>
                <p className="recommended-subheading">{recommended.subheading}</p>
                <p className="recommended-description">{recommended.description}</p>

                <div className="tags-section">
                  <div className="tags-container">
                    {tags.map(tag => (
                      <div key={tag} className="tag">
                        {tag}
                        {editingTags && (
                          <button
                            className="tag-remove"
                            onClick={(e) => { e.stopPropagation(); handleRemoveTag(tag); }}
                          >×</button>
                        )}
                      </div>
                    ))}
                  </div>
                  <button
                    className="edit-tags-btn"
                    onClick={(e) => { e.stopPropagation(); setEditingTags(!editingTags); }}
                  >
                    {editingTags ? 'Done' : 'Edit Tags'}
                  </button>
                </div>

                {editingTags && (
                  <div className="add-tag-section">
                    <input
                      type="text"
                      placeholder="Add new tag..."
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                    />
                    <button onClick={(e) => { e.stopPropagation(); handleAddTag(); }}>Add</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="sim-hero-divider" />

        <div className="sim-hero-right">
          <div className="sim-hero-right-inner">
            <div className="sim-banner-title-row">
              <CalcIcon />
              <h1 className="sim-banner-title">Simulation Studio</h1>
            </div>
            <p className="sim-banner-desc">
              Run financial simulations tailored to your goals — compare strategies, model scenarios, and make more informed money decisions. Every simulation you run is automatically saved to your history tab so you can revisit, compare results, and track how your thinking evolves over time.
            </p>
            <div className="sim-banner-pills">
              <span className="sim-banner-pill">Strategy Comparisons</span>
              <span className="sim-banner-pill">Quick Calculators</span>
              <span className="sim-banner-pill">Auto-saved History</span>
            </div>
            <button className="sim-hero-cta" onClick={() => listRef.current?.scrollIntoView({ behavior: 'smooth' })}>
              See Simulation List
            </button>
          </div>
        </div>
      </div>

      {/* ── Simulation List ── */}
      <div className="sim-section" ref={listRef}>
        <div className="sim-section-title-row">
          <div className="sim-section-rule" />
          <h2 className="sim-section-title">Simulation List</h2>
          <div className="sim-section-rule" />
        </div>
        <p className="section-subtitle">Select a simulation based on your goals</p>

        <div className="simulations-grid">
          {allSimulations.map(sim => {
            const Icon = getSimulationIcon(sim.id);
            return (
              <div
                key={sim.id}
                className="simulation-card"
                onClick={() => handleSimulationClick(sim.id)}
              >
                <div className="sim-card-header">
                  <span className="sim-card-icon-wrap"><Icon /></span>
                  <h4>{sim.title}</h4>
                </div>
                <p className="sim-description">{sim.description}</p>
                <div className="sim-card-tags">
                  {sim.concepts?.slice(0, 3).map(concept => (
                    <span key={concept} className="tag">{concept}</span>
                  ))}
                </div>
                <div className="sim-card-footer">
                  <span className="sim-type">{getSimulationTypeLabel(sim.type)}</span>
                  {sim.miniSimulation && (
                    <span className="sim-mini-badge">Quick Estimate</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Simulation History ── */}
      <div className="sim-section">
        <div className="sim-section-title-row">
          <div className="sim-section-rule" />
          <h2 className="sim-section-title">Simulation History</h2>
          <div className="sim-section-rule" />
        </div>
        <p className="section-subtitle">Simulations are saved here once you run them</p>

        <div className="history-filters">
          <div className="filter-group">
            <label htmlFor="history-priority-filter">Priority:</label>
            <select
              id="history-priority-filter"
              value={historyPriorityFilter}
              onChange={(e) => setHistoryPriorityFilter(e.target.value)}
              className="priority-dropdown"
            >
              <option value="all">All Priorities</option>
              {Object.entries(priorities).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label htmlFor="history-type-filter">Type:</label>
            <select
              id="history-type-filter"
              value={historyTypeFilter}
              onChange={(e) => setHistoryTypeFilter(e.target.value)}
              className="priority-dropdown"
            >
              <option value="all">All Types</option>
              <option value="comparison">Comparison</option>
              <option value="calculator">Calculator</option>
            </select>
          </div>
          <button
            className="clear-history-btn"
            onClick={() => {
              const key = userKey('simulationHistory');
              localStorage.removeItem(key);
              localStorage.removeItem(HISTORY_KEY);
              setHistory([]);
              setHistoryPriorityFilter('all');
              setHistoryTypeFilter('all');
            }}
          >
            Clear History
          </button>
        </div>

        <div className="history-list">
          {filteredHistory.length === 0 ? (
            <div className="history-empty">
              {history.length === 0
                ? 'No simulations run yet. Run a simulation to see your history here.'
                : 'No simulations match the selected filters.'}
            </div>
          ) : (
            filteredHistory.map(entry => (
              <div
                key={entry.historyId}
                className="history-card"
                onClick={() => navigate(`/simulation/${entry.id}`, { state: { historyEntry: entry } })}
              >
                <div className="history-content">
                  <h4>{entry.title}</h4>
                  <p className="history-description">{entry.description}</p>
                </div>
                <div className="history-meta">
                  <span className="history-date">{new Date(entry.date).toLocaleDateString()}</span>
                  <span className="history-type">{getSimulationTypeLabel(entry.type)}</span>
                  <span className="history-priority">{priorities[entry.priority] || entry.priority}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
};

export default SimulationOverview;