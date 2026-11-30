import React, { useState } from 'react';
import { 
  Send, 
  ShieldAlert, 
  Heart, 
  HelpCircle, 
  CheckCircle2, 
  PhoneCall,
  MessageSquare
} from 'lucide-react';

export default function ContactPage({ onOpenCrisis }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'Feedback',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-12 animate-fadeIn">
      
      {/* Header */}
      <section className="space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-peach-100 text-terracotta-700 text-xs font-semibold">
          <MessageSquare className="w-4 h-4" />
          <span>Connect With Our Team</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-cocoa-800">
          Contact & Peer Feedback
        </h1>
        <p className="text-sm sm:text-base text-cocoa-600 leading-relaxed">
          Have a suggestion, want to report a change in a helpline's contact info, or share your own student lived-experience recovery story? We'd love to hear from you.
        </p>
      </section>

      {/* CRITICAL NOTICE: Not for Crisis Support */}
      <section className="p-5 rounded-2xl bg-red-50 border-2 border-red-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start space-x-3 text-red-950">
          <ShieldAlert className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <h3 className="font-bold text-sm text-red-900">
              Immediate Crisis Warning: This Form is NOT Monitored in Real Time
            </h3>
            <p className="text-xs text-red-800 leading-relaxed">
              If you are in acute distress, experiencing thoughts of self-harm, or need immediate assistance, please do not wait for an email reply.
            </p>
          </div>
        </div>
        <button
          onClick={onOpenCrisis}
          className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shrink-0 flex items-center space-x-2 shadow-sm transition"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Get Immediate Crisis Lifelines</span>
        </button>
      </section>

      {/* Contact Form */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-peach-200 shadow-warm-sm space-y-6">
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-cocoa-700">
                  Your Name or Alias (Optional)
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Student from Bengaluru"
                  className="w-full p-3 rounded-xl border border-peach-200 text-sm focus:ring-2 focus:ring-terracotta-300 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-cocoa-700">
                  Your Email (Optional, if you'd like a reply)
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@university.edu"
                  className="w-full p-3 rounded-xl border border-peach-200 text-sm focus:ring-2 focus:ring-terracotta-300 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-cocoa-700">
                Topic / Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full p-3 rounded-xl border border-peach-200 text-sm bg-white focus:ring-2 focus:ring-terracotta-300 focus:outline-none"
              >
                <option value="Feedback">General Platform Feedback</option>
                <option value="HelplineUpdate">Helpline Directory Correction / New Listing</option>
                <option value="StorySubmission">Submit a Lived-Experience Student Story</option>
                <option value="Accessibility">Accessibility or Technical Bug Report</option>
                <option value="Other">Other Inquiry</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-cocoa-700">
                Your Message
              </label>
              <textarea
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Share your feedback, proposed helpline update, or peer story..."
                rows={5}
                className="w-full p-3 rounded-xl border border-peach-200 text-sm focus:ring-2 focus:ring-terracotta-300 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="py-3 px-8 rounded-2xl bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 font-bold text-sm shadow-warm-sm flex items-center space-x-2 transition"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </button>
          </form>
        ) : (
          <div className="py-12 text-center space-y-4 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-sage-light text-sage-dark flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-display font-bold text-cocoa-800">
              Thank You For Your Message
            </h2>
            <p className="text-xs sm:text-sm text-cocoa-600 max-w-md mx-auto leading-relaxed">
              We appreciate your feedback and contributions toward making NAMMA MANASU a warmer sanctuary for students everywhere.
            </p>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setFormData({ name: '', email: '', category: 'Feedback', message: '' });
              }}
              className="px-6 py-2.5 rounded-xl border border-peach-300 hover:bg-peach-50 text-xs font-bold text-cocoa-700 transition"
            >
              Send Another Note
            </button>
          </div>
        )}
      </section>

    </div>
  );
}
