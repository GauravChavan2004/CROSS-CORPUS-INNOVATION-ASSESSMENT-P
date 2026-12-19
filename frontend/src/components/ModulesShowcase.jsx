import React from 'react';
import { Cpu, BarChart3, Box, ArrowRight, Layers } from 'lucide-react';

export default function ModulesShowcase({ onExploreModule }) {
  const modules = [
    {
      number: 'MODULE 01',
      badge: 'HYBRID SEARCH CORE',
      title: 'Dual-Corpus Hybrid Retrieval Engine',
      subtitle: 'BM25 + FAISS Vector Search + RRF Fusion',
      description: 'Jointly indexes live OpenAlex scientific paper literature and European Patent Office (EPO OPS) patent claims. Combines lexical BM25 term frequency with dense FAISS semantic embeddings fused via Reciprocal Rank Fusion (RRF).',
      icon: <Cpu size={24} color="var(--gold-primary)" />,
      tagColor: 'tag-gold',
      actionKey: 'papers'
    },
    {
      number: 'MODULE 02',
      badge: 'ASSESSMENT ENGINE',
      title: '6-Factor Operational Innovation Scorer',
      subtitle: 'Multidimensional Mathematical Assessment',
      description: 'Quantitatively scores candidate innovation opportunities across Novelty Potential (N), Contextual Relevance (R), Gap Strength (G), Evidence Strength (E), Technical Feasibility (F), and Claim Differentiation (D).',
      icon: <BarChart3 size={24} color="var(--accent-cyan)" />,
      tagColor: 'tag-teal',
      actionKey: 'overview'
    },
    {
      number: 'MODULE 03',
      badge: '3D GRAPH CANVAS',
      title: 'Spatial 3D Knowledge Universe Canvas',
      subtitle: 'Interactive Cross-Corpus Graph Visualizer with 3D Animations',
      description: 'Renders an interactive 3D spatial node view mapping proposed core technology ideas, scientific literature nodes, patent prior-art claim boundaries, and unresolved research gap clusters in real-time.',
      icon: <Box size={24} color="var(--accent-purple)" />,
      tagColor: 'tag-purple',
      actionKey: '3d-graph'
    }
  ];

  return (
    <section className="section-wrapper section-bordered" id="modules">
      <div className="section-header">
        <span className="section-tag">Framework Architecture</span>
        <h2 className="section-heading">Core System Modules</h2>
        <p className="section-subtext">
          Explore the three core computational modules powering our Cross-Corpus Innovation AI decision platform.
        </p>
      </div>

      <div className="grid-auto-3">
        {modules.map((m, idx) => (
          <div
            key={idx}
            className="glass-panel"
            style={{
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'var(--bg-chip)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {m.icon}
                </div>
                <span className={`tag ${m.tagColor}`}>{m.badge}</span>
              </div>

              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--gold-primary)', letterSpacing: '0.1em', marginBottom: '0.35rem' }}>
                {m.number}
              </div>

              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.45rem', lineHeight: 1.3 }}>
                {m.title}
              </h3>

              <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--text-dim)', marginBottom: '0.95rem' }}>
                {m.subtitle}
              </div>

              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                {m.description}
              </p>
            </div>

            <div style={{ paddingTop: '1.15rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                type="button"
                className="btn-ghost-link"
                onClick={() => onExploreModule(m.actionKey)}
              >
                Run Assessment <ArrowRight size={15} color="var(--gold-primary)" />
              </button>

              <Layers size={16} color="var(--text-dim)" aria-hidden="true" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
