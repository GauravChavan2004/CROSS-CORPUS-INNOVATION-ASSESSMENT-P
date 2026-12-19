import React from 'react';
import { ExternalLink, Building, Tag, Database, AlertCircle } from 'lucide-react';

export default function PatentResults({ patents }) {
  if (!patents || patents.length === 0) {
    return <div className="glass-panel" style={{ padding: '1.5rem', color: 'var(--text-muted)' }}>No patent documents retrieved.</div>;
  }

  return (
    <div style={{ display: 'grid', gap: '1.35rem' }}>
      {patents.map((patent) => (
        <div key={patent.patent_id} className="glass-panel" style={{ padding: '1.6rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '0.65rem' }}>
            <div style={{ flex: '1 1 320px' }}>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
                <span className="tag tag-amber">{patent.patent_id}</span>
                <span
                  className="tag"
                  style={{
                    background: patent.source_provider === 'epo_ops' ? 'rgba(245, 158, 11, 0.16)' : 'var(--bg-chip)',
                    color: patent.source_provider === 'epo_ops' ? 'var(--accent-amber)' : 'var(--text-muted)',
                    border: `1px solid ${patent.source_provider === 'epo_ops' ? 'rgba(245, 158, 11, 0.35)' : 'var(--border-subtle)'}`
                  }}
                >
                  <Database size={12} />
                  {patent.source_provider === 'epo_ops' ? 'EPO OPS API' : 'Mock Fixture'}
                </span>
              </div>
              <h3 style={{ fontSize: '1.14rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.25rem', lineHeight: 1.38 }}>
                {patent.title}
              </h3>
            </div>
            {patent.source_url && (
              <a
                href={patent.source_url}
                target="_blank"
                rel="noreferrer"
                className="btn-paper-source"
                style={{ color: 'var(--accent-amber)', borderColor: 'rgba(245, 158, 11, 0.35)' }}
              >
                Espacenet Link <ExternalLink size={14} />
              </a>
            )}
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.91rem', lineHeight: 1.58, marginBottom: '1rem' }}>
            {patent.abstract || <em style={{ color: 'var(--text-dim)' }}>Patent abstract summary unavailable from source.</em>}
          </p>

          {patent.claims && patent.claims.length > 0 ? (
            <div className="inset-panel" style={{ border: '1px dashed rgba(245, 158, 11, 0.38)', padding: '0.9rem 1rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-amber)', display: 'block', marginBottom: '0.4rem' }}>
                Key Independent Patent Claims:
              </span>
              <ul style={{ paddingLeft: '1.2rem', fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>
                {patent.claims.map((claim, cIdx) => (
                  <li key={cIdx} style={{ marginBottom: '0.25rem' }}>{claim}</li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="inset-panel" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 0.85rem', marginBottom: '1rem', fontSize: '0.81rem', color: 'var(--text-muted)' }}>
              <AlertCircle size={14} style={{ color: 'var(--accent-amber)', flexShrink: 0 }} />
              <span>Claims availability: Full text claims require extended EPO biblio query.</span>
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.82rem', color: 'var(--text-dim)', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.8rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Building size={14} /> Assignee: {patent.assignee || 'Unknown / Unspecified'}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Tag size={14} /> CPC/IPC: {patent.classifications && patent.classifications.length > 0 ? patent.classifications.join(', ') : 'Unclassified'}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
