import React from 'react';
import { ShieldCheck, Search, Cpu, Target, CheckCircle2 } from 'lucide-react';

export default function WhySection() {
  const pillars = [
    {
      icon: <ShieldCheck size={24} color="var(--gold-primary)" />,
      badge: 'Zero-Hallucination',
      title: 'Verifiable Evidence Grounding',
      description: 'Every innovation candidate is strictly backed by traceable citation passages from 250M+ peer-reviewed papers and European Patent Office records. No synthetic hallucinations.'
    },
    {
      icon: <Search size={24} color="var(--accent-cyan)" />,
      badge: 'Hybrid Retrieval',
      title: 'BM25 + FAISS Vector Fusion',
      description: 'Combines exact lexical keyword matching (BM25) with dense semantic embeddings (FAISS) fused through Reciprocal Rank Fusion (RRF) to overcome domain vocabulary mismatch.'
    },
    {
      icon: <Cpu size={24} color="var(--accent-purple)" />,
      badge: 'Mathematical Scorer',
      title: '6-Factor Innovation Metric',
      description: 'Quantifies ideas across Novelty Potential (N), Contextual Relevance (R), Gap Strength (G), Evidence Density (E), Technical Feasibility (F), and Claim Differentiation (D).'
    },
    {
      icon: <Target size={24} color="var(--accent-rose)" />,
      badge: 'Prior-Art Bounds',
      title: 'Idea-Conditioned Gap Detection',
      description: 'Detects unresolved scientific constraints in research literature and isolates patent claim boundaries where white-space commercial opportunities exist.'
    }
  ];

  return (
    <section className="section-wrapper section-bordered" id="why">
      <div className="section-header">
        <span className="section-tag">Value Proposition</span>
        <h2 className="section-heading">Why Dual-Corpus Innovation AI?</h2>
        <p className="section-subtext">
          Traditional analysis operates in isolated silos. Academic papers emphasize scientific discovery without patent awareness, while patent databases omit theoretical rigor. Our framework unifies both.
        </p>
      </div>

      <div className="grid-auto-4">
        {pillars.map((pillar, idx) => (
          <div
            key={idx}
            className="glass-panel"
            style={{
              padding: '1.85rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'var(--bg-chip)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {pillar.icon}
                </div>
                <span className="tag tag-gold">{pillar.badge}</span>
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.7rem', color: 'var(--text-main)', lineHeight: 1.3 }}>
                {pillar.title}
              </h3>
              <p style={{ fontSize: '0.91rem', color: 'var(--text-muted)', lineHeight: 1.62 }}>
                {pillar.description}
              </p>
            </div>
            <div style={{ marginTop: '1.4rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--gold-light)' }}>
              <CheckCircle2 size={16} /> Operational Framework Standard
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
