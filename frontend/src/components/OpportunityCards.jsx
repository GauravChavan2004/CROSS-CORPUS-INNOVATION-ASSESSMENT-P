import React from 'react';
import { Lightbulb, CheckCircle, AlertTriangle } from 'lucide-react';

export default function OpportunityCards({ recommendations }) {
  if (!recommendations || recommendations.length === 0) {
    return <div className="glass-panel" style={{ padding: '1.5rem', color: 'var(--text-muted)' }}>No innovation recommendations generated.</div>;
  }

  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      {recommendations.map((rec) => (
        <div key={rec.recommendation_id} className="glass-panel" style={{ padding: '1.65rem', borderLeft: '4px solid var(--primary-teal)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Lightbulb style={{ color: 'var(--accent-amber)', flexShrink: 0 }} size={22} />
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-amber)', fontFamily: 'var(--font-mono)' }}>
                {rec.recommendation_id}
              </span>
            </div>
            <span className="tag tag-teal">Actionability: {rec.actionability}</span>
          </div>

          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.85rem', lineHeight: 1.45 }}>
            {rec.opportunity_description}
          </h3>

          <div className="grid-auto-2" style={{ margin: '1rem 0' }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.24)', borderRadius: '10px', padding: '1rem' }}>
              <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-emerald)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.55rem' }}>
                <CheckCircle size={16} /> Key Potential Advantages:
              </h4>
              <ul style={{ paddingLeft: '1.2rem', fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>
                {rec.potential_advantages.map((adv, idx) => (
                  <li key={idx} style={{ marginBottom: '0.25rem' }}>{adv}</li>
                ))}
              </ul>
            </div>

            <div style={{ background: 'rgba(244, 63, 94, 0.08)', border: '1px solid rgba(244, 63, 94, 0.24)', borderRadius: '10px', padding: '1rem' }}>
              <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-rose)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.55rem' }}>
                <AlertTriangle size={16} /> Potential Risks &amp; Technical Bottlenecks:
              </h4>
              <ul style={{ paddingLeft: '1.2rem', fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>
                {rec.potential_risks.map((risk, idx) => (
                  <li key={idx} style={{ marginBottom: '0.25rem' }}>{risk}</li>
                ))}
              </ul>
            </div>
          </div>

          <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.85rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
            <span>Identified Gap: {rec.identified_gap}</span>
            <span>Supporting Evidences: {rec.supporting_evidence_ids.join(', ')}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
