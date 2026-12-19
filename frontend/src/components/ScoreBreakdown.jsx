import React from 'react';
import { BarChart3, Award } from 'lucide-react';

export default function ScoreBreakdown({ factors }) {
  if (!factors) return null;

  const factorKeys = [
    { key: 'novelty_potential', label: 'Novelty Potential (N)', color: 'var(--primary-teal)' },
    { key: 'contextual_relevance', label: 'Contextual Relevance (R)', color: 'var(--primary-cyan)' },
    { key: 'gap_strength', label: 'Gap Strength (G)', color: 'var(--accent-amber)' },
    { key: 'evidence_strength', label: 'Evidence Strength (E)', color: 'var(--accent-emerald)' },
    { key: 'feasibility', label: 'Feasibility (F)', color: 'var(--accent-sky)' },
    { key: 'differentiation', label: 'Differentiation (D)', color: 'var(--accent-purple)' },
  ];

  const totalScore = factors.total_innovation_score || 0;

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <BarChart3 style={{ color: 'var(--primary-teal)', flexShrink: 0 }} size={20} />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
            Multidimensional Innovation Assessment Score
          </h3>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', background: 'rgba(20, 184, 166, 0.14)', border: '1px solid rgba(20, 184, 166, 0.32)', borderRadius: '12px', padding: '0.55rem 1rem' }}>
          <Award style={{ color: 'var(--primary-teal)', flexShrink: 0 }} size={22} />
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Overall Score</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.05 }}>{totalScore} <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>/ 100</span></div>
          </div>
        </div>
      </div>

      <div className="grid-auto-2">
        {factorKeys.map(({ key, label, color }) => {
          const score = factors[key] || 0;
          return (
            <div key={key} className="factor-row">
              <div className="factor-header">
                <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{label}</span>
                <span style={{ color, fontWeight: 700 }}>{score} / 100</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${Math.min(100, score)}%`, background: color }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
