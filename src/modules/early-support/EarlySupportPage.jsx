import React, { useState, useEffect } from 'react';
import {
  BrainCircuit,
  ShieldCheck,
  Lock,
  AlertCircle,
  CheckCircle2,
  BarChart3,
  Layers,
  Info,
  HelpCircle,
  RefreshCw,
  ArrowRight,
  HeartHandshake,
  FileText
} from 'lucide-react';
import { apiClient } from '../../services/api';

const FEATURE_SCHEMA = [
  { name: 'stress_score', scale: '1–5', direction: 'Higher = more stress', desc: 'Self-reported general stress level over the past 7 days.' },
  { name: 'academic_pressure', scale: '1–5', direction: 'Higher = more pressure', desc: 'Perceived pressure from exams, grades, or academic expectations.' },
  { name: 'sleep_quality', scale: '1–5', direction: 'Higher = better sleep', desc: 'Self-rated sleep restfulness and consistency.' },
  { name: 'loneliness_score', scale: '1–5', direction: 'Higher = more lonely', desc: 'Feeling isolated or disconnected from peers/campus.' },
  { name: 'concentration_difficulty', scale: '1–5', direction: 'Higher = more difficulty', desc: 'Trouble focusing on lectures, reading, or tasks.' },
  { name: 'daily_functioning_difficulty', scale: '1–5', direction: 'Higher = more difficulty', desc: 'Difficulty managing daily routines (meals, hygiene, attendance).' },
  { name: 'social_support_score', scale: '1–5', direction: 'Higher = more support', desc: 'Perceived availability of trusted friends, family, or mentors.' },
  { name: 'workload_overwhelm', scale: '1–5', direction: 'Higher = more overwhelmed', desc: 'Feeling unable to keep up with coursework and deadlines.' },
];

export default function EarlySupportPage({ onNavigate, onOpenCrisis }) {
  const [mlStatus, setMlStatus] = useState({ loading: true, available: false, message: '', error: '' });
  const [modelInfo, setModelInfo] = useState(null);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'features' | 'models' | 'ethics'

  const checkBackendStatus = async () => {
    setMlStatus((prev) => ({ ...prev, loading: true, error: '' }));
    const statusRes = await apiClient.getMlStatus();
    if (!statusRes.ok) {
      setMlStatus({
        loading: false,
        available: false,
        message: 'FastAPI ML service is currently offline or not connected.',
        error: statusRes.error,
      });
      return;
    }

    const infoRes = await apiClient.getMlModelInfo();
    setMlStatus({
      loading: false,
      available: Boolean(statusRes.data?.model_available),
      message: statusRes.data?.message || 'Status retrieved.',
      error: '',
    });
    if (infoRes.ok) {
      setModelInfo(infoRes.data);
    }
  };

  useEffect(() => {
    checkBackendStatus();
  }, []);

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 animate-fadeIn">
      {/* Header */}
      <section className="space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-lavender-light text-lavender-dark text-xs font-semibold">
          <BrainCircuit className="w-4 h-4" />
          <span>Research Prototype • Explainable Wellbeing Support</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-cocoa-800 tracking-tight">
          MANASU EARLY SUPPORT
        </h1>
        <p className="text-sm sm:text-base text-cocoa-600 max-w-3xl leading-relaxed">
          An explainable, privacy-first machine learning research module investigating whether changes in voluntarily reported student wellbeing over time can help estimate when a student may want additional emotional or wellbeing support.
        </p>
      </section>

      {/* Experimental & Non-Diagnostic Notice */}
      <section className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs text-amber-950 flex items-start space-x-3.5">
        <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-amber-900 text-sm">
            Research Prototype Notice — Not a Medical or Diagnostic System
          </p>
          <p className="leading-relaxed">
            MANASU EARLY SUPPORT does <strong>not</strong> diagnose mental health conditions, predict suicide risk, or replace qualified clinicians. Access to crisis support and wellbeing resources is <strong>never</strong> restricted or gated by model outputs. Institutional ethics approval and qualified professional review are required before collecting real student research data.
          </p>
        </div>
      </section>

      {/* Live Backend Model Status Card */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-peach-200 shadow-warm-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${mlStatus.available ? 'bg-sage-light text-sage-dark' : 'bg-peach-100 text-terracotta-600'}`}>
              {mlStatus.available ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-cocoa-800">
                ML Service & Model Availability
              </h2>
              <p className="text-xs text-cocoa-500">
                {mlStatus.loading
                  ? 'Checking FastAPI ML backend...'
                  : mlStatus.available
                  ? 'Validated model loaded and ready.'
                  : mlStatus.message}
              </p>
            </div>
          </div>

          <button
            onClick={checkBackendStatus}
            className="px-4 py-2 rounded-xl border border-peach-300 hover:bg-peach-50 text-xs font-bold text-cocoa-700 flex items-center space-x-1.5 transition self-start sm:self-auto"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${mlStatus.loading ? 'animate-spin' : ''}`} />
            <span>Refresh Status</span>
          </button>
        </div>

        {!mlStatus.available && !mlStatus.loading && (
          <div className="p-4 rounded-2xl bg-cream-50 border border-peach-200 text-xs text-cocoa-700 space-y-2">
            <p className="font-semibold text-cocoa-800">Why are predictions currently unavailable?</p>
            <p>
              In accordance with our strict anti-fabrication policy, NAMMA MANASU never generates fake predictions or hardcoded accuracy numbers. Predictions remain disabled until longitudinal, consented student check-in data is collected and a candidate model (Logistic Regression, Random Forest, or XGBoost) passes time-aware and student-aware validation.
            </p>
            {mlStatus.error && (
              <p className="text-[11px] text-cocoa-500 font-mono">
                Backend note: {mlStatus.error}
              </p>
            )}
          </div>
        )}

        {modelInfo && (
          <div className="p-4 rounded-2xl bg-sage-light/40 border border-sage-soft text-xs text-cocoa-800">
            <p className="font-bold">Active Model Metadata:</p>
            <p>Model: {modelInfo.model_name || 'N/A'} • Version: {modelInfo.version || 'N/A'}</p>
          </div>
        )}
      </section>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-peach-200 pb-4">
        {[
          { id: 'overview', label: 'Research Question & Target', icon: HelpCircle },
          { id: 'features', label: 'Feature Schema (8+ Temporal)', icon: Layers },
          { id: 'models', label: 'Models & SHAP Explainability', icon: BarChart3 },
          { id: 'ethics', label: 'Privacy & Ethics Safeguards', icon: Lock },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-warm ${
                isActive
                  ? 'bg-terracotta-500 text-cream-50 shadow-warm-sm'
                  : 'bg-white hover:bg-peach-100 text-cocoa-700 border border-peach-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-peach-200 shadow-warm-sm space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-terracotta-600">
              Primary Research Question
            </span>
            <h3 className="text-xl font-display font-bold text-cocoa-800 leading-snug">
              "Can changes in students' self-reported wellbeing over time help identify when they may want additional support in the near future?"
            </h3>
            <p className="text-xs sm:text-sm text-cocoa-600 leading-relaxed">
              Rather than relying on single-point snapshots, this research investigates longitudinal trajectories across weekly voluntary check-ins.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-peach-200 shadow-warm-sm space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-lavender-dark">
              Prediction Target: future_support_need
            </span>
            <h3 className="text-xl font-display font-bold text-cocoa-800">
              Voluntary Self-Reported Support Need
            </h3>
            <p className="text-xs sm:text-sm text-cocoa-600 leading-relaxed">
              Represented by a student's voluntary answer to: <em>"During the past seven days, did you feel you needed additional emotional or wellbeing support?"</em>
            </p>
            <ul className="space-y-1.5 text-xs text-cocoa-700 bg-cream-50 p-4 rounded-2xl border border-peach-100">
              <li>• <strong>Yes = 1</strong> (Student reported wanting additional support)</li>
              <li>• <strong>No = 0</strong> (Student reported not needing additional support)</li>
              <li>• <strong>Not answered = Missing label</strong> (Excluded from supervised training, never treated as 0)</li>
            </ul>
          </div>
        </section>
      )}

      {/* Tab 2: Features */}
      {activeTab === 'features' && (
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-peach-200 shadow-warm-sm space-y-6">
          <div>
            <h3 className="text-xl font-display font-bold text-cocoa-800">
              Documented Candidate Feature Schema
            </h3>
            <p className="text-xs sm:text-sm text-cocoa-500 mt-1">
              All 8 structured features use a 1–5 scale. Missing responses are preserved as missing and never treated as evidence of distress. Private journal text is never used as an ML feature.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FEATURE_SCHEMA.map((f) => (
              <div key={f.name} className="p-4 rounded-2xl bg-cream-50 border border-peach-100 space-y-1">
                <div className="flex items-center justify-between">
                  <code className="text-xs font-bold text-terracotta-700 bg-peach-100 px-2 py-0.5 rounded-md">
                    {f.name}
                  </code>
                  <span className="text-[11px] font-semibold text-cocoa-500">Scale: {f.scale}</span>
                </div>
                <p className="text-xs text-cocoa-700 pt-1">{f.desc}</p>
                <p className="text-[10px] text-cocoa-400">{f.direction}</p>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-lavender-light/40 border border-lavender-soft text-xs text-cocoa-800 space-y-1">
            <p className="font-bold">Temporal Features (Computed when longitudinal history exists):</p>
            <p>
              Current value, 7-day average, 28-day average, week-over-week change, direction of change, number of completed check-ins, and support gap indicators.
            </p>
          </div>
        </section>
      )}

      {/* Tab 3: Models & SHAP */}
      {activeTab === 'models' && (
        <section className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-peach-200 shadow-warm-sm space-y-4">
            <h3 className="text-xl font-display font-bold text-cocoa-800">
              Candidate Models & Honest Validation
            </h3>
            <p className="text-xs sm:text-sm text-cocoa-600 leading-relaxed">
              The Python ML pipeline (`ml-service/`) compares three models using student-level and time-aware splitting (preventing records from the same student from leaking across train and test sets):
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-cream-50 border border-peach-200 space-y-1">
                <span className="text-xs font-bold text-cocoa-800">1. Logistic Regression</span>
                <p className="text-xs text-cocoa-600">Interpretable linear baseline with class-weight balancing.</p>
              </div>
              <div className="p-4 rounded-2xl bg-cream-50 border border-peach-200 space-y-1">
                <span className="text-xs font-bold text-cocoa-800">2. Random Forest</span>
                <p className="text-xs text-cocoa-600">Non-linear ensemble comparison model.</p>
              </div>
              <div className="p-4 rounded-2xl bg-cream-50 border border-peach-200 space-y-1">
                <span className="text-xs font-bold text-cocoa-800">3. XGBoost Classifier</span>
                <p className="text-xs text-cocoa-600">Primary candidate with binary:logistic objective and regularization.</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-peach-200 shadow-warm-sm space-y-3">
            <h3 className="text-xl font-display font-bold text-cocoa-800">
              SHAP Explainability (Attribution ≠ Causation)
            </h3>
            <p className="text-xs sm:text-sm text-cocoa-600 leading-relaxed">
              We use <code>shap.TreeExplainer</code> for XGBoost to generate global feature importance summaries, beeswarm plots, bar plots, and individual prediction waterfall explanations. SHAP values explain how features contributed to a model output—they do <strong>not</strong> prove causation and are never presented as a clinical explanation.
            </p>
          </div>
        </section>
      )}

      {/* Tab 4: Ethics */}
      {activeTab === 'ethics' && (
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-peach-200 shadow-warm-sm space-y-4">
          <h3 className="text-xl font-display font-bold text-cocoa-800">
            Privacy, Consent & Student-First Safeguards
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-sm text-cocoa-700 leading-relaxed">
            <li>• <strong>Explicit Informed Consent:</strong> Check-in data is only used for research if a student explicitly opts in, and consent can be withdrawn at any time.</li>
            <li>• <strong>Pseudonymous Separation:</strong> Account identity is strictly separated from pseudonymous research records.</li>
            <li>• <strong>No Stigmatizing Labels:</strong> Never displays labels like "High-risk student", "Suicidal", or "Depression detected".</li>
            <li>• <strong>No Administrative Exposure:</strong> Individual predictions are never exposed to teachers, administrators, or other students.</li>
            <li>• <strong>Always-Available Support:</strong> Students can access helplines and crisis support regardless of any model output.</li>
          </ul>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('journal')}
              className="px-5 py-2.5 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 text-xs font-bold transition"
            >
              Go to Voluntary Check-In
            </button>
            <button
              onClick={onOpenCrisis}
              className="px-5 py-2.5 rounded-xl border border-peach-300 hover:bg-peach-50 text-cocoa-800 text-xs font-bold transition"
            >
              Immediate Crisis Support
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
