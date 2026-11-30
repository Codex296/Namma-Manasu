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
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-peach-100 text-terracotta-700 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4" />
          <span>Verified Directory • November 2026 Audit</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-cocoa-800">
          Verified Student & Crisis Helpline Directory
        </h1>
        <p className="text-sm sm:text-base text-cocoa-600 max-w-3xl leading-relaxed">
          Every helpline below has been manually verified for active operation, toll-free status, and counselor availability. 
          Calls are strictly confidential and free. You can remain completely anonymous.
        </p>
      </section>

      {/* Emergency vs General Support quick callout */}
      <section className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-amber-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-amber-950">
        <div>
          <span className="font-bold block sm:inline mr-2">Need immediate physical ambulance or police dispatch?</span>
          <span>Call <strong>112</strong> (National Emergency) or <strong>108</strong> (Ambulance). For emotional crisis & suicide prevention, call <strong>14416</strong> (Tele-MANAS).</span>
        </div>
        <a
          href="tel:112"
          className="px-3 py-1.5 rounded-lg bg-amber-700 text-white font-bold hover:bg-amber-800 transition shrink-0"
        >
          Call 112
        </a>
      </section>

      {/* Search & Filters */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-peach-200 shadow-warm-sm space-y-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-cocoa-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, language (e.g. Kannada, Tamil, Hindi), or keyword..."
              className="w-full pl-12 pr-4 py-3 rounded-2xl border border-peach-200 text-sm focus:ring-2 focus:ring-terracotta-300 focus:outline-none"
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
                  ? 'bg-terracotta-500 text-cream-50 shadow-warm-sm'
                  : 'bg-peach-100/60 hover:bg-peach-200/80 text-cocoa-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <div className="text-xs text-cocoa-500 flex justify-between items-center pt-2 border-t border-peach-100">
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
                ? 'border-red-200 shadow-warm-md hover:border-red-400' 
                : 'border-peach-200 hover:border-terracotta-300 shadow-warm-sm hover:shadow-warm-md'
            }`}
          >
            <div className="space-y-4">
              {/* Badge strip */}
              <div className="flex items-center justify-between gap-2">
                <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-md ${
                  helpline.isEmergency 
                    ? 'bg-red-100 text-red-700' 
                    : helpline.is24x7 
                    ? 'bg-sage-light text-sage-dark' 
                    : 'bg-lavender-light text-lavender-dark'
                }`}>
                  {helpline.is24x7 ? '24/7 Available' : helpline.timing || 'Standard Hours'}
                </span>
                <span className="text-[10px] text-cocoa-400 font-medium">
                  Verified {helpline.verificationDate}
                </span>
              </div>

              {/* Title & Operator */}
              <div>
                <h3 className="font-display font-bold text-xl text-cocoa-800 leading-snug">
                  {helpline.name}
                </h3>
                <p className="text-xs font-medium text-terracotta-600 mt-1">
                  {helpline.operator}
                </p>
              </div>

              <p className="text-xs text-cocoa-600 leading-relaxed">
                {helpline.description}
              </p>

              {/* Languages */}
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center space-x-1.5 text-xs text-cocoa-500 font-semibold">
                  <Languages className="w-3.5 h-3.5 text-terracotta-500" />
                  <span>Supported Languages:</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {helpline.languages.map((l, i) => (
                    <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-cream-100 text-cocoa-700 border border-peach-100">
                      {l}
                    </span>
                  ))}
                </div>
              </div>

              {/* What to expect */}
              {helpline.whatToExpect && (
                <div className="p-3 rounded-xl bg-peach-50/60 border border-peach-100 text-[11px] text-cocoa-700">
                  <span className="font-bold text-cocoa-800 block mb-0.5">What happens when you dial:</span>
                  {helpline.whatToExpect}
                </div>
              )}
            </div>

            {/* Direct Call Button */}
            <div className="pt-6 border-t border-peach-100 mt-6 space-y-2">
              <a
                href={`tel:${helpline.number.replace(/\s+/g, '')}`}
                className={`w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center space-x-2 shadow-warm-sm transition group ${
                  helpline.isEmergency
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-terracotta-500 hover:bg-terracotta-600 text-cream-50'
                }`}
              >
                <PhoneCall className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>Call {helpline.number}</span>
              </a>

              {helpline.altNumber && (
                <a
                  href={`tel:${helpline.altNumber.replace(/\s+/g, '')}`}
                  className="w-full py-2 px-3 rounded-lg text-center text-xs text-cocoa-600 hover:text-terracotta-700 block transition font-medium"
                >
                  Alt: {helpline.altNumber}
                </a>
              )}
            </div>
          </div>
        ))}
      </section>

      {/* FAQ on calling helplines */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-peach-200 shadow-warm-sm space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-display font-bold text-cocoa-800">
            Fears & Hesitations About Calling: What Really Happens
          </h2>
          <p className="text-xs sm:text-sm text-cocoa-600">
            It is completely natural to feel anxious before dialing. Read these facts to reassure yourself.
          </p>
        </div>

        <div className="space-y-4">
          {HELPLINE_MYTHS_AND_FACTS.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-peach-200 overflow-hidden"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-4 sm:p-5 text-left bg-cream-50 hover:bg-peach-50 flex items-center justify-between gap-4 font-bold text-cocoa-800 text-sm sm:text-base"
              >
                <span className="flex items-center space-x-2">
                  <HelpCircle className="w-5 h-5 text-terracotta-500 shrink-0" />
                  <span>{item.myth}</span>
                </span>
                {faqExpanded[idx] ? <ChevronUp className="w-5 h-5 text-cocoa-400" /> : <ChevronDown className="w-5 h-5 text-cocoa-400" />}
              </button>
              {faqExpanded[idx] && (
                <div className="p-5 bg-white border-t border-peach-100 text-xs sm:text-sm text-cocoa-700 leading-relaxed">
                  <p className="font-semibold text-terracotta-700 mb-1">Answer:</p>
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
