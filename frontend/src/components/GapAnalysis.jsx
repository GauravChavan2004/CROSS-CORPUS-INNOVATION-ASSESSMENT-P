import React from 'react';
import { Target, ShieldAlert } from 'lucide-react';

export default function GapAnalysis({ gaps }) {
  if (!gaps || gaps.length === 0) {
    return <div className="glass-panel" style={{ padding: '1.5rem', color: 'var(--text-muted)' }}>No candidate gaps identified.</div>;
  }

  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      {gaps.map((gap) => (
        <div key={gap.gap_id} className="glass-panel" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <span className="tag tag-amber">{gap.gap_id}</span>
            <span className="tag tag-teal">Strength: {(gap.evidence_strength * 100).toFixed(0)}%</span>
          </div>

          <h4 style={{ fontSize: '1.08rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.65rem', lineHeight: 1.4 }}>
            {gap.gap_description}
          </h4>

          <div className="inset-panel" style={{ padding: '0.9rem 1rem', marginBottom: '1rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            <strong style={{ color: 'var(--primary-teal)' }}>Reasoning &amp; Idea Context:</strong>
            <p style={{ marginTop: '0.3rem', marginBottom: 0, lineHeight: 1.55 }}>{gap.reasoning}</p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.82rem' }}>
            <span style={{ color: 'var(--accent-emerald)', display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600 }}>
              <Target size={14} /> Supporting Evidence Passages: {gap.supporting_evidence_ids.length}
            </span>
            <span style={{ color: 'var(--accent-rose)', display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600 }}>
              <ShieldAlert size={14} /> Contradictory Evidence: {gap.contradictory_evidence_ids.length}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
