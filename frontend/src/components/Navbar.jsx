import React, { useState } from 'react';
import { Sun, Moon, Menu, X, ChevronRight } from 'lucide-react';

export default function Navbar({ theme, toggleTheme, onNavigateToAssessment, onNavigateTo3D }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e, action) => {
    setMobileMenuOpen(false);
    if (action) {
      e.preventDefault();
      action();
    }
  };

  return (
    <header className="navbar-header">
      <nav className="navbar-container" aria-label="Primary Navigation">
        {/* Brand Logo */}
        <button
          type="button"
          className="brand-logo-wrap"
          onClick={() => {
            setMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="Scroll to top"
        >
          <img
            src="/logo.png"
            alt="Cross-Corpus Innovation Assessment and Recommendation"
            className="brand-logo-img"
          />
        </button>

        {/* Desktop Nav Menu Links */}
        <ul className="nav-links">
          <li>
            <a href="#about" className="nav-link">About</a>
          </li>
          <li>
            <a href="#why" className="nav-link">Why Dual-Corpus</a>
          </li>
          <li>
            <a href="#modules" className="nav-link">Core Modules</a>
          </li>
          <li>
            <a href="#environments" className="nav-link">3-Environments</a>
          </li>
          <li>
            <a
              href="#3d-universe"
              className="nav-link"
              onClick={(e) => handleLinkClick(e, onNavigateTo3D)}
            >
              3D Animations
            </a>
          </li>
          <li>
            <a
              href="#live-assessment"
              className="nav-link"
              onClick={(e) => handleLinkClick(e, onNavigateToAssessment)}
            >
              Live Engine
            </a>
          </li>
        </ul>

        {/* Right Controls: Theme Toggle & Mobile Menu Button */}
        <div className="nav-actions">
          <button
            type="button"
            onClick={toggleTheme}
            className="icon-btn"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button
            type="button"
            className="icon-btn nav-mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      {/* Compact Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`nav-mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}
      >
        <ul className="nav-mobile-list">
          <li>
            <a href="#about" className="nav-mobile-link" onClick={(e) => handleLinkClick(e)}>
              <span>About</span>
              <ChevronRight size={16} color="var(--text-dim)" />
            </a>
          </li>
          <li>
            <a href="#why" className="nav-mobile-link" onClick={(e) => handleLinkClick(e)}>
              <span>Why Dual-Corpus</span>
              <ChevronRight size={16} color="var(--text-dim)" />
            </a>
          </li>
          <li>
            <a href="#modules" className="nav-mobile-link" onClick={(e) => handleLinkClick(e)}>
              <span>Core Modules</span>
              <ChevronRight size={16} color="var(--text-dim)" />
            </a>
          </li>
          <li>
            <a href="#environments" className="nav-mobile-link" onClick={(e) => handleLinkClick(e)}>
              <span>3-Environments</span>
              <ChevronRight size={16} color="var(--text-dim)" />
            </a>
          </li>
          <li>
            <a
              href="#3d-universe"
              className="nav-mobile-link"
              onClick={(e) => handleLinkClick(e, onNavigateTo3D)}
            >
              <span>3D Animations</span>
              <ChevronRight size={16} color="var(--text-dim)" />
            </a>
          </li>
          <li>
            <a
              href="#live-assessment"
              className="nav-mobile-link"
              onClick={(e) => handleLinkClick(e, onNavigateToAssessment)}
            >
              <span>Live Engine</span>
              <ChevronRight size={16} color="var(--gold-primary)" />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
