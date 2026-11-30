import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  PhoneCall, 
  HeartHandshake, 
  Wind, 
  FileText, 
  Printer, 
  Download, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  Languages, 
  HelpCircle,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Volume2
} from 'lucide-react';
import { HELPLINES_DATA, HELPLINE_MYTHS_AND_FACTS } from '../../constants/helplinesData';
import { audioEngine } from '../../utils/audioEngine';

export default function CrisisSupportPage({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('immediate'); // 'immediate' | 'safety-plan' | 'faq'
  const [safetyPlan, setSafetyPlan] = useState({
    warningSigns: '',
    internalCoping: '',
    distractingPlaces: '',
    trustedPeople: '',
    professionalContacts: 'Tele-MANAS (14416) • Vandrevala (9999 666 555)',
    safeEnvironmentSteps: '',
  });
  const [planSaved, setPlanSaved] = useState(false);
  const [faqExpanded, setFaqExpanded] = useState({});

  // Load saved safety plan from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('namma_manasu_safety_plan');
      if (saved) {
        setSafetyPlan(JSON.parse(saved));
      }
    } catch {}
  }, []);

  const handleSaveSafetyPlan = () => {
    try {
      localStorage.setItem('namma_manasu_safety_plan', JSON.stringify(safetyPlan));
      setPlanSaved(true);
      setTimeout(() => setPlanSaved(false), 3000);
    } catch {}
  };

  const handlePrintPlan = () => {
    window.print();
  };

  const toggleFaq = (index) => {
    setFaqExpanded((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 animate-fadeIn">
      
      {/* Hero / Emergency Header */}
      <section className="bg-gradient-to-br from-terracotta-500 via-terracotta-600 to-terracotta-700 text-cream-50 rounded-3xl p-6 sm:p-10 shadow-warm-lg relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-peach-100/20 text-peach-100 text-xs font-semibold backdrop-blur-sm border border-peach-200/30">
            <span className="w-2 h-2 rounded-full bg-cream-50 animate-ping" />
            <span>Crisis & Emergency Lifeline Hub</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-bold leading-tight">
            You don't have to face this alone. Help is here right now.
          </h1>

          <p className="text-base sm:text-lg text-peach-100 leading-relaxed font-normal">
            If you are thinking of suicide, feeling utterly crushed by pressure, or can’t catch your breath, please pause. 
            These lifelines are <strong>100% free, confidential, available 24/7</strong>, and staffed by compassionate humans who want to listen.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href="tel:14416"
              className="px-6 py-3.5 rounded-2xl bg-cream-50 hover:bg-cream-100 text-terracotta-700 font-bold text-base shadow-warm-md flex items-center space-x-2 transition transform hover:-translate-y-0.5"
            >
              <PhoneCall className="w-5 h-5 text-terracotta-600" />
              <span>Call Tele-MANAS: 14416 (Toll-Free)</span>
            </a>
            <a
              href="tel:9999666555"
              className="px-6 py-3.5 rounded-2xl bg-terracotta-800 hover:bg-terracotta-900 text-cream-50 font-bold text-base border border-terracotta-400/50 flex items-center space-x-2 transition"
            >
              <PhoneCall className="w-5 h-5" />
              <span>Vandrevala: 9999 666 555</span>
            </a>
          </div>
        </div>

        {/* Decorative soft circles */}
        <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-terracotta-400/30 blur-3xl pointer-events-none" />
      </section>

      {/* Distinction Banner: Emergency Services vs General Support */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-red-50/80 border-2 border-red-200 flex items-start space-x-4">
          <div className="p-3 bg-red-100 text-red-700 rounded-xl shrink-0 mt-0.5">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-red-950 text-base">Immediate Physical Danger & Emergency</h2>
            <p className="text-xs text-red-800 mt-1 leading-relaxed">
              If someone is actively in physical harm, has ingested a harmful substance, or needs immediate hospital dispatch:
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href="tel:112"
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-red-700 hover:bg-red-800 text-white font-bold text-xs"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call 112 (National Emergency)</span>
              </a>
              <a
                href="tel:108"
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call 108 (Ambulance)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-sage-light/60 border-2 border-sage-soft flex items-start space-x-4">
          <div className="p-3 bg-sage-light text-sage-dark rounded-xl shrink-0 mt-0.5">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-cocoa-900 text-base">24/7 Emotional Crisis & Suicidal Ideation</h2>
            <p className="text-xs text-cocoa-700 mt-1 leading-relaxed">
              If your heart hurts, you feel hopeless, or you just need a compassionate person to listen without judgment:
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href="tel:14416"
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 font-bold text-xs"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Dial 14416 (Tele-MANAS)</span>
              </a>
              <a
                href="tel:18005990019"
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-cocoa-700 hover:bg-cocoa-800 text-cream-50 font-bold text-xs"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>1800-599-0019 (KIRAN)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <div className="flex border-b border-peach-200">
        <button
          onClick={() => setActiveTab('immediate')}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'immediate'
              ? 'border-terracotta-500 text-terracotta-700 bg-peach-100/40 rounded-t-xl'
              : 'border-transparent text-cocoa-500 hover:text-cocoa-800'
          }`}
        >
          Verified Lifelines (24/7)
        </button>
        <button
          onClick={() => setActiveTab('safety-plan')}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'safety-plan'
              ? 'border-terracotta-500 text-terracotta-700 bg-peach-100/40 rounded-t-xl'
              : 'border-transparent text-cocoa-500 hover:text-cocoa-800'
          }`}
        >
          My Personal Safety Plan
        </button>
        <button
          onClick={() => setActiveTab('faq')}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'faq'
              ? 'border-terracotta-500 text-terracotta-700 bg-peach-100/40 rounded-t-xl'
              : 'border-transparent text-cocoa-500 hover:text-cocoa-800'
          }`}
        >
          What Happens When I Call?
        </button>
      </div>

      {/* Tab 1: Immediate Lifelines Grid */}
      {activeTab === 'immediate' && (
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-2xl font-display font-bold text-cocoa-800">
                Official Verified Crisis Helplines
              </h2>
              <p className="text-xs text-cocoa-500">
                All numbers verified as active and toll-free / low-cost by mental health clinicians.
              </p>
            </div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-sage-light text-sage-dark text-xs font-semibold">
              <CheckCircle className="w-4 h-4" />
              <span>All records verified: November 2026</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HELPLINES_DATA.map((helpline) => (
              <div
                key={helpline.id}
                className="bg-white rounded-3xl p-6 border border-peach-200/90 shadow-warm-sm hover:shadow-warm-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-block px-2.5 py-1 text-[11px] font-bold rounded-lg bg-peach-100 text-terracotta-700">
                      {helpline.is24x7 ? '24/7 Available' : helpline.timing || 'Operational Hours'}
                    </span>
                    <span className="text-[10px] text-cocoa-400 font-medium">
                      Verified {helpline.verificationDate}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-cocoa-800 leading-snug">
                    {helpline.name}
                  </h3>
                  <p className="text-xs font-medium text-terracotta-600">
                    {helpline.operator}
                  </p>
                  <p className="text-xs text-cocoa-600 leading-relaxed">
                    {helpline.description}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {helpline.languages.slice(0, 4).map((lang, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded-md bg-cream-200 text-cocoa-700">
                        {lang}
                      </span>
                    ))}
                    {helpline.languages.length > 4 && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-cream-200 text-cocoa-500 font-medium">
                        +{helpline.languages.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-6 border-t border-peach-100 mt-6">
                  <a
                    href={`tel:${helpline.number.replace(/\s+/g, '')}`}
                    className="w-full py-3 px-4 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 font-bold text-sm flex items-center justify-center space-x-2 shadow-warm-sm transition group"
                  >
                    <PhoneCall className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span>Call {helpline.number}</span>
                  </a>
                  {helpline.altNumber && (
                    <a
                      href={`tel:${helpline.altNumber.replace(/\s+/g, '')}`}
                      className="w-full mt-2 py-2 px-3 rounded-lg text-center text-xs text-cocoa-600 hover:text-terracotta-700 hover:bg-peach-50 block transition font-medium"
                    >
                      Alt: {helpline.altNumber}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tab 2: Interactive 6-Step Safety Plan Builder */}
      {activeTab === 'safety-plan' && (
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-peach-200 shadow-warm-sm space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-peach-200 pb-6">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-lavender-light text-lavender-dark text-xs font-semibold mb-2">
                <FileText className="w-4 h-4" />
                <span>Evidence-Based Stanley-Brown Safety Plan</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-cocoa-800">
                Your Personal Crisis Safety Plan
              </h2>
              <p className="text-xs sm:text-sm text-cocoa-600 mt-1 max-w-2xl">
                A safety plan is a personalized, written list of coping strategies and resources you can use when you are in a suicidal crisis or experiencing intense emotional agony. Fill it out when feeling calm.
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={handlePrintPlan}
                className="px-4 py-2.5 rounded-xl border border-peach-300 hover:bg-peach-50 text-cocoa-700 text-xs font-bold flex items-center space-x-2 transition"
                title="Print your safety plan or save as PDF"
              >
                <Printer className="w-4 h-4" />
                <span>Print / PDF</span>
              </button>
              <button
                onClick={handleSaveSafetyPlan}
                className="px-5 py-2.5 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 text-xs font-bold flex items-center space-x-2 shadow-warm-sm transition"
              >
                <CheckCircle className="w-4 h-4" />
                <span>{planSaved ? 'Saved Locally!' : 'Save Privately'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {/* Step 1 */}
            <div className="p-5 rounded-2xl bg-cream-50 border border-peach-200/80 space-y-2">
              <label className="block text-sm font-bold text-cocoa-800">
                1. My Warning Signs
              </label>
              <p className="text-xs text-cocoa-500">
                Thoughts, bodily sensations, urges, or situations that tell me a crisis is beginning (e.g. staying up till 4 AM, crying in the shower, feeling like a burden, chest heaviness).
              </p>
              <textarea
                value={safetyPlan.warningSigns}
                onChange={(e) => setSafetyPlan({ ...safetyPlan, warningSigns: e.target.value })}
                placeholder="e.g. When I stop replying to my roommate, feel physical numbness in my chest, or begin obsessing over exam failures..."
                rows={2}
                className="w-full p-3 rounded-xl border border-peach-200 text-sm bg-white focus:ring-2 focus:ring-terracotta-300 focus:outline-none"
              />
            </div>

            {/* Step 2 */}
            <div className="p-5 rounded-2xl bg-cream-50 border border-peach-200/80 space-y-2">
              <label className="block text-sm font-bold text-cocoa-800">
                2. Internal Coping Strategies (Without Contacting Anyone)
              </label>
              <p className="text-xs text-cocoa-500">
                What can I do by myself to take my mind off my problems for 15 minutes? (e.g. cold water on face, Box breathing, wrapping tightly in a heavy blanket, watching comfort YouTube video).
              </p>
              <textarea
                value={safetyPlan.internalCoping}
                onChange={(e) => setSafetyPlan({ ...safetyPlan, internalCoping: e.target.value })}
                placeholder="e.g. Turn on the Namma Manasu ambient rain sound, do 3 minutes of 4-7-8 breathing, drink a tall glass of cold water..."
                rows={2}
                className="w-full p-3 rounded-xl border border-peach-200 text-sm bg-white focus:ring-2 focus:ring-terracotta-300 focus:outline-none"
              />
            </div>

            {/* Step 3 */}
            <div className="p-5 rounded-2xl bg-cream-50 border border-peach-200/80 space-y-2">
              <label className="block text-sm font-bold text-cocoa-800">
                3. People and Social Settings That Provide Healthy Distraction
              </label>
              <p className="text-xs text-cocoa-500">
                Places or people where I can just be around humans without having to explain my pain (e.g. campus library, the local tea stall, sitting in the student canteen).
              </p>
              <textarea
                value={safetyPlan.distractingPlaces}
                onChange={(e) => setSafetyPlan({ ...safetyPlan, distractingPlaces: e.target.value })}
                placeholder="e.g. Walk down to the hostel chai tapri, sit near the window at the campus central library..."
                rows={2}
                className="w-full p-3 rounded-xl border border-peach-200 text-sm bg-white focus:ring-2 focus:ring-terracotta-300 focus:outline-none"
              />
            </div>

            {/* Step 4 */}
            <div className="p-5 rounded-2xl bg-cream-50 border border-peach-200/80 space-y-2">
              <label className="block text-sm font-bold text-cocoa-800">
                4. Trusted People I Can Contact for Support
              </label>
              <p className="text-xs text-cocoa-500">
                Friends, siblings, or mentors who are gentle and will not judge me.
              </p>
              <textarea
                value={safetyPlan.trustedPeople}
                onChange={(e) => setSafetyPlan({ ...safetyPlan, trustedPeople: e.target.value })}
                placeholder="e.g. Rahul (Roommate) - 9876543210; Sister Priya - 9123456780..."
                rows={2}
                className="w-full p-3 rounded-xl border border-peach-200 text-sm bg-white focus:ring-2 focus:ring-terracotta-300 focus:outline-none"
              />
            </div>

            {/* Step 5 */}
            <div className="p-5 rounded-2xl bg-cream-50 border border-peach-200/80 space-y-2">
              <label className="block text-sm font-bold text-cocoa-800">
                5. Professionals & Crisis Helplines
              </label>
              <p className="text-xs text-cocoa-500">
                Official services available 24 hours a day.
              </p>
              <textarea
                value={safetyPlan.professionalContacts}
                onChange={(e) => setSafetyPlan({ ...safetyPlan, professionalContacts: e.target.value })}
                rows={2}
                className="w-full p-3 rounded-xl border border-peach-200 text-sm bg-white focus:ring-2 focus:ring-terracotta-300 focus:outline-none"
              />
            </div>

            {/* Step 6 */}
            <div className="p-5 rounded-2xl bg-cream-50 border border-peach-200/80 space-y-2">
              <label className="block text-sm font-bold text-cocoa-800">
                6. Making My Environment Safe
              </label>
              <p className="text-xs text-cocoa-500">
                Steps to keep dangerous items away and avoid high-risk places when thoughts arise (e.g. stepping away from the balcony, handing medication to a trusted roommate, staying in communal spaces).
              </p>
              <textarea
                value={safetyPlan.safeEnvironmentSteps}
                onChange={(e) => setSafetyPlan({ ...safetyPlan, safeEnvironmentSteps: e.target.value })}
                placeholder="e.g. Leave my room and sit on the main floor lounge; ask my roommate to stay with me..."
                rows={2}
                className="w-full p-3 rounded-xl border border-peach-200 text-sm bg-white focus:ring-2 focus:ring-terracotta-300 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              onClick={handleSaveSafetyPlan}
              className="py-3 px-8 rounded-2xl bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 font-bold text-sm shadow-warm-sm transition"
            >
              {planSaved ? '✓ Saved to Your Device Privately' : 'Save Safety Plan'}
            </button>
          </div>
        </section>
      )}

      {/* Tab 3: Demystifying Helplines FAQ */}
      {activeTab === 'faq' && (
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-peach-200 shadow-warm-sm space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-display font-bold text-cocoa-800">
              Demystifying Helplines: Common Fears Answered
            </h2>
            <p className="text-xs sm:text-sm text-cocoa-600">
              Calling for the first time is frightening. Here is the honest truth about what really happens on the phone.
            </p>
          </div>

          <div className="space-y-4">
            {HELPLINE_MYTHS_AND_FACTS.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-peach-200 overflow-hidden transition"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-4 sm:p-5 text-left bg-cream-50/70 hover:bg-peach-50 flex items-center justify-between gap-4 font-bold text-cocoa-800 text-sm sm:text-base"
                >
                  <span className="flex items-center space-x-2">
                    <HelpCircle className="w-5 h-5 text-terracotta-500 shrink-0" />
                    <span>{item.myth}</span>
                  </span>
                  {faqExpanded[idx] ? <ChevronUp className="w-5 h-5 text-cocoa-400" /> : <ChevronDown className="w-5 h-5 text-cocoa-400" />}
                </button>
                {faqExpanded[idx] && (
                  <div className="p-5 bg-white border-t border-peach-100 text-xs sm:text-sm text-cocoa-700 leading-relaxed">
                    <p className="font-semibold text-terracotta-700 mb-1">The Reality:</p>
                    {item.fact}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-peach-100/60 border border-peach-200 text-xs sm:text-sm text-cocoa-700 space-y-2">
            <h4 className="font-bold text-cocoa-800">What to do if you can't speak out loud:</h4>
            <p>
              If your roommate is in the room or your voice is shaking:
            </p>
            <ul className="list-disc list-inside space-y-1 text-cocoa-600">
              <li>Message <strong>Vandrevala Foundation via WhatsApp on 9999 666 555</strong>.</li>
              <li>Text <strong>HOME to 741741</strong> (Crisis Text Line for international/overseas students).</li>
              <li>Or simply open our <button onClick={() => onNavigate('tools')} className="text-terracotta-700 font-bold underline">Wellbeing Tools</button> for silent, visual grounding.</li>
            </ul>
          </div>
        </section>
      )}

      {/* Safety & Ethics Disclosure */}
      <section className="p-6 rounded-3xl bg-cream-50 border border-peach-200 text-xs text-cocoa-500 space-y-2">
        <h3 className="font-bold text-cocoa-700 text-sm">Crisis Ethics & Platform Charter:</h3>
        <p>
          NAMMA MANASU is designed as an immediate sanctuary and bridge to care. We explicitly state:
        </p>
        <ul className="list-disc list-inside space-y-1 text-cocoa-600">
          <li>We will never charge for access to crisis helplines or support tools.</li>
          <li>We never provide self-harm instructions or advice that undermines safety.</li>
          <li>We do not employ diagnostic algorithms or AI to predict suicide or replace human counselors.</li>
          <li>Your safety plan data is kept 100% on your personal device browser storage and is never uploaded to any remote server.</li>
        </ul>
      </section>

    </div>
  );
}
