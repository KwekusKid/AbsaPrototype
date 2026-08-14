import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../pagesCss/financialPriority.css';

const FinancialPriority = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(null);

  const settings = [
    {
      id: 'balanced',
      title: 'Balanced',
      svg: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M384 96L512 96C529.7 96 544 110.3 544 128C544 145.7 529.7 160 512 160L398.4 160C393.2 185.8 375.5 207.1 352 217.3L352 512L512 512C529.7 512 544 526.3 544 544C544 561.7 529.7 576 512 576L128 576C110.3 576 96 561.7 96 544C96 526.3 110.3 512 128 512L288 512L288 217.3C264.5 207 246.8 185.7 241.6 160L128 160C110.3 160 96 145.7 96 128C96 110.3 110.3 96 128 96L256 96C270.6 76.6 293.8 64 320 64C346.2 64 369.4 76.6 384 96zM439.6 384L584.4 384L512 259.8L439.6 384zM512 480C449.1 480 396.8 446 386 401.1C383.4 390.1 387 378.8 392.7 369L487.9 205.8C492.9 197.2 502.1 192 512 192C521.9 192 531.1 197.3 536.1 205.8L631.3 369C637 378.8 640.6 390.1 638 401.1C627.2 445.9 574.9 480 512 480zM126.8 259.8L54.4 384L199.3 384L126.8 259.8zM.9 401.1C-1.7 390.1 1.9 378.8 7.6 369L102.8 205.8C107.8 197.2 117 192 126.9 192C136.8 192 146 197.3 151 205.8L246.2 369C251.9 378.8 255.5 390.1 252.9 401.1C242.1 445.9 189.8 480 126.9 480C64 480 11.7 446 .9 401.1z"/></svg>,
      description: 'A balanced approach focuses on moderate growth with managed risk. You prioritize diversifying your portfolio across stocks, bonds, and cash equivalents. Savings rate typically between 15-20% of income. This path offers steady progress toward financial independence while maintaining present-day comfort and flexibility.'
    },
    {
      id: 'fire',
      title: 'Fire Focused',
      svg: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M240.5 365.4C240.5 291.6 345.6 242.9 345.6 162.4C345.6 115.3 311.6 74.4 306.5 72C306.9 75.3 307.1 78.7 307.1 82C307.1 174.1 160 235.9 160 350.6C160 400.4 192.2 429.8 226.5 458.9C291.6 505.6 304.6 530.3 304.6 545.5C304.6 555.6 299.8 562.5 299.8 567.8C312.9 551.1 317.2 535.9 317.3 521.4C317.3 491.8 295.6 465.1 273.1 434.9C257.1 412.6 240.5 392.3 240.5 365.4zM445.8 326.4C433.7 259.6 367.8 202 351.1 195.5L355.1 202.7C357.5 207.8 358.5 213.6 358.5 219.8C358.5 264.5 304.3 331 301.9 336.5C299.7 341.6 298.7 347 298.7 352.3C298.7 372.4 313.9 394.4 316.6 394.4C319 394.4 373.2 339 374.7 306.7C381.1 318.4 383.8 329.3 383.8 340.1C383.8 381.3 342 437 342 437C342 448.6 373.9 490.2 377.5 490.2C378.5 490.2 379.7 488.8 380.7 487.8C418.6 448.5 448 402.8 448 351C448 343 447.3 334.8 445.8 326.4z"/></svg>,
      description: 'Aggressive saving and investing to achieve financial independence and retire early (FIRE). You aim to save 50-70% of your income, minimize expenses, and invest heavily in low-cost index funds. Early retirement is the primary goal, often targeting a 3-4% withdrawal rate. This path requires discipline and long-term commitment but offers freedom decades earlier than traditional retirement.'
    },
    {
      id: 'lifestyle',
      title: 'Lifestyle Focused',
      svg: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320 171.9L305 151.1C280 116.5 239.9 96 197.1 96C123.6 96 64 155.6 64 229.1L64 231.7C64 255.3 70.2 279.7 80.6 304L186.6 304C189.8 304 192.7 302.1 194 299.1L225.8 222.8C229.5 214 238.1 208.2 247.6 208C257.1 207.8 265.9 213.4 269.8 222.1L321.1 336L362.5 253.2C366.6 245.1 374.9 239.9 384 239.9C393.1 239.9 401.4 245 405.5 253.2L428.7 299.5C430.1 302.2 432.8 303.9 435.9 303.9L559.5 303.9C570 279.6 576.1 255.2 576.1 231.6L576.1 229C576 155.6 516.4 96 442.9 96C400.2 96 360 116.5 335 151.1L320 171.8zM533.6 352L435.8 352C414.6 352 395.2 340 385.7 321L384 317.6L341.5 402.7C337.4 411 328.8 416.2 319.5 416C310.2 415.8 301.9 410.3 298.1 401.9L248.8 292.4L238.3 317.6C229.6 338.5 209.2 352.1 186.6 352.1L106.4 352.1C153.6 425.9 229.4 493.8 276.8 530C289.2 539.4 304.4 544.1 319.9 544.1C335.4 544.1 350.7 539.5 363 530C410.6 493.7 486.4 425.8 533.6 352z"/></svg>,
      description: 'Prioritizing current quality of life while maintaining responsible financial habits. You enjoy spending on experiences, travel, hobbies, and convenience. Savings rate around 10-15% of income. This balanced modern approach values present happiness alongside future security, often through automated savings and guilt-free spending on what truly matters to you.'
    }
  ];

  const currentSetting = settings[currentIndex];
  const isCurrentSelected = selectedId === currentSetting.id;

  const persistFinancialPriority = (priority) => {
    if (priority) {
      localStorage.setItem('financialPriority', priority);
    }
  };

  const handleSelectToggle = () => {
    setSelectedId(isCurrentSelected ? null : currentSetting.id);
  };

  const handleNext = () => {
    if (currentIndex < settings.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      persistFinancialPriority(selectedId);
      navigate('/financialProfile', { state: { financialPriority: selectedId } });
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleCircleClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="fp-shell">
      {/* LEFT SIDE */}
      <div className="fp-image-panel">
        <div className="fp-image-content">
          <div className={`fp-svg-container ${isCurrentSelected ? 'selected' : ''}`}>
            {currentSetting.svg}
          </div>
          <h2 className="fp-image-title">{currentSetting.title}</h2>
          {isCurrentSelected && (
            <span className="fp-selected-badge">Selected ✓</span>
          )}
        </div>
      </div>

      {/* Vertical divider */}
      <div className="fp-divider"></div>

      {/* RIGHT SIDE */}
      <div className="fp-form-panel">
        <div className="fp-form-inner">
          <div className="fp-form-header">
            <h1 className="fp-heading">Financial Priority</h1>
            <p className="fp-subheading">How would you like to manage your finances?</p>
          </div>

          <div className="fp-description-box">
            <p>{currentSetting.description}</p>
          </div>

          {/* Select button */}
          <button
            onClick={handleSelectToggle}
            className={`fp-select-btn ${isCurrentSelected ? 'fp-select-btn--selected' : ''}`}
          >
            {isCurrentSelected
              ? `✓ ${currentSetting.title} selected · tap to change`
              : `Select ${currentSetting.title}`}
          </button>

          {/* Navigation */}
          <div className="fp-nav-section">
            <div className="fp-nav-buttons">
              <button
                onClick={handleBack}
                disabled={currentIndex === 0}
                className={`fp-btn fp-btn-back ${currentIndex === 0 ? 'disabled' : ''}`}
              >
                ← Back
              </button>

              <div className="fp-circles">
                {settings.map((setting, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleCircleClick(idx)}
                    className={`fp-circle ${idx === currentIndex ? 'active' : ''} ${selectedId === setting.id ? 'fp-circle--chosen' : ''}`}
                    aria-label={`Go to ${settings[idx].title}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                className="fp-btn fp-btn-next"
              >
                {currentIndex === settings.length - 1 ? 'Next →' : 'Next →'}
              </button>
            </div>
          </div>

          {/* Continue — only active when something is selected */}
          <button
            onClick={() => {
              persistFinancialPriority(selectedId);
              navigate('/financialProfile', { state: { financialPriority: selectedId } });
            }}
            disabled={!selectedId}
            className={`fp-continue-btn ${selectedId ? '' : 'disabled'}`}
          >
            Continue →
          </button>
        </div>
      </div>
    </div>
  );
};

export default FinancialPriority;