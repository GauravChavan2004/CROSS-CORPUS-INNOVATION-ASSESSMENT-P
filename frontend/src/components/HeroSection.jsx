import React from 'react';
import { ArrowUpRight, ArrowDown, Database, ShieldCheck, Box } from 'lucide-react';

export default function HeroSection({ onRunAssessment, onExplore3D }) {
  return (
    <section className="hero-wrapper" id="about">
      <div className="hero-backdrop-graphic" aria-hidden="true"></div>

      <div className="hero-inner">
        {/* Project Pill Badge */}
        <div className="pill-badge">
          <span className="pill-dot"></span>
          AN EVIDENCE-GROUNDED AI FRAMEWORK
        </div>

        {/* Hero Headline */}
        <h1 className="hero-title">
          <span className="hero-title-first">Cross-Corpus Innovation Assessment</span>
          <span className="hero-title-gradient">and Recommendation</span>
          <span className="hero-title-sub">
            Using Research Papers &amp; Patents
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="hero-description">
          An Evidence-Grounded AI Framework bridging peer-reviewed scientific literature (OpenAlex) with patent prior-art claims (European Patent Office - EPO OPS) to uncover unexploited research gaps, legal claim boundaries, and verifiable innovation opportunities.
        </p>

        {/* Dual Call-to-Action Buttons */}
        <div className="hero-cta-row">
          <button
            type="button"
            onClick={onRunAssessment}
            className="btn-gold"
          >
            RUN LIVE ASSESSMENT <ArrowUpRight size={18} />
          </button>

          <button
            type="button"
            onClick={onExplore3D}
            className="btn-pill-white"
          >
            VIEW 3D UNIVERSE <ArrowDown size={18} />
          </button>
        </div>

        {/* Quick Highlights Strip */}
        <div className="hero-highlights-grid">
          <div className="glass-panel" style={{ padding: '1.35rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.55rem' }}>
              <div style={{ width: '34px', height: '34px', borderRadius: '9px', background: 'rgba(197, 155, 76, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold-primary)', flexShrink: 0 }}>
                <Database size={18} />
              </div>
              <strong style={{ fontSize: '0.96rem', color: 'var(--text-main)' }}>OpenAlex Ingestion</strong>
            </div>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
              250M+ scholarly works, abstracts, and citation graph linkages.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '1.35rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.55rem' }}>
              <div style={{ width: '34px', height: '34px', borderRadius: '9px', background: 'rgba(168, 85, 247, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-purple)', flexShrink: 0 }}>
                <ShieldCheck size={18} />
              </div>
              <strong style={{ fontSize: '0.96rem', color: 'var(--text-main)' }}>EPO OPS Patents</strong>
            </div>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
              140M+ worldwide patent claims and legal prior-art boundaries.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '1.35rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.55rem' }}>
              <div style={{ width: '34px', height: '34px', borderRadius: '9px', background: 'rgba(6, 182, 212, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-cyan)', flexShrink: 0 }}>
                <Box size={18} />
              </div>
              <strong style={{ fontSize: '0.96rem', color: 'var(--text-main)' }}>3D Animated Universe</strong>
            </div>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
              Interactive 360° spatial orbit connecting papers, patents, and gaps.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
