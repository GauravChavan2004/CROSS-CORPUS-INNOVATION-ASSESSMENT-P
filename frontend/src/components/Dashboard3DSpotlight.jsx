import React from 'react';
import { Box, Sparkles, Orbit, MousePointerClick, ArrowUpRight } from 'lucide-react';

export default function Dashboard3DSpotlight({ onLaunch3DUniverse }) {
  const features = [
    {
      icon: <Orbit size={20} color="var(--gold-primary)" />,
      title: '360° Real-Time Orbit Dynamics',
      desc: 'Smooth spatial camera rotation with intuitive mouse-drag physics and orbital velocity controls.'
    },
    {
      icon: <Sparkles size={20} color="var(--accent-cyan)" />,
      title: 'Animated Energy Pulse Beams',
      desc: 'Dynamic light particles traveling along cross-corpus links visualizing literature citation influence and patent prior-art bounds.'
    },
    {
      icon: <Box size={20} color="var(--accent-purple)" />,
      title: '3D Depth Layering & Perspective',
      desc: 'Z-depth sorting, adaptive FOV scaling, and cosmic particle dust simulating an immersive knowledge cosmos.'
    },
    {
      icon: <MousePointerClick size={20} color="var(--accent-rose)" />,
      title: 'Interactive Node Deep Inspector',
      desc: 'Click on any paper sphere, patent node, or gap cluster in 3D space to immediately inspect abstracts, claims, and severity metrics.'
    }
  ];

  return (
    <section className="section-wrapper section-bordered" id="3d-universe">
      <div
        className="glass-panel"
        style={{
          padding: 'clamp(1.5rem, 4vw, 3rem)',
          background: 'radial-gradient(circle at 85% 15%, rgba(197, 155, 76, 0.14) 0%, var(--bg-card) 62%)',
          border: '1px solid var(--border-gold)'
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '2.25rem',
            alignItems: 'center'
          }}
        >
          <div>
            <div className="pill-badge" style={{ marginBottom: '1rem' }}>
              <span className="pill-dot"></span>
              3D ANIMATIONS IN DASHBOARD
            </div>

            <h2 style={{ fontSize: 'clamp(1.75rem, 3.1vw, 2.65rem)', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.18, marginBottom: '1.1rem', letterSpacing: '-0.02em' }}>
              Spatial 3D Animated Cross-Corpus Universe
            </h2>

            <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: '1.85rem' }}>
              Experience research intelligence beyond flat 2D tables. Our spatial 3D engine renders every paper citation, patent prior-art boundary, and unresolved gap cluster in a real-time animated universe directly inside your analysis dashboard.
            </p>

            <button
              type="button"
              onClick={onLaunch3DUniverse}
              className="btn-gold"
            >
              LAUNCH 3D UNIVERSE CANVAS <ArrowUpRight size={18} />
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))',
              gap: '1rem'
            }}
          >
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="inset-panel"
                style={{
                  padding: '1.25rem',
                  transition: 'border-color 0.2s ease, transform 0.2s ease'
                }}
              >
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'var(--bg-chip)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.85rem' }}>
                  {feat.icon}
                </div>
                <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem', lineHeight: 1.35 }}>
                  {feat.title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-muted)', lineHeight: 1.52 }}>
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
