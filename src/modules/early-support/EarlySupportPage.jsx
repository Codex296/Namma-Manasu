import React, { useState, useEffect } from 'react';
import {
  BrainCircuit,
  Info,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Lock,
  CheckCircle2,
} from 'lucide-react';
import { apiClient } from '../../services/api';

const FEATURE_SCHEMA = [
  { name: 'stress_score', scale: '1–5', desc: 'Self-reported general stress over the past 7 days.' },
  { name: 'academic_pressure', scale: '1–5', desc: 'Perceived pressure from exams, grades, or deadlines.' },
  { name: 'sleep_quality', scale: '1–5', desc: 'Self-rated sleep restfulness and consistency.' },
  { name: 'loneliness_score', scale: '1–5', desc: 'Feeling isolated or disconnected from peers.' },
  { name: 'concentration_difficulty', scale: '1–5', desc: 'Trouble focusing on lectures or reading.' },
  { name: 'daily_functioning_difficulty', scale: '1–5', desc: 'Difficulty managing daily routines.' },
  { name: 'social_support_score', scale: '1–5', desc: 'Perceived availability of trusted people.' },
  { name: 'workload_overwhelm', scale: '1–5', desc: 'Feeling unable to keep up with coursework.' },
];

export default function EarlySupportPage({ onNavigate, onOpenCrisis }) {
  const [mlStatus, setMlStatus] = useState({ loading: true, available: false, message: '' });
  const [modelInfo, setModelInfo] = useState(null);
  const [openSection, setOpenSection] = useState(null); // progressive disclosure: 'methodology' | 'features' | 'models' | null

  const checkBackendStatus = async () => {
    setMlStatus((prev) => ({ ...prev, loading: true }));
    const statusRes = await apiClient.getMlStatus();
    if (!statusRes.ok) {
      setMlStatus({
        loading: false,
        available: false,
        message: 'The FastAPI research service is not currently connected.',
      });
      return;
    }

    const infoRes = await apiClient.getMlModelInfo();
    setMlStatus({
      loading: false,
      available: Boolean(statusRes.data?.model_available),
      message: statusRes.data?.message || 'Status retrieved.',
    });
    if (infoRes.ok && infoRes.data?.model_available) {
      setModelInfo(infoRes.data);
    }
  };

  useEffect(() => {
    checkBackendStatus();
  }, []);

  const toggleSection = (id) => {
    setOpenSection((prev) => (prev === id ? null : id));
  };

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto space-y-10">
      {/* 1. Simple Page Heading & 2. Short Understandable Introduction */}
      <header className="space-y-4">
        <div className="inline-flex items-center space-x-2 text-xs font-semibold text-lavender-deep">
          <BrainCircuit className="w-4 h-4" />
          <span>Research Prototype</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-semibold text-slate-deep">
          MANASU EARLY SUPPORT
        </h1>
        <p className="text-base text-slate-soft leading-relaxed">
          An explainable, privacy-first research module exploring whether changes in voluntary weekly check-ins can help identify when a student may want additional emotional or wellbeing support.
        </p>
      </header>

      {/* 3. Subtle Research Prototype Notice */}
      <section className="p-5 rounded-2xl bg-lavender-mist/70 border border-lavender-lilac flex items-start space-x-3 text-sm text-slate-deep">
        <Info className="w-5 h-5 text-lavender-deep shrink-0 mt-0.5" />
        <p className="leading-relaxed text-xs sm:text-sm text-slate-soft">
          <strong className="text-slate-deep">Research prototype, not medical advice.</strong> This module does not diagnose conditions, predict suicide risk, or replace qualified professionals. Support resources are always available regardless of any model output.
        </p>
      </section>

      {/* 4. Clean Model Availability Section & 5. Simple Explanation */}
      <section className="p-6 sm:p-8 rounded-2xl bg-pure border border-lavender-lilac/70 shadow-calm-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display font-semibold text-lg text-slate-deep">
              Model Availability
            </h2>
            <p className="text-xs sm:text-sm text-slate-soft">
              {mlStatus.loading
                ? 'Checking backend service...'
                : mlStatus.available
                ? 'A validated model is currently loaded.'
                : 'Predictions are currently unavailable.'}
            </p>
          </div>
          <button
            onClick={checkBackendStatus}
            className="px-3.5 py-2 rounded-xl border border-lavender-lilac hover:bg-cloud text-xs font-semibold text-slate-deep flex items-center space-x-1.5 transition-calm self-start sm:self-auto"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${mlStatus.loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>

        {!mlStatus.available && !mlStatus.loading && (
          <p className="text-xs sm:text-sm text-slate-soft leading-relaxed pt-2 border-t border-lavender-lilac/40">
            Predictions remain disabled until sufficient consented, longitudinal student check-in data is collected and a candidate model passes time-aware and student-level validation. We never fabricate predictions or display placeholder accuracy numbers.
          </p>
        )}

        {modelInfo && (
          <div className="p-3.5 rounded-xl bg-sky-pale/50 border border-sky-muted/60 text-xs text-slate-deep flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-lavender-deep shrink-0" />
            <span>Active model: {modelInfo.selected_model}</span>
          </div>
        )}
      </section>

      {/* 6. Progressive Disclosure for Technical Details */}
      <section className="space-y-3">
        <h2 className="text-lg font-display font-semibold text-slate-deep">
          Research Methodology & Technical Details
        </h2>

        {/* Accordion 1: Research Question & Target */}
        <div className="rounded-2xl bg-pure border border-lavender-lilac/70 overflow-hidden">
          <button
            onClick={() => toggleSection('methodology')}
            className="w-full p-5 text-left flex items-center justify-between font-semibold text-sm text-slate-deep hover:bg-cloud transition-calm"
          >
            <span>Research Question & Prediction Target</span>
            {openSection === 'methodology' ? <ChevronUp className="w-4 h-4 text-slate-soft" /> : <ChevronDown className="w-4 h-4 text-slate-soft" />}
          </button>
          {openSection === 'methodology' && (
            <div className="px-5 pb-5 pt-2 border-t border-lavender-lilac/40 space-y-3 text-xs sm:text-sm text-slate-soft leading-relaxed">
              <p>
                <strong className="text-slate-deep">Research Question:</strong> "Can changes in students' self-reported wellbeing over time help identify when they may want additional support in the near future?"
              </p>
              <p>
                <strong className="text-slate-deep">Target Variable (<code>future_support_need</code>):</strong> Voluntary answer to <em>"During the past seven days, did you feel you needed additional emotional or wellbeing support?"</em> (Yes = 1, No = 0, Not answered = missing label, never 0).
              </p>
            </div>
          )}
        </div>

        {/* Accordion 2: Feature Schema */}
        <div className="rounded-2xl bg-pure border border-lavender-lilac/70 overflow-hidden">
          <button
            onClick={() => toggleSection('features')}
            className="w-full p-5 text-left flex items-center justify-between font-semibold text-sm text-slate-deep hover:bg-cloud transition-calm"
          >
            <span>Feature Schema (8 Structured Scales + Temporal Features)</span>
            {openSection === 'features' ? <ChevronUp className="w-4 h-4 text-slate-soft" /> : <ChevronDown className="w-4 h-4 text-slate-soft" />}
          </button>
          {openSection === 'features' && (
            <div className="px-5 pb-5 pt-2 border-t border-lavender-lilac/40 space-y-3 text-xs text-slate-soft">
              <p>All 8 features use a 1–5 scale. Missing responses are preserved as missing and never treated as distress. Private journal text is never used.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {FEATURE_SCHEMA.map((f) => (
                  <div key={f.name} className="p-3 rounded-xl bg-cloud border border-lavender-lilac/40">
                    <code className="font-semibold text-slate-deep">{f.name}</code>
                    <p className="mt-1">{f.desc}</p>
                  </div>
                ))}
              </div>
              <p className="pt-1">
                <strong className="text-slate-deep">Temporal features:</strong> 7-day average, 28-day average, week-over-week change, direction of change, completed check-ins count, and support gap indicators.
              </p>
            </div>
          )}
        </div>

        {/* Accordion 3: Models & SHAP */}
        <div className="rounded-2xl bg-pure border border-lavender-lilac/70 overflow-hidden">
          <button
            onClick={() => toggleSection('models')}
            className="w-full p-5 text-left flex items-center justify-between font-semibold text-sm text-slate-deep hover:bg-cloud transition-calm"
          >
            <span>Candidate Models, Validation & SHAP Explainability</span>
            {openSection === 'models' ? <ChevronUp className="w-4 h-4 text-slate-soft" /> : <ChevronDown className="w-4 h-4 text-slate-soft" />}
          </button>
          {openSection === 'models' && (
            <div className="px-5 pb-5 pt-2 border-t border-lavender-lilac/40 space-y-3 text-xs sm:text-sm text-slate-soft leading-relaxed">
              <p>
                The Python pipeline (<code>ml-service/</code>) compares <strong className="text-slate-deep">Logistic Regression</strong> (baseline), <strong className="text-slate-deep">Random Forest</strong>, and <strong className="text-slate-deep">XGBoost Classifier</strong> using student-level and time-aware splitting to prevent data leakage.
              </p>
              <p>
                <strong className="text-slate-deep">SHAP Explainability:</strong> Uses <code>shap.TreeExplainer</code> for global importance, beeswarm, bar, and waterfall plots. SHAP values show feature attribution to a model output—they do not prove causation or provide clinical explanations.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 7. Privacy & Ethics Information */}
      <section className="p-6 sm:p-8 rounded-2xl bg-sky-pale/40 border border-sky-muted/60 space-y-3">
        <div className="flex items-center space-x-2 text-slate-deep font-semibold">
          <Lock className="w-4 h-4 text-lavender-deep" />
          <h2 className="font-display text-lg">Privacy & Ethics Commitments</h2>
        </div>
        <ul className="space-y-2 text-xs sm:text-sm text-slate-soft leading-relaxed">
          <li>• Explicit informed consent is required before check-in data is used for research, and consent can be withdrawn at any time.</li>
          <li>• Account identity is strictly separated from pseudonymous research records.</li>
          <li>• Individual predictions are never exposed to teachers, administrators, or other students.</li>
          <li>• You can always access <button onClick={onOpenCrisis} className="underline font-semibold text-slate-deep">crisis support</button> or <button onClick={() => onNavigate('helplines')} className="underline font-semibold text-slate-deep">helplines</button> regardless of any model output.</li>
        </ul>
      </section>
    </div>
  );
}
