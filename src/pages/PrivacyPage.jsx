import React from 'react';
import { Lock, ShieldCheck, Database, EyeOff, Cookie, CheckCircle2 } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-12 animate-fadeIn text-slate-deep">
      
      {/* Header */}
      <section className="space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-pale text-slate-deep text-xs font-semibold">
          <Lock className="w-4 h-4" />
          <span>Zero Data Collection • Plain English Policy</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-slate-deep">
          Privacy & Data Protection Policy
        </h1>
        <p className="text-sm sm:text-base text-slate-soft leading-relaxed">
          At NAMMA MANASU, we believe mental health tools should protect your thoughts with absolute secrecy. 
          Here is our clear, transparent commitment to your privacy.
        </p>
      </section>

      {/* Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-lavender-lilac/70 shadow-calm-sm space-y-2">
          <Database className="w-6 h-6 text-lavender-deep" />
          <h3 className="font-bold text-slate-deep text-sm">100% Local Storage</h3>
          <p className="text-xs text-slate-soft">
            Journals and check-ins remain on your device's browser memory only.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-lavender-lilac/70 shadow-calm-sm space-y-2">
          <Cookie className="w-6 h-6 text-slate-deep" />
          <h3 className="font-bold text-slate-deep text-sm">Zero Tracking Cookies</h3>
          <p className="text-xs text-slate-soft">
            No marketing trackers, Facebook pixels, or Google ad profiling scripts.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-lavender-lilac/70 shadow-calm-sm space-y-2">
          <EyeOff className="w-6 h-6 text-lavender-deep" />
          <h3 className="font-bold text-slate-deep text-sm">No User Accounts</h3>
          <p className="text-xs text-slate-soft">
            No passwords, email addresses, phone numbers, or names requested.
          </p>
        </div>
      </div>

      {/* Detailed Policy Sections */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-lavender-lilac/70 shadow-calm-sm space-y-8 text-xs sm:text-sm leading-relaxed">
        <div className="space-y-3">
          <h2 className="text-xl font-display font-bold text-slate-deep">
            1. Client-Side Only Architecture
          </h2>
          <p>
            When you complete an Emotional Check-In, write in the Freeform Journal, or fill out your Personal Safety Plan, that information is written directly into your web browser’s <code>localStorage</code> API. It is never transmitted across the network to our servers or any third-party cloud database.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-display font-bold text-slate-deep">
            2. Shoulder-Surfing Privacy Blur Shield
          </h2>
          <p>
            We recognize that students often live in high-density hostel rooms, dorms, or work in crowded campus libraries. Our journal includes a one-click <strong>Privacy Blur</strong> toggle that applies a CSS Gaussian blur over your text, protecting your thoughts from anyone looking over your shoulder.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-display font-bold text-slate-deep">
            3. Crisis Helpline Telephone Numbers
          </h2>
          <p>
            When you click any helpline number (such as Tele-MANAS <code>14416</code> or Vandrevala <code>9999 666 555</code>), your device's native telephone application opens directly with the standard <code>tel:</code> protocol. We do not intermediate, record, intercept, or log phone calls. Your call connects directly to the carrier network.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-display font-bold text-slate-deep">
            4. Your Right to Data Deletion & Export
          </h2>
          <p>
            You have complete sovereignty over your data. Inside the Check-In & Journal tab, you can:
          </p>
          <ul className="list-disc list-inside space-y-1 text-slate-soft">
            <li><strong>Export:</strong> Download a complete JSON archive of all your check-in logs to keep or share with your therapist.</li>
            <li><strong>Wipe Data:</strong> Permanently erase all local check-in entries with a single click.</li>
          </ul>
        </div>
      </section>

    </div>
  );
}
