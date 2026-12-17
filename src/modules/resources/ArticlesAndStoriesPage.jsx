import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Clock,
  Search,
  X,
  ArrowRight,
  AlertCircle,
  PenLine,
  Eye,
  Flag,
  Trash2,
} from 'lucide-react';
import { ARTICLES_DATA, ARTICLE_TOPICS } from '../../constants/articlesData';
import { STORIES_DATA } from '../../constants/storiesData';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../services/api';

const STORY_TOPICS = [
  'Hope & Coping',
  'Anxiety',
  'Depression',
  'Academic Pressure',
  'Burnout',
  'Loneliness',
  'Seeking Help',
  'Daily Coping',
];

const STATUS_LABELS = {
  pending_review: 'Pending review',
  approved: 'Approved',
  needs_revision: 'Needs revision',
  rejected: 'Rejected',
};

function renderInlineFormatting(text) {
  const parts = [];
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match;
  let key = 0;
  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={key++} className="font-semibold text-slate-deep">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={key++} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    }
    lastIndex = match.index + token.length;
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

function FormattedStoryContent({ text }) {
  if (!text) return null;
  const lines = text.split(/\r?\n/);
  const blocks = [];
  let listItems = [];
  let listType = null; // 'ul' | 'ol'

  const flushList = () => {
    if (listItems.length === 0) return;
    if (listType === 'ol') {
      blocks.push(
        <ol key={`ol-${blocks.length}`} className="list-decimal pl-5 space-y-2 text-sm text-slate-deep">
          {listItems.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInlineFormatting(item)}
            </li>
          ))}
        </ol>
      );
    } else {
      blocks.push(
        <ul key={`ul-${blocks.length}`} className="list-disc pl-5 space-y-2 text-sm text-slate-deep">
          {listItems.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInlineFormatting(item)}
            </li>
          ))}
        </ul>
      );
    }
    listItems = [];
    listType = null;
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      continue;
    }

    const headingMatch = line.match(/^#{1,4}\s+(.+)$/);
    if (headingMatch) {
      flushList();
      blocks.push(
        <h3 key={`h-${blocks.length}`} className="font-display font-bold text-lg text-slate-deep pt-2">
          {renderInlineFormatting(headingMatch[1])}
        </h3>
      );
      continue;
    }

    const olMatch = line.match(/^\d+\.\s+(.+)$/);
    if (olMatch) {
      if (listType !== 'ol') flushList();
      listType = 'ol';
      listItems.push(olMatch[1]);
      continue;
    }

    const ulMatch = line.match(/^[-*]\s+(.+)$/);
    if (ulMatch) {
      if (listType !== 'ul') flushList();
      listType = 'ul';
      listItems.push(ulMatch[1]);
      continue;
    }

    flushList();
    blocks.push(
      <p key={`p-${blocks.length}`} className="text-sm text-slate-deep leading-relaxed">
        {renderInlineFormatting(line)}
      </p>
    );
  }

  flushList();
  return <div className="space-y-4">{blocks}</div>;
}

export default function ArticlesAndStoriesPage({ onNavigate, onOpenCrisis }) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('stories'); // 'stories' | 'articles'
  const [selectedTopic, setSelectedTopic] = useState('All Guides');
  const [selectedStoryTag, setSelectedStoryTag] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal reading state
  const [readingItem, setReadingItem] = useState(null);

  // Community stories & submission state
  const [communityStories, setCommunityStories] = useState([]);
  const [myStories, setMyStories] = useState([]);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [storyForm, setStoryForm] = useState({
    title: '',
    content: '',
    topic: 'Hope & Coping',
    is_anonymous: true,
  });
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [reportFeedback, setReportFeedback] = useState('');

  const loadCommunityStories = async () => {
    const pubRes = await apiClient.listPublishedStories();
    if (pubRes.ok) {
      setCommunityStories(pubRes.data?.stories || []);
    }
    if (user) {
      const mineRes = await apiClient.listMyStories();
      if (mineRes.ok) {
        setMyStories(mineRes.data?.stories || []);
      }
    } else {
      setMyStories([]);
    }
  };

  useEffect(() => {
    loadCommunityStories();
  }, [user]);

  const handleSubmitStory = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitMessage('');
    if (storyForm.title.trim().length < 3 || storyForm.content.trim().length < 20) {
      setSubmitError('Please provide a title (3+ characters) and a story (20+ characters).');
      return;
    }
    setSubmitting(true);
    const res = await apiClient.submitStory(storyForm);
    setSubmitting(false);
    if (!res.ok) {
      setSubmitError(res.error || 'Could not submit your story right now.');
      return;
    }
    setSubmitMessage(res.data?.message || 'Your story will be reviewed before it appears publicly.');
    setStoryForm({ title: '', content: '', topic: 'Hope & Coping', is_anonymous: true });
    setIsPreviewMode(false);
    await loadCommunityStories();
  };

  const handleDeleteMyStory = async (storyId) => {
    const res = await apiClient.deleteMyStory(storyId);
    if (res.ok) {
      await loadCommunityStories();
    }
  };

  const handleReportCommunityStory = async (storyId) => {
    const res = await apiClient.reportStory(storyId, {
      reason: 'Safety or accuracy concern',
      details: 'Reported by reader from Stories of Hope.',
    });
    if (res.ok) {
      setReportFeedback('Thank you. This story has been flagged for moderator review.');
    } else {
      setReportFeedback(res.error || 'Please sign in to report a story.');
    }
    setTimeout(() => setReportFeedback(''), 4000);
  };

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
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-lavender-mist text-slate-deep text-xs font-semibold">
            <BookOpen className="w-4 h-4" />
            <span>Student Voices & Awareness Sanctuary</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-deep">
            Stories of Hope & Wellbeing Guides
          </h1>
          <p className="text-sm sm:text-base text-slate-soft max-w-3xl leading-relaxed">
            Thoughtfully reviewed student accounts and practical guides on navigating burnout, anxiety, loneliness, and seeking support.
          </p>
        </div>
        <button
          onClick={() => {
            setSubmitError('');
            setSubmitMessage('');
            setIsShareOpen(true);
          }}
          className="px-5 py-2.5 rounded-full bg-slate-deep hover:bg-slate-soft text-pure text-xs font-semibold inline-flex items-center space-x-2 shrink-0 self-start sm:self-auto transition-calm shadow-calm-sm"
        >
          <PenLine className="w-3.5 h-3.5" />
          <span>Share a Story of Hope</span>
        </button>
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

          {user && myStories.length > 0 && (
            <div className="p-6 rounded-3xl bg-pure/90 border border-lavender-lilac/70 space-y-4">
              <h2 className="font-display font-semibold text-lg text-slate-deep">
                Your Submitted Stories
              </h2>
              <div className="space-y-3">
                {myStories.map((ms) => (
                  <div
                    key={ms.id}
                    className="p-4 rounded-2xl bg-cloud border border-lavender-lilac/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-slate-deep">{ms.title}</p>
                      <p className="text-xs text-slate-soft">
                        Topic: {ms.topic} · {ms.isAnonymous ? 'Anonymous student' : 'With display name'} ·{' '}
                        <span className="font-semibold text-lavender-deep">
                          {STATUS_LABELS[ms.status] || ms.status}
                        </span>
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteMyStory(ms.id)}
                      className="px-3 py-1.5 rounded-full border border-lavender-lilac text-xs font-semibold text-slate-soft hover:text-slate-deep inline-flex items-center space-x-1 self-start sm:self-auto"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {communityStories
              .filter(
                (cs) =>
                  selectedStoryTag === 'All' ||
                  cs.topic.toLowerCase().includes(selectedStoryTag.toLowerCase())
              )
              .map((cs) => (
                <article
                  key={cs.id}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-lavender-lilac/70 shadow-calm-sm hover:shadow-calm-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-slate-muted">
                      <span className="font-semibold text-lavender-deep">{cs.topic}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {cs.readingTimeMinutes} min read
                      </span>
                    </div>
                    <h3 className="text-xl font-display font-bold text-slate-deep leading-snug">
                      {cs.title}
                    </h3>
                    <p className="text-xs text-lavender-deep font-semibold">
                      By {cs.authorName}
                    </p>
                    <p className="text-xs text-slate-soft leading-relaxed line-clamp-3">
                      {cs.content}
                    </p>
                  </div>
                  <div className="pt-6 border-t border-lavender-lilac/40 mt-6">
                    <button
                      onClick={() =>
                        setReadingItem({
                          ...cs,
                          type: 'community',
                          category: cs.topic,
                          triggerWarning: cs.contentAdvisory,
                        })
                      }
                      className="w-full py-2.5 px-4 rounded-xl bg-lavender-mist hover:bg-lavender-lilac text-slate-deep text-xs font-bold transition flex items-center justify-center space-x-1.5"
                    >
                      <span>Read Story</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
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

          {user && myStories.length > 0 && (
            <div className="p-6 rounded-3xl bg-pure/90 border border-lavender-lilac/70 space-y-4">
              <h2 className="font-display font-semibold text-lg text-slate-deep">
                Your Submitted Stories
              </h2>
              <div className="space-y-3">
                {myStories.map((ms) => (
                  <div
                    key={ms.id}
                    className="p-4 rounded-2xl bg-cloud border border-lavender-lilac/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-slate-deep">{ms.title}</p>
                      <p className="text-xs text-slate-soft">
                        Topic: {ms.topic} · {ms.isAnonymous ? 'Anonymous student' : 'With display name'} ·{' '}
                        <span className="font-semibold text-lavender-deep">
                          {STATUS_LABELS[ms.status] || ms.status}
                        </span>
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteMyStory(ms.id)}
                      className="px-3 py-1.5 rounded-full border border-lavender-lilac text-xs font-semibold text-slate-soft hover:text-slate-deep inline-flex items-center space-x-1 self-start sm:self-auto"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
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
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-deep text-sm leading-relaxed">
              {readingItem.triggerWarning && (
                <div className="p-3 bg-sky-pale/50 border border-sky-muted rounded-xl text-xs text-slate-deep">
                  <strong>Trigger Warning:</strong> {readingItem.triggerWarning}
                </div>
              )}

              <FormattedStoryContent text={readingItem.fullStory || readingItem.content} />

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
            <div className="p-4 bg-white border-t border-lavender-lilac/70 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center space-x-3">
                <span className="text-xs text-slate-soft">
                  Need someone to talk to right now?
                </span>
                {readingItem.type === 'community' && (
                  <button
                    onClick={() => handleReportCommunityStory(readingItem.id)}
                    className="text-xs font-semibold text-slate-soft hover:text-slate-deep inline-flex items-center space-x-1"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>Report</span>
                  </button>
                )}
              </div>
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
            {reportFeedback && (
              <div className="px-4 pb-3 bg-white text-xs font-semibold text-lavender-deep">
                {reportFeedback}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Share a Story of Hope Modal */}
      {isShareOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-deep/60 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-cloud rounded-3xl shadow-calm-md border border-lavender-lilac overflow-hidden max-h-[90vh] flex flex-col text-slate-deep">
            <div className="p-5 sm:p-6 bg-white border-b border-lavender-lilac/70 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-display font-bold text-slate-deep">
                  Share a Story of Hope
                </h2>
                <p className="text-xs text-slate-soft mt-0.5">
                  Your story will be reviewed before it appears publicly.
                </p>
              </div>
              <button
                onClick={() => setIsShareOpen(false)}
                aria-label="Close share story modal"
                className="p-2 rounded-full hover:bg-lavender-mist text-slate-soft"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
              {!user ? (
                <div className="p-6 rounded-2xl bg-pure border border-lavender-lilac text-center space-y-3">
                  <p className="text-sm text-slate-deep font-semibold">
                    Please sign in to submit a story for review.
                  </p>
                  <p className="text-xs text-slate-soft">
                    Signing in helps us prevent spam while still letting you publish anonymously as "Anonymous student".
                  </p>
                  <button
                    onClick={() => {
                      setIsShareOpen(false);
                      onNavigate('auth');
                    }}
                    className="px-5 py-2.5 rounded-full bg-slate-deep text-pure text-xs font-semibold"
                  >
                    Sign In
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitStory} className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-sky-pale/50 border border-sky-muted text-xs text-slate-deep">
                    Your story will be reviewed before it appears publicly. Please avoid sharing personal contact details or graphic descriptions of self-harm.
                  </div>

                  {submitMessage && (
                    <div className="p-3.5 rounded-xl bg-lavender-mist border border-lavender-lilac text-xs font-semibold text-slate-deep">
                      {submitMessage}
                    </div>
                  )}
                  {submitError && (
                    <div className="p-3.5 rounded-xl bg-pastel-pink/70 border border-lavender-lilac text-xs font-semibold text-slate-deep">
                      {submitError}
                    </div>
                  )}

                  {!isPreviewMode ? (
                    <>
                      <div>
                        <label className="block text-xs font-semibold text-slate-deep mb-1">
                          Story Title
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={140}
                          value={storyForm.title}
                          onChange={(e) => setStoryForm({ ...storyForm, title: e.target.value })}
                          placeholder="e.g., Learning to ask for help during finals"
                          className="w-full p-2.5 rounded-xl border border-lavender-lilac bg-pure text-sm"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-deep mb-1">
                            Topic (Optional)
                          </label>
                          <select
                            value={storyForm.topic}
                            onChange={(e) => setStoryForm({ ...storyForm, topic: e.target.value })}
                            className="w-full p-2.5 rounded-xl border border-lavender-lilac bg-pure text-sm"
                          >
                            {STORY_TOPICS.map((t) => (
                              <option key={t} value={t}>{t}</option>
                            ))}
                          </select>
                        </div>

                        <div className="flex items-end">
                          <label className="flex items-center space-x-2 p-2.5 rounded-xl border border-lavender-lilac bg-pure w-full cursor-pointer text-xs">
                            <input
                              type="checkbox"
                              checked={storyForm.is_anonymous}
                              onChange={(e) =>
                                setStoryForm({ ...storyForm, is_anonymous: e.target.checked })
                              }
                            />
                            <span>
                              {storyForm.is_anonymous
                                ? 'Publish as "Anonymous student"'
                                : `Publish as "${user.display_name}"`}
                            </span>
                          </label>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-deep mb-1">
                          Your Story
                        </label>
                        <textarea
                          rows={7}
                          required
                          maxLength={8000}
                          value={storyForm.content}
                          onChange={(e) => setStoryForm({ ...storyForm, content: e.target.value })}
                          placeholder="Share what helped you take a small step forward, reach out, or cope through a hard period..."
                          className="w-full p-3 rounded-xl border border-lavender-lilac bg-pure text-sm leading-relaxed"
                        />
                      </div>
                    </>
                  ) : (
                    <div className="p-5 rounded-2xl bg-pure border border-lavender-lilac space-y-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-lavender-deep">
                        {storyForm.topic}
                      </span>
                      <h3 className="text-xl font-display font-bold text-slate-deep">
                        {storyForm.title || 'Untitled story'}
                      </h3>
                      <p className="text-xs text-slate-soft">
                        By {storyForm.is_anonymous ? 'Anonymous student' : user.display_name}
                      </p>
                      <p className="text-sm text-slate-deep whitespace-pre-line leading-relaxed">
                        {storyForm.content}
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsPreviewMode(!isPreviewMode)}
                      className="px-4 py-2 rounded-full border border-lavender-lilac text-xs font-semibold text-slate-deep inline-flex items-center space-x-1.5 hover:bg-pure"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{isPreviewMode ? 'Back to Edit' : 'Preview'}</span>
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-6 py-2.5 rounded-full bg-slate-deep text-pure text-xs font-semibold disabled:opacity-60"
                    >
                      {submitting ? 'Submitting...' : 'Submit for Review'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
