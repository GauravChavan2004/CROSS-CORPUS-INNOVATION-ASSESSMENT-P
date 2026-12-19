import React, { useState } from 'react';
import {
  Award,
  TrendingUp,
  BookOpen,
  ShieldCheck,
  Target,
  Zap,
  Maximize2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export default function ModelEvaluationDashboard() {
  const [activeChart, setActiveChart] = useState('accuracy');
  const [isExpanded, setIsExpanded] = useState(false);

  const charts = [
    { id: 'accuracy', title: 'Before vs After Accuracy', file: '/figures/accuracy_before_after.png' },
    { id: 'f1', title: 'F1-Score Comparison', file: '/figures/f1_comparison.png' },
    { id: 'roc', title: 'ROC Curves & AUC', file: '/figures/roc_curves.png' },
    { id: 'confusion', title: 'Confusion Matrix Shifts', file: '/figures/confusion_matrices_before_after.png' },
    { id: 'loss', title: 'Loss & Convergence Curves', file: '/figures/training_validation_loss_all_models.png' },
    { id: 'gaps', title: 'Research Gap Scores', file: '/figures/research_gap_scores.png' },
    { id: 'master', title: 'Professor Master Dashboard', file: '/figures/professor_dashboard.png' }
  ];

  const activeChartObj = charts.find(c => c.id === activeChart);

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem', border: '1px solid var(--border-gold)' }}>
      {/* Header with Best Model Badge & Summary */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.35rem' }}>
        <div style={{ flex: '1 1 320px' }}>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.55rem', marginBottom: '0.3rem' }}>
            <Award size={22} style={{ color: 'var(--gold-primary)', flexShrink: 0 }} />
            <h3 style={{ fontSize: '1.22rem', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
              AI Model Evaluation &amp; Empirical Benchmarks
            </h3>
            <span
              style={{
                background: 'rgba(16, 185, 129, 0.15)',
                color: 'var(--accent-emerald)',
                fontSize: '0.72rem',
                fontWeight: 700,
                padding: '0.2rem 0.65rem',
                borderRadius: '20px',
                border: '1px solid rgba(16, 185, 129, 0.35)'
              }}
            >
              PROFESSOR-READY
            </span>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
            Rigorous cross-corpus empirical evaluation on 5,544 pairs and 734 unseen test samples across 3 distinct neural architectures (MLP with Feature Attention, Deep Feature-Fusion Attention Network, and Siamese Dual-Tower Cross-Attention Network).
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            background: 'rgba(197, 155, 76, 0.14)',
            border: '1px solid var(--border-gold)',
            color: 'var(--gold-light)',
            padding: '0.55rem 1rem',
            borderRadius: '10px',
            cursor: 'pointer',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.84rem',
            fontWeight: 650,
            transition: 'background-color 0.2s ease, border-color 0.2s ease'
          }}
        >
          {isExpanded ? (
            <>Hide Detailed Visual Charts <ChevronUp size={16} /></>
          ) : (
            <>Explore Visual Charts ({charts.length}) <ChevronDown size={16} /></>
          )}
        </button>
      </div>

      {/* Top Level Summary KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 175px), 1fr))', gap: '0.9rem', marginBottom: '1.5rem' }}>
        {/* Card 1: Best Model */}
        <div className="inset-panel" style={{ borderColor: 'rgba(197, 155, 76, 0.38)', padding: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--gold-primary)', fontSize: '0.73rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
            <Award size={14} /> Best Model
          </div>
          <div style={{ fontSize: '1.02rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.25, marginBottom: '0.2rem' }}>
            Deep Feature-Fusion Attention Network
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Multi-Modal Group Attention
          </div>
        </div>

        {/* Card 2: Test Accuracy */}
        <div className="inset-panel" style={{ borderColor: 'rgba(16, 185, 129, 0.38)', padding: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-emerald)', fontSize: '0.73rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
            <TrendingUp size={14} /> Test Accuracy
          </div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-emerald)', lineHeight: 1.1, marginBottom: '0.2rem' }}>
            97.28%
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Before: 55.26% (<span style={{ color: 'var(--accent-emerald)', fontWeight: 700 }}>+42.0 pp</span>)
          </div>
        </div>

        {/* Card 3: F1-Score */}
        <div className="inset-panel" style={{ borderColor: 'rgba(168, 85, 247, 0.38)', padding: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-purple)', fontSize: '0.73rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
            <Zap size={14} /> Test F1-Score
          </div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-purple)', lineHeight: 1.1, marginBottom: '0.2rem' }}>
            0.9602
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Precision: 98.8% | Recall: 93.4%
          </div>
        </div>

        {/* Card 4: Research Papers */}
        <div className="inset-panel" style={{ borderColor: 'rgba(59, 130, 246, 0.38)', padding: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-blue)', fontSize: '0.73rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
            <BookOpen size={14} /> Research Papers
          </div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-blue)', lineHeight: 1.1, marginBottom: '0.2rem' }}>
            2,199
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            714 Relevant (OpenAlex API)
          </div>
        </div>

        {/* Card 5: Patent Prior-Art */}
        <div className="inset-panel" style={{ borderColor: 'rgba(245, 158, 11, 0.38)', padding: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-amber)', fontSize: '0.73rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
            <ShieldCheck size={14} /> Patents Ingested
          </div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-amber)', lineHeight: 1.1, marginBottom: '0.2rem' }}>
            343
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            241 Relevant (EPO OPS API)
          </div>
        </div>

        {/* Card 6: Research Gaps */}
        <div className="inset-panel" style={{ borderColor: 'rgba(239, 68, 68, 0.38)', padding: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-rose)', fontSize: '0.73rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
            <Target size={14} /> Research Gaps
          </div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-rose)', lineHeight: 1.1, marginBottom: '0.2rem' }}>
            6 Gaps
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            100% Evidence Grounded
          </div>
        </div>
      </div>

      {/* 3-Model Before vs After Benchmark Table */}
      <div style={{ overflowX: 'auto', marginBottom: isExpanded ? '1.5rem' : '0', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--bg-inset)', borderBottom: '1px solid var(--border-gold)' }}>
              <th style={{ padding: '0.7rem 0.85rem', color: 'var(--gold-light)', fontWeight: 700 }}>Architecture</th>
              <th style={{ padding: '0.7rem 0.85rem', color: 'var(--text-muted)', fontWeight: 700 }}>Before Acc</th>
              <th style={{ padding: '0.7rem 0.85rem', color: 'var(--text-muted)', fontWeight: 700 }}>After Acc</th>
              <th style={{ padding: '0.7rem 0.85rem', color: 'var(--accent-emerald)', fontWeight: 700 }}>Accuracy Gain</th>
              <th style={{ padding: '0.7rem 0.85rem', color: 'var(--text-muted)', fontWeight: 700 }}>Before F1</th>
              <th style={{ padding: '0.7rem 0.85rem', color: 'var(--text-muted)', fontWeight: 700 }}>After F1</th>
              <th style={{ padding: '0.7rem 0.85rem', color: 'var(--gold-light)', fontWeight: 700 }}>ROC-AUC</th>
              <th style={{ padding: '0.7rem 0.85rem', color: 'var(--text-muted)', fontWeight: 700 }}>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
              <td style={{ padding: '0.7rem 0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>Model 1: Multi-Layer Perceptron (MLP) with Feature Attention</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--text-muted)' }}>56.58%</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--text-main)', fontWeight: 700 }}>94.96%</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--accent-emerald)', fontWeight: 700 }}>+38.38 pp ▲</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--text-muted)' }}>0.5479</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--text-main)' }}>0.9287</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--gold-light)' }}>0.9707</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--accent-emerald)' }}>Early Stop @ Ep 45</td>
            </tr>

            <tr style={{ background: 'rgba(37, 99, 235, 0.08)', borderBottom: '1px solid rgba(37, 99, 235, 0.28)' }}>
              <td style={{ padding: '0.7rem 0.85rem', fontWeight: 700, color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Award size={15} style={{ color: 'var(--gold-primary)', flexShrink: 0 }} /> Model 2: Deep Feature-Fusion Attention Network
              </td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--text-muted)' }}>55.26%</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--accent-emerald)', fontWeight: 800 }}>97.28%</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--accent-emerald)', fontWeight: 800 }}>+42.02 pp ▲</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--text-muted)' }}>0.5854</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--accent-purple)', fontWeight: 800 }}>0.9602</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--gold-light)', fontWeight: 800 }}>0.9706</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--accent-emerald)', fontWeight: 700 }}>★ BEST GENERALIZER</td>
            </tr>

            <tr>
              <td style={{ padding: '0.7rem 0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>Model 3: Siamese Dual-Tower Network with Cross-Attention</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--text-muted)' }}>71.05%</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--text-main)', fontWeight: 700 }}>92.37%</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--accent-emerald)', fontWeight: 700 }}>+21.32 pp ▲</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--text-muted)' }}>0.7600</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--text-main)' }}>0.8951</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--gold-light)', fontWeight: 700 }}>0.9817</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--accent-emerald)' }}>Early Stop @ Ep 14</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Expandable Visual Charts Viewer */}
      {isExpanded && (
        <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-subtle)' }}>
          {/* Chart Tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
            {charts.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveChart(c.id)}
                style={{
                  background: activeChart === c.id ? 'var(--gold-gradient)' : 'var(--bg-chip)',
                  color: activeChart === c.id ? '#07090e' : 'var(--text-muted)',
                  border: `1px solid ${activeChart === c.id ? 'var(--gold-primary)' : 'var(--border-subtle)'}`,
                  padding: '0.45rem 0.85rem',
                  borderRadius: '8px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                {c.title}
              </button>
            ))}
          </div>

          {/* Active Chart Display */}
          <div style={{ background: '#ffffff', borderRadius: '12px', padding: '1rem', border: '1px solid var(--border-gold)', display: 'flex', justifyContent: 'center' }}>
            <img
              src={activeChartObj?.file}
              alt={activeChartObj?.title}
              style={{ maxWidth: '100%', maxHeight: '580px', objectFit: 'contain', borderRadius: '8px' }}
              loading="lazy"
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.7rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <span>Publication Resolution: 300 DPI High-Definition Academic Chart</span>
            <a
              href={activeChartObj?.file}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--gold-light)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontWeight: 600 }}
            >
              Open Full Resolution <Maximize2 size={13} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
