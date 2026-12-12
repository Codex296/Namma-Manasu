import React, { useState } from 'react';
import { 
  PhoneCall, 
  Search, 
  CheckCircle, 
  Clock, 
  Languages, 
  ShieldCheck, 
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Filter,
  Sparkles
} from 'lucide-react';
import { HELPLINES_DATA, HELPLINE_CATEGORIES, HELPLINE_MYTHS_AND_FACTS } from '../../constants/helplinesData';

export default function HelplineDirectoryPage({ onNavigate, onOpenCrisis }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [faqExpanded, setFaqExpanded] = useState({});

  const filteredHelplines = HELPLINES_DATA.filter((item) => {
    const matchesSearch = 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.operator.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.number.includes(searchQuery) ||
      item.languages.some((l) => l.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = 
      selectedCategory === 'all' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const toggleFaq = (index) => {
    setFaqExpanded((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 animate-fadeIn">
      
      {/* Directory Hero */}
      <section className="space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-lavender-mist text-slate-deep text-xs font-semibold">
          <ShieldCheck className="w-4 h-4" />
          <span>Verified Directory • November 2026 Audit</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-deep">
          Verified Student & Crisis Helpline Directory
        </h1>
        <p className="text-sm sm:text-base text-slate-soft max-w-3xl leading-relaxed">
          Every helpline below has been manually verified for active operation, toll-free status, and counselor availability. 
          Calls are strictly confidential and free. You can remain completely anonymous.
        </p>
      </section>

      {/* Emergency vs General Support quick callout */}
      <section className="p-4 sm:p-5 rounded-2xl bg-lavender-mist/60/70 border border-lavender-lilac/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-deep">
        <div>
          <span className="font-bold block sm:inline mr-2">Need immediate physical ambulance or police dispatch?</span>
          <span>Call <strong>112</strong> (National Emergency) or <strong>108</strong> (Ambulance). For emotional crisis & suicide prevention, call <strong>14416</strong> (Tele-MANAS).</span>
        </div>
        <a
          href="tel:112"
          className="px-3 py-1.5 rounded-lg bg-slate-deep text-white font-bold hover:bg-slate-soft transition shrink-0"
        >
          Call 112
        </a>
      </section>

      {/* Search & Filters */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-lavender-lilac/70 shadow-calm-sm space-y-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, language (e.g. Kannada, Tamil, Hindi), or keyword..."
              className="w-full pl-12 pr-4 py-3 rounded-2xl border border-lavender-lilac/70 text-sm focus:ring-2 focus:ring-terracotta-300 focus:outline-none"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 pt-2">
          {HELPLINE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                selectedCategory === cat.id
                  ? 'bg-slate-deep text-pure shadow-calm-sm'
                  : 'bg-lavender-mist/60 hover:bg-lavender-lilac/80 text-slate-deep'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <div className="text-xs text-slate-soft flex justify-between items-center pt-2 border-t border-lavender-lilac/40">
          <span>Showing {filteredHelplines.length} verified helpline resources</span>
          <span>Updated: November 2026</span>
        </div>
      </section>

      {/* Helplines Card Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHelplines.map((helpline) => (
          <div
            key={helpline.id}
            className={`bg-white rounded-3xl p-6 sm:p-7 border transition-all duration-200 flex flex-col justify-between ${
              helpline.isEmergency 
                ? 'border-sky-muted shadow-calm-md hover:border-red-400' 
                : 'border-lavender-lilac/70 hover:border-lavender-periwinkle shadow-calm-sm hover:shadow-calm-md'
            }`}
          >
            <div className="space-y-4">
              {/* Badge strip */}
              <div className="flex items-center justify-between gap-2">
                <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-md ${
                  helpline.isEmergency 
                    ? 'bg-sky-pale text-slate-deep' 
                    : helpline.is24x7 
                    ? 'bg-sky-pale text-slate-deep' 
                    : 'bg-lavender-mist text-lavender-deep'
                }`}>
                  {helpline.is24x7 ? '24/7 Available' : helpline.timing || 'Standard Hours'}
                </span>
                <span className="text-[10px] text-slate-muted font-medium">
                  Verified {helpline.verificationDate}
                </span>
              </div>

              {/* Title & Operator */}
              <div>
                <h3 className="font-display font-bold text-xl text-slate-deep leading-snug">
                  {helpline.name}
                </h3>
                <p className="text-xs font-medium text-lavender-deep mt-1">
                  {helpline.operator}
                </p>
              </div>

              <p className="text-xs text-slate-soft leading-relaxed">
                {helpline.description}
              </p>

              {/* Languages */}
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center space-x-1.5 text-xs text-slate-soft font-semibold">
                  <Languages className="w-3.5 h-3.5 text-lavender-deep" />
                  <span>Supported Languages:</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {helpline.languages.map((l, i) => (
                    <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-cloud text-slate-deep border border-lavender-lilac/40">
                      {l}
                    </span>
                  ))}
                </div>
              </div>

              {/* What to expect */}
              {helpline.whatToExpect && (
                <div className="p-3 rounded-xl bg-cloud/60 border border-lavender-lilac/40 text-[11px] text-slate-deep">
                  <span className="font-bold text-slate-deep block mb-0.5">What happens when you dial:</span>
                  {helpline.whatToExpect}
                </div>
              )}
            </div>

            {/* Direct Call Button */}
            <div className="pt-6 border-t border-lavender-lilac/40 mt-6 space-y-2">
              <a
                href={`tel:${helpline.number.replace(/\s+/g, '')}`}
                className={`w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center space-x-2 shadow-calm-sm transition group ${
                  helpline.isEmergency
                    ? 'bg-slate-deep hover:bg-slate-deep text-white'
                    : 'bg-slate-deep hover:bg-slate-soft text-pure'
                }`}
              >
                <PhoneCall className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>Call {helpline.number}</span>
              </a>

              {helpline.altNumber && (
                <a
                  href={`tel:${helpline.altNumber.replace(/\s+/g, '')}`}
                  className="w-full py-2 px-3 rounded-lg text-center text-xs text-slate-soft hover:text-slate-deep block transition font-medium"
                >
                  Alt: {helpline.altNumber}
                </a>
              )}
            </div>
          </div>
        ))}
      </section>

      {/* FAQ on calling helplines */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-lavender-lilac/70 shadow-calm-sm space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-display font-bold text-slate-deep">
            Fears & Hesitations About Calling: What Really Happens
          </h2>
          <p className="text-xs sm:text-sm text-slate-soft">
            It is completely natural to feel anxious before dialing. Read these facts to reassure yourself.
          </p>
        </div>

        <div className="space-y-4">
          {HELPLINE_MYTHS_AND_FACTS.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-lavender-lilac/70 overflow-hidden"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-4 sm:p-5 text-left bg-pure hover:bg-cloud flex items-center justify-between gap-4 font-bold text-slate-deep text-sm sm:text-base"
              >
                <span className="flex items-center space-x-2">
                  <HelpCircle className="w-5 h-5 text-lavender-deep shrink-0" />
                  <span>{item.myth}</span>
                </span>
                {faqExpanded[idx] ? <ChevronUp className="w-5 h-5 text-slate-muted" /> : <ChevronDown className="w-5 h-5 text-slate-muted" />}
              </button>
              {faqExpanded[idx] && (
                <div className="p-5 bg-white border-t border-lavender-lilac/40 text-xs sm:text-sm text-slate-deep leading-relaxed">
                  <p className="font-semibold text-slate-deep mb-1">Answer:</p>
                  {item.fact}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
