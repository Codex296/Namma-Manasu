import React, { useState } from 'react';
import { Send, ShieldAlert, UserX, Flag, Lock } from 'lucide-react';

export default function BuddyChatPage({ connections, onDisconnect, onBlock, onReport }) {
  const [selectedConnId, setSelectedConnId] = useState(connections[0]?.id || null);
  const [messagesByConn, setMessagesByConn] = useState({});
  const [draft, setDraft] = useState('');
  const [reportStatus, setReportStatus] = useState('');

  const activeConn = connections.find((c) => c.id === selectedConnId) || connections[0];
  const activeMessages = activeConn ? messagesByConn[activeConn.id] || [] : [];

  const handleSend = (e) => {
    e.preventDefault();
    if (!draft.trim() || !activeConn) return;
    const msg = {
      id: Date.now().toString(),
      sender: 'You',
      body: draft.trim(),
      sentAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessagesByConn((prev) => ({
      ...prev,
      [activeConn.id]: [...(prev[activeConn.id] || []), msg],
    }));
    setDraft('');
  };

  const handleReportClick = () => {
    if (!activeConn) return;
    onReport(activeConn);
    setReportStatus(`Report submitted for ${activeConn.displayName}. Thank you for keeping our community safe.`);
    setTimeout(() => setReportStatus(''), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Honest Backend / Security Notice */}
      <div className="p-4 rounded-2xl bg-sky-pale/50 border border-sky-muted/60 text-xs text-slate-soft flex items-start space-x-2.5">
        <Lock className="w-4 h-4 text-lavender-periwinkle shrink-0 mt-0.5" />
        <p>
          <strong className="text-slate-deep">Private Messaging Preview:</strong> Real-time encrypted one-to-one messaging requires connecting the Supabase/PostgreSQL backend (`buddy_conversations` & `buddy_messages` with RLS). Messages typed here stay in your local session only.
        </p>
      </div>

      {reportStatus && (
        <div className="p-3.5 rounded-xl bg-lavender-mist border border-lavender-lilac text-xs font-semibold text-slate-deep">
          {reportStatus}
        </div>
      )}

      {connections.length === 0 ? (
        <div className="p-10 rounded-2xl bg-pure/90 border border-lavender-lilac/70 text-center space-y-2">
          <p className="font-display font-semibold text-lg text-slate-deep">No active buddy connections yet</p>
          <p className="text-xs text-slate-soft">
            Once a buddy request is mutually accepted, you can start a private conversation here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Conversation List */}
          <div className="p-4 rounded-2xl bg-pure/90 border border-lavender-lilac/70 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-muted px-2 pb-1">
              Conversations
            </h3>
            {connections.map((conn) => (
              <button
                key={conn.id}
                onClick={() => setSelectedConnId(conn.id)}
                className={`w-full text-left p-3 rounded-xl text-xs transition-calm ${
                  activeConn?.id === conn.id
                    ? 'bg-lavender-mist text-slate-deep font-semibold'
                    : 'hover:bg-cloud text-slate-soft'
                }`}
              >
                <p>{conn.displayName}</p>
                <p className="text-[11px] text-slate-muted truncate">{conn.department}</p>
              </button>
            ))}
          </div>

          {/* Active Chat */}
          <div className="md:col-span-2 rounded-2xl bg-pure/95 border border-lavender-lilac/70 flex flex-col min-h-[360px] overflow-hidden">
            {activeConn && (
              <>
                <div className="p-4 border-b border-lavender-lilac/50 flex items-center justify-between bg-cloud/60">
                  <div>
                    <h4 className="font-semibold text-sm text-slate-deep">{activeConn.displayName}</h4>
                    <p className="text-[11px] text-slate-soft">{activeConn.department}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={handleReportClick}
                      className="p-2 rounded-lg hover:bg-lavender-mist text-slate-soft hover:text-slate-deep text-xs flex items-center space-x-1"
                      title="Report user"
                    >
                      <Flag className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Report</span>
                    </button>
                    <button
                      onClick={() => onBlock(activeConn)}
                      className="p-2 rounded-lg hover:bg-pastel-pink/50 text-slate-soft hover:text-slate-deep text-xs flex items-center space-x-1"
                      title="Block user"
                    >
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Block</span>
                    </button>
                    <button
                      onClick={() => onDisconnect(activeConn.id)}
                      className="p-2 rounded-lg hover:bg-cloud text-slate-soft hover:text-slate-deep text-xs flex items-center space-x-1"
                      title="Disconnect"
                    >
                      <UserX className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Disconnect</span>
                    </button>
                  </div>
                </div>

                <div className="flex-1 p-4 space-y-3 overflow-y-auto">
                  {activeMessages.length === 0 ? (
                    <p className="text-xs text-slate-muted text-center py-12">
                      Say hello to {activeConn.displayName}. Remember to keep conversations respectful and supportive.
                    </p>
                  ) : (
                    activeMessages.map((m) => (
                      <div key={m.id} className="flex flex-col items-end">
                        <div className="max-w-xs px-4 py-2.5 rounded-2xl bg-lavender-mist text-slate-deep text-xs">
                          {m.body}
                        </div>
                        <span className="text-[10px] text-slate-muted mt-0.5">{m.sentAt}</span>
                      </div>
                    ))
                  )}
                </div>

                <form onSubmit={handleSend} className="p-3 border-t border-lavender-lilac/50 flex gap-2 bg-cloud/40">
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Write a kind message..."
                    className="flex-1 px-3.5 py-2 rounded-full border border-lavender-lilac text-xs bg-pure focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full bg-slate-deep hover:bg-slate-soft text-pure text-xs font-semibold flex items-center space-x-1"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send</span>
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
