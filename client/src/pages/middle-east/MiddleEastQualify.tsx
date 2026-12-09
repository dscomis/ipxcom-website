import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { Send, Phone, ChevronRight, Shield, Satellite, Radio } from "lucide-react";
import { trpc } from "@/lib/trpc";

interface Message {
  role: "assistant" | "user";
  content: string;
}

const INITIAL_MESSAGE = `Welcome to IPX Middle East — your reconstruction communications partner since 2003.

I'm here to qualify your project and connect you with the right IPX capability. IPX has operated continuously in Iraq since December 2003 — delivering VSAT, VoIP, Cisco infrastructure, and HF radio to USAID, DynCorp, the US Army, and the Louis Berger Group with 99.99% uptime in active conflict zones.

To get started, please tell me:
1. Which country is your project in? (Iraq, Syria, Lebanon, Yemen, Gaza/Palestine, Libya, or other)
2. What type of organization are you? (Government, NGO/USAID, Oil & Gas, Military/Defense, Reconstruction Contractor)
3. What is the primary communications need? (VSAT connectivity, VoIP/telephony, network infrastructure, security systems, or full turnkey solution)`;

export default function MiddleEastQualify() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: INITIAL_MESSAGE },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => `me-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  const [score, setScore] = useState<number | null>(null);
  const [escalated, setEscalated] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const chatMutation = trpc.africa.chat.useMutation({
    onSuccess: (data) => {
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
      if (data.score !== undefined) setScore(data.score);
      if (data.escalated) setEscalated(true);
      setIsLoading(false);
    },
    onError: () => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Thank you for your inquiry. Our Middle East team will contact you directly. Please call +1 713-299-9928 or email middleeast@ipxcom.com for immediate assistance.",
        },
      ]);
      setIsLoading(false);
    },
  });
  const [leadId, setLeadId] = useState<number | undefined>(undefined);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim() || isLoading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setIsLoading(true);
    chatMutation.mutate(
      {
        message: userMsg,
        history: messages.map((m) => ({ role: m.role, content: m.content })),
        leadId,
      },
      {
        onSuccess: (data) => {
          if (data.leadId) setLeadId(data.leadId);
        },
      }
    );
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-white flex flex-col">
      {/* Nav */}
      <nav className="bg-[#0d1117]/95 backdrop-blur border-b border-[#c8a84b]/30 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/middle-east">
            <span className="text-[#c8a84b] font-mono text-sm tracking-widest cursor-pointer hover:text-white transition-colors">
              ← IPX MIDDLE EAST
            </span>
          </Link>
          <span className="text-[#c8a84b]/40">|</span>
          <span className="text-white font-bold">Project Qualifier</span>
        </div>
        <a href="tel:+17132999928" className="flex items-center gap-2 text-[#c8a84b] text-sm hover:underline">
          <Phone className="w-4 h-4" /> +1 713-299-9928
        </a>
      </nav>

      <div className="flex flex-1 max-w-7xl mx-auto w-full px-6 py-8 gap-8">
        {/* Sidebar */}
        <div className="hidden lg:flex flex-col gap-6 w-80 shrink-0">
          <div className="border border-[#c8a84b]/30 bg-[#161b22] p-6">
            <div className="text-[#c8a84b] font-mono text-xs tracking-widest mb-4">IPX IRAQ CREDENTIALS</div>
            <div className="space-y-3 text-sm">
              {[
                { label: "Baghdad Uptime", value: "99.99%" },
                { label: "Years in Iraq", value: "20+" },
                { label: "Verified Projects", value: "9" },
                { label: "First Deployment", value: "Dec 24, 2004" },
              ].map((s) => (
                <div key={s.label} className="flex justify-between">
                  <span className="text-gray-500">{s.label}</span>
                  <span className="text-[#c8a84b] font-bold">{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {score !== null && (
            <div className="border border-[#c8a84b]/30 bg-[#161b22] p-6">
              <div className="text-[#c8a84b] font-mono text-xs tracking-widest mb-3">PROJECT SCORE</div>
              <div className="text-5xl font-bold text-center mb-2" style={{ color: score >= 65 ? "#22c55e" : score >= 40 ? "#f59e0b" : "#ef4444" }}>
                {score}
              </div>
              <div className="text-center text-xs text-gray-500">out of 100</div>
              {score >= 65 && (
                <div className="mt-4 p-3 bg-green-500/10 border border-green-500/30 text-green-400 text-xs text-center">
                  High-priority lead — IPX team will contact you within 2 hours
                </div>
              )}
            </div>
          )}

          {escalated && (
            <div className="border border-green-500/40 bg-green-500/10 p-6">
              <div className="text-green-400 font-bold mb-2">Escalated to IPX Team</div>
              <p className="text-gray-400 text-sm">Your project has been flagged as high-priority. Expect a call from our Middle East team within 2 hours.</p>
              <a href="tel:+17132999928" className="mt-3 flex items-center gap-2 text-[#c8a84b] text-sm hover:underline">
                <Phone className="w-4 h-4" /> Call now: 713-299-9928
              </a>
            </div>
          )}

          <div className="border border-[#c8a84b]/20 bg-[#161b22] p-6">
            <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Key Capabilities</div>
            <div className="space-y-3">
              {[
                { icon: Satellite, label: "C-Band VSAT" },
                { icon: Phone, label: "AltiGen VoIP" },
                { icon: Shield, label: "Cisco / Security" },
                { icon: Radio, label: "HF Radio / GPS" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3 text-sm text-gray-400">
                  <Icon className="w-4 h-4 text-[#c8a84b]" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chat */}
        <div className="flex-1 flex flex-col border border-[#c8a84b]/20 bg-[#161b22]">
          <div className="border-b border-[#c8a84b]/20 px-6 py-4 flex items-center justify-between">
            <div>
              <div className="text-white font-bold">IPX Middle East — Project Qualifier</div>
              <div className="text-gray-500 text-xs">AI-powered qualification · High-score leads escalated to human team</div>
            </div>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4" style={{ maxHeight: "60vh" }}>
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-[#c8a84b] text-black"
                      : "bg-[#0d1117] border border-[#c8a84b]/20 text-gray-300"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-[#0d1117] border border-[#c8a84b]/20 px-4 py-3 text-gray-400 text-sm">
                  <span className="animate-pulse">IPX Middle East team is reviewing your project...</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="border-t border-[#c8a84b]/20 p-4 flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Describe your project, country, organization, and communications needs..."
              className="flex-1 bg-[#0d1117] border border-[#c8a84b]/30 text-white px-4 py-3 text-sm placeholder-gray-600 focus:outline-none focus:border-[#c8a84b]"
            />
            <button
              onClick={sendMessage}
              disabled={isLoading || !input.trim()}
              className="bg-[#c8a84b] text-black px-6 py-3 font-bold hover:bg-[#e8c86b] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
