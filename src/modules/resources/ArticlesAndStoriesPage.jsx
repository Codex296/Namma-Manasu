import React, { useState } from 'react';
import { 
  BookOpen, 
  Heart, 
  Sparkles, 
  Clock, 
  Calendar, 
  Search, 
  X, 
  ArrowRight, 
  AlertCircle,
  Share2,
  Tag
} from 'lucide-react';
import { ARTICLES_DATA, ARTICLE_TOPICS } from '../../constants/articlesData';
import { STORIES_DATA } from '../../constants/storiesData';

export default function ArticlesAndStoriesPage({ onNavigate, onOpenCrisis }) {
  const [activeTab, setActiveTab] = useState('stories'); // 'stories' | 'articles'
  const [selectedTopic, setSelectedTopic] = useState('All Guides');
  const [selectedStoryTag, setSelectedStoryTag] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal reading state
  const [readingItem, setReadingItem] = useState(null);

  const filteredArticles = ARTICLES_DATA.filter((a) => {
    const matchesTopic = selectedTopic === 'All Guides' || a.category === selectedTopic;
    const matchesSearch = 
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTopic && matchesSearch;
  });

  const filteredStories = STORIES_DATA.filter((s) => {
    const matchesTag =
      selectedStoryTag === 'All' ||
      s.tags.some((t) => t.toLowerCase().includes(selectedStoryTag.toLowerCase()));
    const matchesSearch =
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTag && matchesSearch;
  });

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 animate-fadeIn">
      
      {/* Header */}
      <section className="space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-lavender-mist text-slate-deep text-xs font-semibold">
          <BookOpen className="w-4 h-4" />
          <span>Student Voices & Awareness Sanctuary</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-deep">
          Stories of Hope & Wellbeing Guides
        </h1>
        <p className="text-sm sm:text-base text-slate-soft max-w-3xl leading-relaxed">
          Thoughtfully reviewed, anonymized composite student accounts and practical guides on navigating burnout, anxiety, loneliness, and seeking support.
        </p>
      </section>

      {/* Tab Switcher */}
      <div className="flex border-b border-lavender-lilac/70">
        <button
          onClick={() => setActiveTab('articles')}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'articles'
              ? 'border-slate-deep text-slate-deep bg-lavender-mist/40 rounded-t-xl'
              : 'border-transparent text-slate-soft hover:text-slate-deep'
          }`}
        >
          Mental Wellness Guides ({ARTICLES_DATA.length})
        </button>
        <button
          onClick={() => setActiveTab('stories')}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'stories'
              ? 'border-slate-deep text-slate-deep bg-lavender-mist/40 rounded-t-xl'
              : 'border-transparent text-slate-soft hover:text-slate-deep'
          }`}
        >
          Lived Student Stories ({STORIES_DATA.length})
        </button>
      </div>

      {/* --- TAB 1: ARTICLES --- */}
      {activeTab === 'articles' && (
        <section className="space-y-8">
          {/* Search & Topic Filters */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-lavender-lilac/70 text-xs sm:text-sm focus:ring-2 focus:ring-terracotta-300 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              {ARTICLE_TOPICS.map((topic) => (
                <button
                  key={topic}
                  onClick={() => setSelectedTopic(topic)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                    selectedTopic === topic
                      ? 'bg-slate-deep text-pure'
                      : 'bg-lavender-mist/60 hover:bg-lavender-lilac/80 text-slate-deep'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-lavender-lilac/70 shadow-calm-sm hover:shadow-calm-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-muted">
                    <span className="px-2.5 py-1 rounded-md bg-lavender-mist text-slate-deep font-bold text-[11px]">
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-slate-deep leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-soft leading-relaxed">
                    {article.summary}
                  </p>

                  <div className="pt-2">
                    <span className="text-[11px] font-bold text-slate-deep uppercase tracking-wider block mb-1">
                      Key Takeaway:
                    </span>
                    <p className="text-xs text-slate-soft italic bg-pure p-3 rounded-xl border border-lavender-lilac/40">
                      "{article.takeaways[0]}"
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-lavender-lilac/40 mt-6 flex items-center justify-between">
                  <span className="text-xs text-slate-muted">{article.author}</span>
                  <button
                    onClick={() => setReadingItem({ ...article, type: 'article' })}
                    className="text-xs font-bold text-lavender-deep hover:text-slate-deep flex items-center space-x-1 group"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* --- TAB 2: LIVED STORIES --- */}
      {activeTab === 'stories' && (
        <section className="space-y-8">
          <div className="p-4 rounded-2xl bg-lavender-mist/60 border border-lavender-lilac/60 flex items-center space-x-3 text-xs text-slate-deep">
            <AlertCircle className="w-5 h-5 text-lavender-deep shrink-0" />
            <p>
              <strong>Editorial & Trigger Advisory:</strong> These are anonymized composite editorial accounts (never fabricated testimonials) reflecting common student challenges, reviewed for safety and free of harmful methods.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', 'Academic Pressure', 'Burnout', 'Loneliness', 'Seeking Help', 'Digital Wellbeing'].map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedStoryTag(tag)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                  selectedStoryTag === tag
                    ? 'bg-slate-deep text-pure'
                    : 'bg-pure/80 text-slate-soft border border-lavender-lilac/60 hover:bg-lavender-mist'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredStories.map((story) => (
              <article
                key={story.id}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-lavender-lilac/70 shadow-calm-sm hover:shadow-calm-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-muted">
                    <span className="font-semibold text-slate-deep">{story.city}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {story.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-slate-deep leading-snug">
                    {story.title}
                  </h3>

                  <p className="text-xs text-lavender-deep font-semibold">
                    By {story.authorName} • {story.faculty}
                  </p>

                  <p className="text-xs text-slate-soft leading-relaxed italic">
                    "{story.preview}"
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {story.tags.map((t, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-cloud text-slate-deep border border-lavender-lilac/40">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-lavender-lilac/40 mt-6">
                  <button
                    onClick={() => setReadingItem({ ...story, type: 'story' })}
                    className="w-full py-2.5 px-4 rounded-xl bg-lavender-mist hover:bg-lavender-lilac text-slate-deep text-xs font-bold transition flex items-center justify-center space-x-1.5"
                  >
                    <span>Read Peer Story</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Reading Modal */}
      {readingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-deep/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-3xl bg-cloud rounded-3xl shadow-calm-md border border-lavender-lilac overflow-hidden max-h-[90vh] flex flex-col text-slate-deep">
            {/* Modal Header */}
            <div className="p-6 bg-white border-b border-lavender-lilac/70 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-lavender-deep block">
                  {readingItem.category || readingItem.faculty}
                </span>
                <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-deep">
                  {readingItem.title}
                </h2>
              </div>
              <button
                onClick={() => setReadingItem(null)}
                aria-label="Close reading modal"
                className="p-2 rounded-full hover:bg-lavender-mist text-slate-soft hover:text-slate-deep transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-deep text-sm leading-relaxed whitespace-pre-line">
              {readingItem.triggerWarning && (
                <div className="p-3 bg-sky-pale/50 border border-sky-muted rounded-xl text-xs text-slate-deep">
                  <strong>Trigger Warning:</strong> {readingItem.triggerWarning}
                </div>
              )}

              {readingItem.fullStory || readingItem.content}

              {readingItem.takeaways && (
                <div className="p-5 rounded-2xl bg-pure border border-lavender-lilac/70 space-y-2">
                  <h4 className="font-bold text-slate-deep text-sm">Key Practical Takeaways:</h4>
                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-soft">
                    {readingItem.takeaways.map((t, idx) => (
                      <li key={idx}>{t}</li>
                    ))}
                  </ul>
                </div>
              )}

              {readingItem.reflectionMessage && (
                <div className="p-4 rounded-2xl bg-sky-pale text-slate-deep text-xs italic border border-sky-muted/60">
                  "{readingItem.reflectionMessage}"
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-white border-t border-lavender-lilac/70 flex items-center justify-between">
              <span className="text-xs text-slate-soft">
                Need someone to talk to right now?
              </span>
              <button
                onClick={() => {
                  setReadingItem(null);
                  onOpenCrisis();
                }}
                className="px-4 py-2 rounded-xl bg-slate-deep hover:bg-slate-soft text-pure text-xs font-bold transition"
              >
                Open Crisis Lifelines
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
