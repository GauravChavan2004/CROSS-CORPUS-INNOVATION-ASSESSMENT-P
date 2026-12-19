import React from 'react';

export default function EvidencePanel({ evidence }) {
  if (!evidence || evidence.length === 0) {
    return <div className="glass-panel" style={{ padding: '1.5rem', color: 'var(--text-muted)' }}>No evidence passages extracted.</div>;
  }

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {evidence.map((item) => (
        <div
          key={item.evidence_id}
          className="glass-panel"
          style={{
            padding: '1.25rem',
            borderLeft: item.document_type === 'paper' ? '3px solid var(--primary-teal)' : '3px solid var(--accent-amber)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.65rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.55rem' }}>
              <span className="tag" style={{ color: 'var(--text-main)', fontFamily: 'var(--font-mono)' }}>
                {item.evidence_id}
              </span>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                Doc: <code style={{ color: 'var(--accent-sky)', fontFamily: 'var(--font-mono)' }}>{item.document_id}</code> ({item.document_type})
              </span>
            </div>
            <span className="tag tag-teal">
              Confidence: {(item.confidence * 100).toFixed(0)}%
            </span>
          </div>

          <p
            className="inset-panel"
            style={{
              fontSize: '0.89rem',
              color: 'var(--text-main)',
              fontStyle: 'italic',
              padding: '0.8rem 0.95rem',
              marginBottom: '0.65rem',
              lineHeight: 1.55
            }}
          >
            "{item.passage_text}"
          </p>

          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-dim)' }}>
            <span>Location: {item.passage_location || 'abstract'} | Type: {item.evidence_type}</span>
            {item.source_url && (
              <a
                href={item.source_url}
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--primary-teal)', fontWeight: 600, textDecoration: 'underline' }}
              >
                Verify Source Passages &rarr;
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
