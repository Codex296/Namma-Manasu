import React, { useState, useEffect } from 'react';
import { Send, ShieldAlert, UserX, Flag } from 'lucide-react';
import { apiClient } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function BuddyChatPage({ connections, onDisconnect, onBlock, onReport }) {
  const { user } = useAuth();
  const [selectedConnId, setSelectedConnId] = useState(connections[0]?.connection_id || null);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [reportStatus, setReportStatus] = useState('');

  const activeConn =
    connections.find((c) => c.connection_id === selectedConnId) || connections[0] || null;

  const loadMessages = async (connId) => {
    if (!connId) return;
    const res = await apiClient.getMessages(connId);
    if (res.ok && res.data?.messages) {
      setMessages(res.data.messages);
    }
  };

  useEffect(() => {
    if (activeConn?.connection_id) {
      loadMessages(activeConn.connection_id);
      const timer = setInterval(() => loadMessages(activeConn.connection_id), 6000);
      return () => clearInterval(timer);
    } else {
      setMessages([]);
    }
  }, [activeConn?.connection_id]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!draft.trim() || !activeConn) return;
    const res = await apiClient.sendMessage(activeConn.connection_id, draft.trim());
    if (res.ok && res.data?.message) {
      setMessages((prev) => [...prev, res.data.message]);
      setDraft('');
    }
  };

  const handleReportClick = async () => {
    if (!activeConn) return;
    await onReport(activeConn.buddy_id);
    setReportStatus(`Report submitted for ${activeConn.display_name}. Thank you for keeping our community safe.`);
    setTimeout(() => setReportStatus(''), 4000);
  };

  return (
    <div className="space-y-6">
      {reportStatus && (
        <div className="p-3.5 rounded-xl bg-lavender-mist border border-lavender-lilac text-xs font-semibold text-slate-deep">
          {reportStatus}
        </div>
      )}

      {connections.length === 0 ? (
        <div className="p-10 rounded-2xl bg-pure/90 border border-lavender-lilac/70 text-center space-y-2">
          <p className="font-display font-semibold text-lg text-slate-deep">No active buddy connections yet</p>
          <p className="text-xs text-slate-soft">
            Once a friend request is mutually accepted, your private conversation will appear here.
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
                key={conn.connection_id}
                onClick={() => setSelectedConnId(conn.connection_id)}
                className={`w-full text-left p-3 rounded-xl text-xs transition-calm ${
                  activeConn?.connection_id === conn.connection_id
                    ? 'bg-lavender-mist text-slate-deep font-semibold'
                    : 'hover:bg-cloud text-slate-soft'
                }`}
              >
                <p>{conn.display_name}</p>
                {conn.department && (
                  <p className="text-[11px] text-slate-muted truncate">{conn.department}</p>
                )}
              </button>
            ))}
          </div>

          {/* Active Chat */}
          <div className="md:col-span-2 rounded-2xl bg-pure/95 border border-lavender-lilac/70 flex flex-col min-h-[380px] overflow-hidden">
            {activeConn && (
              <>
                <div className="p-4 border-b border-lavender-lilac/50 flex items-center justify-between bg-cloud/60">
                  <div>
                    <h4 className="font-semibold text-sm text-slate-deep">{activeConn.display_name}</h4>
                    {activeConn.department && (
                      <p className="text-[11px] text-slate-soft">{activeConn.department}</p>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={handleReportClick}
                      className="p-2 rounded-lg hover:bg-lavender-mist text-slate-soft hover:text-slate-deep text-xs flex items-center space-x-1"
                    >
                      <Flag className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Report</span>
                    </button>
                    <button
                      onClick={() => onBlock(activeConn.buddy_id)}
                      className="p-2 rounded-lg hover:bg-pastel-pink/50 text-slate-soft hover:text-slate-deep text-xs flex items-center space-x-1"
                    >
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Block</span>
                    </button>
                    <button
                      onClick={() => onDisconnect(activeConn.connection_id)}
                      className="p-2 rounded-lg hover:bg-cloud text-slate-soft hover:text-slate-deep text-xs flex items-center space-x-1"
                    >
                      <UserX className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Disconnect</span>
                    </button>
                  </div>
                </div>

                <div className="flex-1 p-4 space-y-3 overflow-y-auto">
                  {messages.length === 0 ? (
                    <p className="text-xs text-slate-muted text-center py-12">
                      Say hello to {activeConn.display_name}. Remember to meet in public campus locations.
                    </p>
                  ) : (
                    messages.map((m) => {
                      const isMe = m.sender_id === user?.user_id;
                      return (
                        <div
                          key={m.message_id}
                          className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                        >
                          <div
                            className={`max-w-xs px-4 py-2.5 rounded-2xl text-xs ${
                              isMe
                                ? 'bg-slate-deep text-pure'
                                : 'bg-lavender-mist text-slate-deep'
                            }`}
                          >
                            {m.body}
                          </div>
                          <span className="text-[10px] text-slate-muted mt-0.5">
                            {new Date(m.sent_at).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>
                      );
                    })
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
