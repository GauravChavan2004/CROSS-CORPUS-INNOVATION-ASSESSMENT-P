import React, { useState, useEffect } from 'react';
import { analyzeIdea, downloadReportPdf } from './services/api';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WhySection from './components/WhySection';
import ModulesShowcase from './components/ModulesShowcase';
import EnvironmentSection from './components/EnvironmentSection';
import Dashboard3DSpotlight from './components/Dashboard3DSpotlight';

import IdeaForm from './components/IdeaForm';
import PaperResults from './components/PaperResults';
import PatentResults from './components/PatentResults';
import CrossCorpusGraph from './components/CrossCorpusGraph';
import Innovation3DGraph from './components/Innovation3DGraph';
import GapAnalysis from './components/GapAnalysis';
import ScoreBreakdown from './components/ScoreBreakdown';
import OpportunityCards from './components/OpportunityCards';
import EvidencePanel from './components/EvidencePanel';
import ModelEvaluationDashboard from './components/ModelEvaluationDashboard';

import {
  ShieldAlert,
  Lightbulb,
  Box,
  BookOpen,
  ShieldCheck,
  Network,
  Target,
  FileText,
  Database,
  AlertTriangle,
  Download,
  CheckCircle2,
  Award
} from 'lucide-react';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [downloadingReport, setDownloadingReport] = useState(false);
  const [reportFeedback, setReportFeedback] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const scrollToAssessment = () => {
    const el = document.getElementById('live-assessment');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollTo3D = () => {
    if (result) {
      setActiveTab('3d-graph');
      scrollToAssessment();
    } else {
      const el = document.getElementById('3d-universe');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreModule = (actionKey) => {
    setActiveTab(actionKey);
    scrollToAssessment();
  };

  const handleAnalyze = async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const data = await analyzeIdea(payload);
      setResult(data);
      setActiveTab('overview');
      setTimeout(() => {
        const resultsEl = document.getElementById('analysis-results-anchor');
        if (resultsEl) resultsEl.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError(err.message || 'Pipeline execution failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadReport = async () => {
    if (!result?.analysis_id) return;
    setDownloadingReport(true);
    setReportFeedback(null);
    try {
      await downloadReportPdf(result.analysis_id, result.parsed_idea?.original_text);
      setReportFeedback({
        type: 'success',
        message: 'Complete research analysis report PDF generated and downloaded successfully!'
      });
    } catch (err) {
      setReportFeedback({
        type: 'error',
        message: err.message || 'Failed to download complete research report PDF.'
      });
    } finally {
      setDownloadingReport(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Sticky Responsive Navbar */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onNavigateToAssessment={scrollToAssessment}
        onNavigateTo3D={scrollTo3D}
      />

      <main style={{ flex: 1 }}>
        {/* Hero Section */}
        <HeroSection
          onRunAssessment={scrollToAssessment}
          onExplore3D={scrollTo3D}
        />

        {/* Value Proposition / Why Dual-Corpus */}
        <WhySection />

        {/* 3 Core System Architecture Modules */}
        <ModulesShowcase
          onExploreModule={handleExploreModule}
        />

        {/* 3-Environment Ecosystem */}
        <EnvironmentSection />

        {/* Dedicated 3D Animated Dashboard Section */}
        <Dashboard3DSpotlight
          onLaunch3DUniverse={scrollTo3D}
        />

        {/* Live Cross-Corpus Assessment Engine */}
        <section className="section-wrapper section-bordered" id="live-assessment" style={{ paddingBottom: '2.5rem' }}>
          <div className="section-header">
            <span className="section-tag">LIVE OPERATIONAL PLATFORM</span>
            <h2 className="section-heading">Cross-Corpus Assessment Engine</h2>
            <p className="section-subtext">
              Submit a hypothesis to evaluate scientific literature grounding, patent claim boundaries, unexploited research gaps, and view the animated 3D universe.
            </p>
          </div>

          {/* Interactive Idea Submission Form */}
          <IdeaForm onSubmit={handleAnalyze} loading={loading} />

          {/* Error Alert */}
          {error && (
            <div
              role="alert"
              style={{
                background: 'rgba(244, 63, 94, 0.14)',
                border: '1px solid rgba(244, 63, 94, 0.42)',
                borderRadius: '12px',
                padding: '1.15rem 1.35rem',
                color: 'var(--accent-rose)',
                marginBottom: '2rem',
                fontSize: '0.94rem'
              }}
            >
              <strong style={{ fontSize: '1rem' }}>Analysis Pipeline Error:</strong> {error}
            </div>
          )}

          <div id="analysis-results-anchor"></div>

          {/* Active Analysis Results Display */}
          {result && (
            <div>
              {/* Parsed Idea Overview Badge */}
              <div
                className="glass-panel"
                style={{
                  padding: '1.35rem 1.5rem',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderColor: 'var(--border-gold)'
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', alignItems: 'center' }}>
                  <span className="tag tag-gold">
                    Analysis ID: {result.analysis_id}
                  </span>
                  <span className="tag tag-purple">
                    Domain: {result.parsed_idea?.domain || 'Cross-Domain'}
                  </span>
                  <span
                    className="tag"
                    style={{
                      background: result.metadata?.data_mode === 'live' ? 'rgba(16, 185, 129, 0.18)' : 'var(--bg-chip)',
                      color: result.metadata?.data_mode === 'live' ? 'var(--accent-emerald)' : 'var(--text-muted)',
                      border: `1px solid ${result.metadata?.data_mode === 'live' ? 'rgba(16, 185, 129, 0.38)' : 'var(--border-subtle)'}`
                    }}
                  >
                    <Database size={13} />
                    {result.metadata?.data_mode === 'live' ? 'Live APIs (OpenAlex & EPO OPS)' : 'Mock Deterministic Fixtures'}
                  </span>
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  Target Technology: <strong style={{ color: 'var(--text-main)' }}>{result.parsed_idea?.proposed_technology || 'Proposed Concept'}</strong>
                </div>
              </div>

              {/* Warnings Alert */}
              {result.warnings && result.warnings.length > 0 && (
                <div
                  role="status"
                  style={{
                    background: 'rgba(245, 158, 11, 0.14)',
                    border: '1px solid rgba(245, 158, 11, 0.4)',
                    borderRadius: '12px',
                    padding: '1.2rem 1.35rem',
                    color: theme === 'dark' ? '#fbbf24' : '#92400e',
                    marginBottom: '1.5rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                    <AlertTriangle size={18} /> Provider Execution Warning (Status: {result.status})
                  </div>
                  <ul style={{ paddingLeft: '1.4rem', margin: 0, fontSize: '0.88rem' }}>
                    {result.warnings.map((w, idx) => (
                      <li key={idx}>{w}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* RESEARCH ANALYSIS COMPLETE & DOWNLOAD COMPLETE RESEARCH REPORT BANNER */}
              <div
                className="glass-panel"
                style={{
                  padding: '1.65rem 1.85rem',
                  marginBottom: '1.75rem',
                  borderRadius: '16px',
                  border: '1px solid rgba(13, 148, 136, 0.45)',
                  background: theme === 'dark'
                    ? 'linear-gradient(135deg, rgba(13, 148, 136, 0.16) 0%, rgba(30, 58, 138, 0.24) 100%)'
                    : 'linear-gradient(135deg, rgba(13, 148, 136, 0.08) 0%, rgba(30, 58, 138, 0.08) 100%)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1.35rem',
                  boxShadow: '0 8px 30px rgba(13, 148, 136, 0.14)'
                }}
              >
                <div style={{ flex: '1 1 320px' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      color: theme === 'dark' ? '#2dd4bf' : '#0f766e',
                      textTransform: 'uppercase',
                      marginBottom: '0.5rem',
                      background: 'rgba(13, 148, 136, 0.2)',
                      padding: '0.3rem 0.75rem',
                      borderRadius: '6px',
                      border: '1px solid rgba(45, 212, 191, 0.35)'
                    }}
                  >
                    <CheckCircle2 size={15} /> RESEARCH ANALYSIS COMPLETE
                  </div>
                  <h3 style={{ fontSize: 'clamp(1.15rem, 2vw, 1.38rem)', fontWeight: 800, color: 'var(--text-main)', margin: '0.2rem 0 0.4rem 0' }}>
                    Complete Cross-Corpus Innovation Assessment Report
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0, maxWidth: '680px', lineHeight: 1.55 }}>
                    Empirically synthesized across {result.papers?.length || 0} OpenAlex papers, {result.patents?.length || 0} EPO patents, {result.relationships?.length || 0} Siamese neural relationships, {result.gaps?.length || 0} identified research gaps, and 6-factor innovation scoring.
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    className="btn-download-report-main"
                    onClick={handleDownloadReport}
                    disabled={downloadingReport}
                    title="Generate and download complete 16-section research analysis report PDF"
                  >
                    <Download size={18} />
                    {downloadingReport ? 'GENERATING REPORT PDF...' : 'DOWNLOAD COMPLETE RESEARCH REPORT'}
                  </button>
                </div>
              </div>

              {/* Report Download Notification */}
              {reportFeedback && (
                <div
                  role="status"
                  style={{
                    fontSize: '0.88rem',
                    padding: '0.8rem 1.2rem',
                    borderRadius: '10px',
                    marginBottom: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: reportFeedback.type === 'success' ? 'rgba(16, 185, 129, 0.16)' : 'rgba(239, 68, 68, 0.16)',
                    color: reportFeedback.type === 'success' ? (theme === 'dark' ? '#34d399' : '#047857') : (theme === 'dark' ? '#f87171' : '#b91c1c'),
                    border: `1px solid ${reportFeedback.type === 'success' ? 'rgba(16, 185, 129, 0.35)' : 'rgba(239, 68, 68, 0.35)'}`
                  }}
                >
                  {reportFeedback.type === 'success' ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
                  {reportFeedback.message}
                </div>
              )}

              {/* Results Navigation Tabs */}
              <div className="tab-bar" role="tablist" aria-label="Analysis Result Views">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'overview'}
                  className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                  onClick={() => setActiveTab('overview')}
                >
                  <Lightbulb size={16} /> Overview &amp; Recommendations
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === '3d-graph'}
                  className={`tab-btn ${activeTab === '3d-graph' ? 'active' : ''}`}
                  onClick={() => setActiveTab('3d-graph')}
                >
                  <Box size={16} style={{ color: 'var(--gold-primary)' }} />
                  <strong>3D Animated Universe</strong>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'papers'}
                  className={`tab-btn ${activeTab === 'papers' ? 'active' : ''}`}
                  onClick={() => setActiveTab('papers')}
                >
                  <BookOpen size={16} /> Research Papers ({result.papers?.length || 0})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'patents'}
                  className={`tab-btn ${activeTab === 'patents' ? 'active' : ''}`}
                  onClick={() => setActiveTab('patents')}
                >
                  <ShieldCheck size={16} /> Patent Literature ({result.patents?.length || 0})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'graph'}
                  className={`tab-btn ${activeTab === 'graph' ? 'active' : ''}`}
                  onClick={() => setActiveTab('graph')}
                >
                  <Network size={16} /> Cross-Corpus Matrix ({result.relationships?.length || 0})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'gaps'}
                  className={`tab-btn ${activeTab === 'gaps' ? 'active' : ''}`}
                  onClick={() => setActiveTab('gaps')}
                >
                  <Target size={16} /> Gap Analysis ({result.gaps?.length || 0})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'evidence'}
                  className={`tab-btn ${activeTab === 'evidence' ? 'active' : ''}`}
                  onClick={() => setActiveTab('evidence')}
                >
                  <FileText size={16} /> Evidence Inspector ({result.evidence?.length || 0})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'models'}
                  className={`tab-btn ${activeTab === 'models' ? 'active' : ''}`}
                  onClick={() => setActiveTab('models')}
                >
                  <Award size={16} style={{ color: 'var(--gold-primary)' }} /> <strong>Model Benchmarks</strong>
                </button>
              </div>

              {/* Tab Panels */}
              {activeTab === 'overview' && (
                <div>
                  <ModelEvaluationDashboard />
                  {result.recommendations?.length > 0 && result.recommendations[0].assessment_factors && (
                    <ScoreBreakdown factors={result.recommendations[0].assessment_factors} />
                  )}
                  <Innovation3DGraph result={result} />
                  <OpportunityCards recommendations={result.recommendations || []} />
                </div>
              )}

              {activeTab === 'models' && <ModelEvaluationDashboard />}
              {activeTab === '3d-graph' && <Innovation3DGraph result={result} />}
              {activeTab === 'papers' && <PaperResults papers={result.papers || []} />}
              {activeTab === 'patents' && <PatentResults patents={result.patents || []} />}
              {activeTab === 'graph' && <CrossCorpusGraph relationships={result.relationships || []} />}
              {activeTab === 'gaps' && <GapAnalysis gaps={result.gaps || []} />}
              {activeTab === 'evidence' && <EvidencePanel evidence={result.evidence || []} />}
            </div>
          )}

          {/* Operational & Legal Disclaimer Banner */}
          <div className="disclaimer-banner">
            <ShieldAlert size={22} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--gold-primary)' }} />
            <div>
              <strong>Operational &amp; Legal Disclaimer:</strong> The system is a research and decision-support prototype. It MUST NOT claim to establish legal patentability, legal freedom to operate, automated patent filing, or guaranteed commercial success. It clearly distinguishes preliminary computational assessments from decisions requiring legal, technical, intellectual-property, or commercial expertise.
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-top-row">
          <button
            type="button"
            className="brand-logo-wrap"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
          >
            <img
              src="/logo.png"
              alt="Cross-Corpus Innovation Assessment and Recommendation"
              className="brand-logo-img"
              style={{ height: '44px' }}
            />
          </button>

          <nav className="footer-nav-links" aria-label="Footer Navigation">
            <a href="#about" className="footer-nav-link">About Framework</a>
            <a href="#why" className="footer-nav-link">Why Dual-Corpus</a>
            <a href="#modules" className="footer-nav-link">Core Modules</a>
            <a href="#environments" className="footer-nav-link">3-Environments</a>
            <a href="#3d-universe" className="footer-nav-link">3D Animations</a>
            <a href="#live-assessment" className="footer-nav-link">Live Assessment</a>
          </nav>
        </div>

        {/* Project Information & Developer Credits Section */}
        <div
          className="glass-panel"
          style={{
            maxWidth: '1320px',
            margin: '0 auto 2rem auto',
            padding: '1.5rem 1.85rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1.5rem'
          }}
        >
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--gold-primary)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
              Academic Research &amp; Engineering Project
            </div>
            <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
              AI-Powered Innovation Recommendation System
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Cross-Corpus Innovation Assessment using Research Papers &amp; Patents
            </div>
          </div>

          <div
            className="inset-panel"
            style={{
              padding: '0.9rem 1.6rem',
              borderColor: 'var(--border-gold)'
            }}
          >
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--gold-primary)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
              Developed By
            </div>
            <ol style={{ margin: 0, paddingLeft: '1.25rem', color: 'var(--text-main)', fontSize: '0.92rem', fontWeight: 600, lineHeight: 1.6 }}>
              <li>Jamshed Ahmad</li>
              <li>Gaurav Chavan</li>
            </ol>
          </div>
        </div>

        <div style={{ maxWidth: '1320px', margin: '0 auto', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-dim)', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.5rem', lineHeight: 1.6 }}>
          <div style={{ marginBottom: '0.35rem' }}>
            Developed by <strong>Jamshed Ahmad</strong> &amp; <strong>Gaurav Chavan</strong> | AI-Powered Innovation Recommendation System
          </div>
          <div>
            © 2026 An Evidence-Grounded AI Framework for Cross-Corpus Innovation Assessment and Recommendation Using Research Papers and Patents. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
