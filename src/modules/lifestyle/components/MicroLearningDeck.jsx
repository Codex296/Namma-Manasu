import React, { useState } from 'react';
import { 
  Sparkles, 
  RotateCw, 
  BookOpen, 
  Heart, 
  Moon, 
  Layers, 
  Shield, 
  Wind, 
  Check, 
  ArrowRight,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { MICRO_LEARNING_CARDS } from '../../../constants/lifestyleData';
import { audioEngine } from '../../../utils/audioEngine';

export default function MicroLearningDeck() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Digital Habit', 'Cognitive Science', 'Mental Health Awareness', 'Focus & Attention', 'Relationships', 'Somatic Health'];

  const filteredCards = MICRO_LEARNING_CARDS.filter((c) => 
    selectedCategory === 'All' || c.category === selectedCategory
  );

  const activeCard = filteredCards[currentIndex] || filteredCards[0];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
    audioEngine.playChime(528, 1);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
    audioEngine.playChime(432, 1);
  };

  const toggleFlip = () => {
    setIsFlipped(!isFlipped);
    audioEngine.playChime(isFlipped ? 432 : 528, 1);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="space-y-1">
        <span className="text-[11px] font-bold uppercase tracking-wider text-lavender-deep">
          Bite-Sized Cognitive Insights
        </span>
        <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-deep">
          Curated Educational Mental Wellness Cards
        </h2>
        <p className="text-xs sm:text-sm text-slate-soft">
          Evidence-backed micro-lessons designed to be read in under 2 minutes. No clinical jargon, just practical neuroscience.
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
              selectedCategory === cat
                ? 'bg-slate-deep text-pure'
                : 'bg-white hover:bg-lavender-mist border border-lavender-lilac/70 text-slate-deep'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Interactive Micro Card Deck */}
      {activeCard && (
        <div className="max-w-2xl mx-auto space-y-4">
          <div 
            onClick={toggleFlip}
            className="cursor-pointer bg-white rounded-3xl p-6 sm:p-10 border-2 border-lavender-lilac/70 shadow-calm-md hover:border-lavender-periwinkle transition-all min-h-[360px] flex flex-col justify-between group"
          >
            {/* Front of card */}
            {!isFlipped ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md bg-lavender-mist text-slate-deep font-bold text-[11px]">
                    {activeCard.category}
                  </span>
                  <span className="text-xs text-slate-muted font-medium">
                    {activeCard.readTime} • Tap to Flip ↻
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-bold text-2xl text-slate-deep leading-snug">
                    {activeCard.title}
                  </h3>
                  <p className="text-sm text-slate-deep font-serif italic">
                    "{activeCard.hook}"
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-pure border border-lavender-lilac/40 text-xs sm:text-sm text-slate-deep leading-relaxed">
                  <span className="font-bold text-slate-deep block mb-1">The Core Science:</span>
                  {activeCard.insight}
                </div>

                <div className="text-center pt-2 text-xs font-bold text-lavender-deep flex items-center justify-center space-x-1 group-hover:underline">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Tap to see 3 Practical Action Steps</span>
                </div>
              </div>
            ) : (
              /* Back of card */
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md bg-sky-pale text-slate-deep font-bold text-[11px]">
                    Actionable Steps
                  </span>
                  <span className="text-xs text-slate-muted font-medium">
                    Tap to Flip Back ↻
                  </span>
                </div>

                <h4 className="font-display font-bold text-lg text-slate-deep">
                  How to Apply: {activeCard.title}
                </h4>

                <ul className="space-y-2.5">
                  {activeCard.actionSteps.map((step, sIdx) => (
                    <li key={sIdx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-deep leading-relaxed">
                      <span className="w-5 h-5 rounded-full bg-lavender-mist text-slate-deep font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {sIdx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>

                <div className="p-3 bg-lavender-mist/60 rounded-xl text-xs text-slate-deep italic border border-lavender-lilac/70">
                  "{activeCard.reminder}"
                </div>
              </div>
            )}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between text-xs text-slate-soft px-2">
            <button
              onClick={handlePrev}
              className="px-4 py-2 rounded-xl bg-white hover:bg-cloud border border-lavender-lilac/70 text-slate-deep font-bold flex items-center space-x-1 transition"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
            <span>
              Card {currentIndex + 1} of {filteredCards.length}
            </span>
            <button
              onClick={handleNext}
              className="px-4 py-2 rounded-xl bg-slate-deep hover:bg-slate-soft text-pure font-bold flex items-center space-x-1 transition shadow-calm-sm"
            >
              <span>Next Card</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
