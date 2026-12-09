/**
 * IPXAFRICA — AI Lead Qualification Chatbot
 * Multi-turn AI conversation that qualifies prospects and scores them 0–100.
 * High-score leads (≥65) are escalated to human agents via WhatsApp/SMS/Teams.
 */
import { useState, useRef, useEffect } from 'react';
import { Link } from 'wouter';
import { trpc } from '@/lib/trpc';
import { Send, Phone, MessageCircle, CheckCircle2, Loader2, ArrowLeft, Star, AlertCircle } from 'lucide-react';

type Message = { role: 'user' | 'assistant'; content: string; timestamp: Date };

const WELCOME: Message = {
  role: 'assistant',
  content: `Hello! I'm the IPXAFRICA project qualification assistant. 

I help connect African government, oil & gas, defense, and enterprise organizations with the right IPXAFRICA specialists — including our team that deployed and operates the **767 Emergency Call Center in Lagos** using AltiGen's full contact center suite.

To get started, could you tell me:
**What type of project or challenge are you looking to solve?**

For example: emergency call center, VoIP/UCaaS deployment, SCADA/IoT, satellite connectivity, cybersecurity, or something else?`,
  timestamp: new Date(),
};

function ScoreBadge({ score }: { score: number }) {
  const color = score >= 75 ? '#10b981' : score >= 50 ? '#f59e0b' : '#6b7280';
  const label = score >= 75 ? 'HIGH PRIORITY' : score >= 50 ? 'QUALIFIED' : 'QUALIFYING';
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 border" style={{ borderColor: `${color}40`, backgroundColor: `${color}10` }}>
      <Star className="w-3 h-3" style={{ color }} />
      <span className="text-xs font-mono font-bold" style={{ color }}>{label}</span>
      <span className="text-xs font-mono font-bold" style={{ color }}>{score}/100</span>
    </div>
  );
}

export default function AfricaQualify() {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState('');
  const [leadId, setLeadId] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [escalated, setEscalated] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const chatMutation = trpc.africa.chat.useMutation({
    onSuccess(data) {
      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply, timestamp: new Date() }]);
      if (data.leadId) setLeadId(data.leadId);
      if (data.score !== undefined) setScore(data.score);
      if (data.escalated) setEscalated(true);
    },
    onError() {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'I apologize — I encountered a technical issue. Please call us directly at **+1 (713) 299-9928** or email **engineering@ipxcom.com** and we\'ll respond within 2 hours.',
        timestamp: new Date(),
      }]);
    },
  });

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = () => {
    const text = input.trim();
    if (!text || isTyping) return;
    setInput('');
    const userMsg: Message = { role: 'user', content: text, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);
    chatMutation.mutate({
      message: text,
      leadId: leadId ?? undefined,
      history: messages.map(m => ({ role: m.role, content: m.content })),
    });
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  function renderContent(text: string) {
    // Simple markdown: bold, line breaks
    return text
      .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white">$1</strong>')
      .replace(/\n/g, '<br/>');
  }

  return (
    <div className="min-h-screen bg-[#0a0f0a] flex flex-col">

      {/* ── HEADER ─────────────────────────────────────────────────────── */}
      <div className="border-b border-[#f59e0b]/10 bg-[#0d150d]">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/africa">
              <button className="flex items-center gap-1.5 text-[#f59e0b] hover:text-white transition-colors text-sm font-medium">
                <ArrowLeft className="w-4 h-4" /> IPXAFRICA
              </button>
            </Link>
            <div className="h-4 w-px bg-[#f59e0b]/20" />
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#10b981] rounded-full animate-pulse" />
              <span className="text-gray-400 text-xs font-mono">AI QUALIFICATION ASSISTANT · ONLINE</span>
            </div>
          </div>
          {score > 0 && <ScoreBadge score={score} />}
        </div>
      </div>

      {/* ── CHAT AREA ──────────────────────────────────────────────────── */}
      <div className="flex-1 max-w-4xl w-full mx-auto px-6 py-6 flex flex-col gap-4 overflow-y-auto" style={{minHeight: 0}}>

        {/* Context banner */}
        <div className="bg-[#111a11] border border-[#f59e0b]/15 p-4 flex items-start gap-3">
          <div className="w-8 h-8 bg-[#f59e0b]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            <MessageCircle className="w-4 h-4 text-[#f59e0b]" />
          </div>
          <div>
            <div className="text-white text-sm font-bold mb-0.5">IPXAFRICA Project Qualification</div>
            <div className="text-gray-500 text-xs leading-relaxed">
              Our AI assistant will understand your requirements and connect you with the right specialist. High-priority projects are escalated to a human agent within 2 hours. Reference: <span className="text-[#f59e0b]">Lagos 767 Emergency Call Center (AltiGen)</span>
            </div>
          </div>
        </div>

        {/* Messages */}
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
            {/* Avatar */}
            {msg.role === 'assistant' ? (
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/pasted_file_VnkNNO_image_0b27294a.png"
                alt="IPX"
                className="w-8 h-8 flex-shrink-0 object-contain"
              />
            ) : (
              <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center text-xs font-black bg-[#1a2a1a] border border-[#f59e0b]/10 text-gray-400">
                YOU
              </div>
            )}

            {/* Bubble */}
            <div className={`max-w-[75%] ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
              <div className={`px-4 py-3 text-sm leading-relaxed ${
                msg.role === 'assistant'
                  ? 'bg-[#111a11] border border-[#f59e0b]/10 text-gray-200'
                  : 'bg-[#f59e0b]/10 border border-[#f59e0b]/20 text-white'
              }`}
                dangerouslySetInnerHTML={{ __html: renderContent(msg.content) }}
              />
              <span className="text-gray-700 text-xs px-1">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex gap-3">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/pasted_file_VnkNNO_image_0b27294a.png"
              alt="IPX"
              className="w-8 h-8 flex-shrink-0 object-contain"
            />
            <div className="bg-[#111a11] border border-[#f59e0b]/10 px-4 py-3 flex items-center gap-2">
              <Loader2 className="w-4 h-4 text-[#f59e0b] animate-spin" />
              <span className="text-gray-500 text-sm">Analyzing your requirements...</span>
            </div>
          </div>
        )}

        {/* Escalation success banner */}
        {escalated && (
          <div className="bg-[#10b981]/10 border border-[#10b981]/30 p-5 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-[#10b981] font-bold text-sm mb-1">Your project has been escalated to a human specialist</div>
              <div className="text-gray-400 text-sm">An IPXAFRICA specialist will contact you within 2 hours via your preferred channel. For urgent matters, call <a href="tel:+17132999928" className="text-[#f59e0b] font-bold">+1 (713) 299-9928</a>.</div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* ── INPUT BAR ──────────────────────────────────────────────────── */}
      <div className="border-t border-[#f59e0b]/10 bg-[#0d150d]">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex gap-3">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Describe your project or ask a question..."
              disabled={isTyping || escalated}
              className="flex-1 bg-[#111a11] border border-[#f59e0b]/20 text-white placeholder-gray-600 px-4 py-3 text-sm focus:outline-none focus:border-[#f59e0b]/50 disabled:opacity-50"
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || isTyping || escalated}
              className="bg-[#f59e0b] text-[#0a0f0a] px-5 py-3 font-bold hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center justify-between mt-3">
            <div className="flex gap-4">
              {['Emergency Call Center', 'VoIP / Teams', 'SCADA / IoT', 'Satellite'].map(q => (
                <button
                  key={q}
                  onClick={() => { setInput(q); inputRef.current?.focus(); }}
                  className="text-xs text-gray-600 hover:text-[#f59e0b] transition-colors font-mono"
                >
                  {q}
                </button>
              ))}
            </div>
            <a href="tel:+17132999928" className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-[#f59e0b] transition-colors font-mono">
              <Phone className="w-3 h-3" /> +1 (713) 299-9928
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
