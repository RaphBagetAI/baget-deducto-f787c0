"use client";

import React, { useState, useEffect } from "react";

// --- INLINE SVG ICONS ---
const SparklesIcon = () => (
  <svg className="w-5 h-5 text-accent animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const WhatsAppIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.457L0 24zm6.59-11.127c-.244-.122-1.442-.712-1.666-.793-.223-.081-.385-.122-.547.122-.162.244-.629.793-.771.956-.143.162-.285.183-.528.061-.243-.122-.988-.364-1.879-1.157-.692-.618-1.159-1.381-1.295-1.625-.137-.244-.015-.376.107-.497.11-.11.244-.285.365-.426.122-.143.162-.244.244-.406.081-.162.041-.305-.02-.426-.061-.122-.547-1.32-.75-1.81-.197-.474-.398-.41-.547-.417-.14-.007-.302-.008-.462-.008-.162 0-.426.061-.649.305-.224.244-.854.834-.854 2.031 0 1.198.873 2.354.995 2.516.122.162 1.718 2.623 4.161 3.682.581.252 1.035.402 1.39.515.584.186 1.116.16 1.536.097.47-.071 1.442-.589 1.646-1.159.203-.569.203-1.057.142-1.159-.06-.101-.223-.162-.466-.283z" />
  </svg>
);

const CheckIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
  </svg>
);

const ArrowUpRightIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 19L19 5M19 5H8M19 5v11" />
  </svg>
);

const ChartBarIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
  </svg>
);

const ListBulletIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
  </svg>
);

const ShieldCheckIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const PhoneIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const CogIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export default function LandingPage() {
  const [isClient, setIsClient] = useState(false);

  // --- MOCK PLAYGROUND CHAT STATES ---
  const [chatInput, setChatInput] = useState("spent $54.99 on Adobe subscription");
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "user" | "bot"; text: string; details?: any }>>([
    {
      sender: "bot",
      text: "Hey independent creative! 🎨 I am your Deducto receipt assistant. Just text me what you bought (e.g. 'spent $45 on lunch with a client' or 'paid $120 for Facebook ads'). I'll extract prices and sort them to your exact tax write-offs!"
    }
  ]);
  const [chatLoading, setChatLoading] = useState(false);

  // --- MOCK DASHBOARD STATES ---
  const [dashboardTotal, setDashboardTotal] = useState(1424.50);
  const [categorySpending, setCategorySpending] = useState({
    "Gear & Supplies": 520.00,
    "Software & SaaS": 342.00,
    "Business Travel": 240.00,
    "Client Meals": 184.50,
    "Marketing & Web": 138.00,
  });
  
  const [transactions, setTransactions] = useState<Array<{
    id: string;
    date: string;
    note: string;
    amount: number;
    category: string;
    method: "WhatsApp" | "Web";
  }>>([
    { id: "1", date: "Dec 18", note: "Figma Professional Plan", amount: 15.00, category: "Software & SaaS", method: "WhatsApp" },
    { id: "2", date: "Dec 15", note: "Client lunch at Blue Bottle", amount: 45.50, category: "Client Meals", method: "WhatsApp" },
    { id: "3", date: "Dec 12", note: "Apple Store (MacBook Charger)", amount: 89.00, category: "Gear & Supplies", method: "WhatsApp" },
    { id: "4", date: "Dec 10", note: "Adobe Creative Cloud", amount: 54.99, category: "Software & SaaS", method: "WhatsApp" },
    { id: "5", date: "Dec 05", note: "Facebook Ads Campaign", amount: 120.00, category: "Marketing & Web", method: "WhatsApp" },
  ]);

  const [activeTab, setActiveTab] = useState<"overview" | "transactions" | "budgets" | "export">("overview");

  // --- MOCK AUTH FORM STATES ---
  const [authMode, setAuthMode] = useState<"signup" | "login">("signup");
  const [planType, setPlanType] = useState<"monthly" | "annual">("monthly");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [roscaConsent, setRoscaConsent] = useState(false);
  const [authSuccess, setAuthSuccess] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // --- SIMULATION LOG STATES ---
  const [simulatedUser, setSimulatedUser] = useState<string | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // --- STATIC LOCAL CHAT PARSER ---
  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;

    const userText = chatInput;
    setChatMessages(prev => [...prev, { sender: "user", text: userText }]);
    setChatInput("");
    setChatLoading(true);

    setTimeout(() => {
      // Local regex parsing logic
      const clean = userText.toLowerCase();
      const amountMatch = clean.match(/\$?\s*(\d+(\.\d{2})?)/);
      const parsedAmount = amountMatch ? parseFloat(amountMatch[1]) : 25.00;
      
      let parsedCategory = "Software & SaaS";
      if (clean.includes("lunch") || clean.includes("meals") || clean.includes("dinner") || clean.includes("coffee") || clean.includes("food") || clean.includes("restaurant")) {
        parsedCategory = "Client Meals";
      } else if (clean.includes("gear") || clean.includes("supplies") || clean.includes("charger") || clean.includes("camera") || clean.includes("apple") || clean.includes("lens") || clean.includes("co-working")) {
        parsedCategory = "Gear & Supplies";
      } else if (clean.includes("travel") || clean.includes("uber") || clean.includes("flight") || clean.includes("ride") || clean.includes("taxi") || clean.includes("gas") || clean.includes("mileage")) {
        parsedCategory = "Business Travel";
      } else if (clean.includes("ads") || clean.includes("facebook") || clean.includes("marketing") || clean.includes("promo") || clean.includes("instagram") || clean.includes("design")) {
        parsedCategory = "Marketing & Web";
      }

      let parsedNote = userText;
      // Strip out price and basic verbs
      parsedNote = parsedNote
        .replace(/\$?\s*\d+(\.\d{2})?/, "")
        .replace(/spent|paid|bought|for|on/g, "")
        .replace(/\s+/g, " ")
        .trim();
      
      if (!parsedNote) parsedNote = "Misc freelance purchase";
      parsedNote = parsedNote.charAt(0).toUpperCase() + parsedNote.slice(1);

      const newTx = {
        id: Math.random().toString(),
        date: "Today",
        note: parsedNote,
        amount: parsedAmount,
        category: parsedCategory,
        method: "WhatsApp" as const
      };

      // Add to messages
      setChatMessages(prev => [...prev, {
        sender: "bot",
        text: `Success! Auto-logged "${parsedNote}" under "${parsedCategory}".`,
        details: newTx
      }]);

      // Update Mock Dashboard states!
      setTransactions(prev => [newTx, ...prev]);
      setDashboardTotal(prev => prev + parsedAmount);
      setCategorySpending(prev => ({
        ...prev,
        [parsedCategory]: ((prev as any)[parsedCategory] || 0) + parsedAmount
      }));

      setChatLoading(false);
      
      // Trigger a soft scrolling notification to scroll down to check dashboard
      const dashboardEl = document.getElementById("mock-dashboard");
      if (dashboardEl) {
        // Soft focus outline effect
        dashboardEl.classList.add("ring-4", "ring-accent/40");
        setTimeout(() => dashboardEl.classList.remove("ring-4", "ring-accent/40"), 2000);
      }
    }, 1200);
  };

  // --- MOCK AUTHENTICATION SUBMISSION ---
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);

    setTimeout(() => {
      if (authMode === "signup" && !roscaConsent) {
        setAuthError("You must authorize recurring auto-renewals to start tracking.");
        setAuthLoading(false);
        return;
      }

      setAuthLoading(false);
      setAuthSuccess(true);
      const username = name.split(" ")[0] || email.split("@")[0];
      setSimulatedUser(username);

      // Scroll to dashboard
      setTimeout(() => {
        const dashboardSection = document.getElementById("mock-dashboard-section");
        if (dashboardSection) {
          dashboardSection.scrollIntoView({ behavior: "smooth" });
        }
      }, 1000);
    }, 1500);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (!isClient) return null;

  return (
    <div className="flex flex-col min-h-screen bg-bg text-ink selection:bg-accent-soft selection:text-accent">
      
      {/* GLOBAL BANNER */}
      <div className="bg-accent text-on-accent text-center py-2 px-4 text-xs font-semibold tracking-wide">
        ⚡ Deducto Preview Mode: 100% static, fast-loading, privacy-enforced simulation. No credit card required.
      </div>

      {/* HEADER NAVBAR */}
      <header className="sticky top-0 z-50 bg-bg/85 backdrop-blur-md border-b border-border/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-accent flex items-center justify-center p-2 shadow-cta">
              <svg className="w-5 h-5 text-on-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="3" y="3" width="18" height="18" rx="4" />
                <path d="M7 14h10M7 10h6" strokeLinecap="round" />
              </svg>
            </div>
            <span className="font-display text-xl font-bold tracking-tight">Deducto</span>
            {simulatedUser && (
              <span className="bg-accent-soft text-accent text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider animate-bounce">
                Simulated User: {simulatedUser}
              </span>
            )}
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection("how-it-works")} className="text-sm font-semibold text-muted hover:text-ink transition-colors cursor-pointer border-none bg-transparent">How It Works</button>
            <button onClick={() => scrollToSection("mock-dashboard-section")} className="text-sm font-semibold text-muted hover:text-ink transition-colors cursor-pointer border-none bg-transparent">Interactive Dashboard</button>
            <button onClick={() => scrollToSection("features")} className="text-sm font-semibold text-muted hover:text-ink transition-colors cursor-pointer border-none bg-transparent">Features</button>
            <button onClick={() => scrollToSection("comparison")} className="text-sm font-semibold text-muted hover:text-ink transition-colors cursor-pointer border-none bg-transparent">Why Deducto</button>
            <button onClick={() => scrollToSection("pricing")} className="text-sm font-semibold text-muted hover:text-ink transition-colors cursor-pointer border-none bg-transparent">Pricing</button>
            <button onClick={() => scrollToSection("faq")} className="text-sm font-semibold text-muted hover:text-ink transition-colors cursor-pointer border-none bg-transparent">FAQ</button>
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => scrollToSection("pricing")}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-bold bg-accent text-on-accent hover:bg-accent/90 shadow-cta hover:translate-y-[-1px] transition-all"
            >
              Start Free Trial
            </button>
          </div>
        </div>
      </header>

      {/* SECTION 1: HERO (Dark, High-Contrast background per DESIGN.md archetype) */}
      <section className="relative overflow-hidden bg-bg-alt text-on-accent pt-24 pb-20 sm:pb-32 border-b border-border/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* HERO TEXT */}
            <div className="lg:col-span-6 space-y-8 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-extrabold tracking-wider uppercase">
                <SparklesIcon />
                <span>Zero Bank-Syncing • Absolute Privacy</span>
              </div>
              
              <h1 className="font-display font-extrabold tracking-tight text-white text-display leading-[0.95]">
                Freelance write-offs,<br />
                <span className="text-accent">solved via text.</span>
              </h1>
              
              <p className="text-slate-300 leading-relaxed text-lead max-w-xl font-body">
                Deducto is a dead-simple personal expense tracker for creative solopreneurs. Text our automated Receipt Bot (e.g. <span className="italic font-medium text-white bg-white/5 px-1.5 py-0.5 rounded">"spent $45 on Figma templates"</span>) and we map it directly to IRS Schedule C tax write-offs in 10 seconds flat.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => scrollToSection("pricing")}
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-bold bg-accent text-on-accent hover:bg-accent/90 shadow-cta hover:translate-y-[-2px] transition-all cursor-pointer"
                >
                  Start Tracking Free
                </button>
                <button
                  onClick={() => scrollToSection("mock-dashboard-section")}
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-bold bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:translate-y-[-1px] transition-all cursor-pointer"
                >
                  Explore Dashboard Demo
                </button>
              </div>

              {/* Trust/Micro-disclosure text */}
              <div className="flex items-center gap-4 text-[11px] text-slate-400 font-medium pt-2">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  FTC & ROSCA Compliant
                </span>
                <span>•</span>
                <span>No Credit Card Required</span>
                <span>•</span>
                <span>Zero Spreadsheet Maintenance</span>
              </div>
            </div>

            {/* HERO VISUAL (Interactive WhatsApp Chat Bot Simulator) */}
            <div className="lg:col-span-6 relative">
              <div className="absolute inset-0 bg-accent/5 rounded-3xl blur-3xl -z-10" />
              
              <div className="bg-bg-alt border border-white/10 shadow-lg rounded-3xl overflow-hidden max-w-md mx-auto">
                {/* Header of WhatsApp phone */}
                <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-emerald-600 flex items-center justify-center shadow-md">
                      <WhatsAppIcon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-sm leading-none text-white">Deducto Receipt Bot</h4>
                      <span className="text-[10px] text-emerald-400 font-medium animate-pulse">Online • Automated Accountant</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  </div>
                </div>

                {/* Message Log Body */}
                <div className="p-5 space-y-4 bg-slate-950 min-h-[320px] flex flex-col justify-between">
                  <div className="space-y-3 overflow-y-auto max-h-[260px] pr-1">
                    {chatMessages.map((msg, idx) => (
                      <div key={idx} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                        <div className={`p-3 rounded-2xl max-w-[85%] text-xs leading-relaxed shadow-sm ${
                          msg.sender === "user"
                            ? "bg-emerald-600 text-white rounded-tr-none"
                            : "bg-slate-900 border border-white/5 text-slate-200 rounded-tl-none"
                        }`}>
                          {msg.text}
                          
                          {msg.details && (
                            <div className="mt-2.5 pt-2 border-t border-white/10 space-y-1 text-[10px] text-slate-300">
                              <p className="font-semibold text-emerald-400 flex items-center gap-1">
                                <span className="w-1 h-1 rounded-full bg-emerald-400" />
                                Mapped to IRS Form 1040
                              </p>
                              <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 font-mono text-[9px] text-slate-400 mt-1">
                                <span>Note:</span> <span className="text-white">{msg.details.note}</span>
                                <span>Amount:</span> <span className="text-white">${msg.details.amount.toFixed(2)}</span>
                                <span>Category:</span> <span className="text-accent font-semibold">{msg.details.category}</span>
                                <span>Source:</span> <span className="text-white">WhatsApp Log</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                    
                    {chatLoading && (
                      <div className="flex justify-start">
                        <div className="bg-slate-900 border border-white/5 text-slate-400 p-3 rounded-2xl rounded-tl-none text-xs flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                          <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                          <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                          Analyzing receipt sentence...
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Message Input Box */}
                  <form onSubmit={handleChatSubmit} className="mt-4 pt-3 border-t border-white/5">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder="Type expense (e.g. paid $15 figma)..."
                        className="flex-1 px-4 py-2.5 text-xs rounded-xl border border-white/10 bg-slate-900 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
                        disabled={chatLoading}
                      />
                      <button
                        type="submit"
                        className="px-4 py-2.5 bg-accent text-white rounded-xl text-xs font-bold hover:bg-accent/90 disabled:opacity-50 transition-all cursor-pointer shadow-cta"
                        disabled={chatLoading}
                      >
                        Send Text
                      </button>
                    </div>
                    <div className="flex justify-between text-[9px] text-slate-500 mt-2 px-1">
                      <span>💡 Try: "client dinner $45" or "uber 12 dollars"</span>
                      <span className="text-accent font-semibold animate-pulse">Updates Dashboard below live!</span>
                    </div>
                  </form>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: SOCIAL PROOF METRICS (Light surface background) */}
      <section className="py-16 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold text-muted uppercase tracking-widest mb-8">COMPLIANT WRITE-OFFS & TRACKING FOR CREATIVES</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            <div className="space-y-1">
              <p className="font-display text-4xl font-extrabold text-accent">1,200+</p>
              <p className="text-xs text-muted font-bold">Active Creative Solopreneurs</p>
            </div>
            <div className="space-y-1">
              <p className="font-display text-4xl font-extrabold text-accent">$2.4M+</p>
              <p className="text-xs text-muted font-bold">Tax Deductions Accounted</p>
            </div>
            <div className="space-y-1">
              <p className="font-display text-4xl font-extrabold text-accent">10 Secs</p>
              <p className="text-xs text-muted font-bold">Average Text-to-Log Time</p>
            </div>
            <div className="space-y-1">
              <p className="font-display text-4xl font-extrabold text-accent">Zero</p>
              <p className="text-xs text-muted font-bold">Bank Connections Required</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: HOW IT WORKS (Dark contrast background) */}
      <section id="how-it-works" className="py-20 sm:py-28 bg-bg-alt text-on-accent border-b border-border/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-accent text-xs font-extrabold uppercase tracking-widest">Dead-Simple 3-Step Process</span>
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-white h2">
              Log transactions instantly while on the go
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto font-body">
              No bank logins. No spreadsheets. No double-entry headaches. We respect your security and privacy.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Step 1 */}
            <div className="space-y-5 bg-slate-900 border border-white/5 rounded-2xl p-8 relative hover:border-accent/40 transition-all">
              <div className="absolute top-6 right-6 font-display text-4xl font-black text-accent/10 select-none">01</div>
              <div className="w-12 h-12 rounded-xl bg-accent/20 text-accent flex items-center justify-center font-bold text-xl">
                💬
              </div>
              <h3 className="font-display text-xl font-bold text-white">1. Send a Conversation Log</h3>
              <p className="text-slate-400 text-sm leading-relaxed font-body">
                Text our dedicated receipt line. Write exactly what you spent naturally: <span className="text-white italic">"spent 45 for client lunch"</span> or <span className="text-white italic">"paid $15 to Adobe SaaS"</span>.
              </p>
            </div>

            {/* Step 2 */}
            <div className="space-y-5 bg-slate-900 border border-white/5 rounded-2xl p-8 relative hover:border-accent/40 transition-all">
              <div className="absolute top-6 right-6 font-display text-4xl font-black text-accent/10 select-none">02</div>
              <div className="w-12 h-12 rounded-xl bg-accent/20 text-accent flex items-center justify-center font-bold text-xl">
                🧠
              </div>
              <h3 className="font-display text-xl font-bold text-white">2. Automatic AI Taxonomy</h3>
              <p className="text-slate-400 text-sm leading-relaxed font-body">
                Our lightweight schema parser isolates the amount, matches context keywords, and categorizes it into compliance tax lines like Schedule C Line 24b.
              </p>
            </div>

            {/* Step 3 */}
            <div className="space-y-5 bg-slate-900 border border-white/5 rounded-2xl p-8 relative hover:border-accent/40 transition-all">
              <div className="absolute top-6 right-6 font-display text-4xl font-black text-accent/10 select-none">03</div>
              <div className="w-12 h-12 rounded-xl bg-accent/20 text-accent flex items-center justify-center font-bold text-xl">
                📈
              </div>
              <h3 className="font-display text-xl font-bold text-white">3. Review and File Fast</h3>
              <p className="text-slate-400 text-sm leading-relaxed font-body">
                Your private web dashboard aggregates everything securely. Monitor custom budgets, check your tax summaries, and trigger direct CSV write-off exports.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE INTERACTIVE MOCK DASHBOARD PREVIEW (Light background, premium center-piece) */}
      <section id="mock-dashboard-section" className="py-20 sm:py-28 bg-bg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-accent text-xs font-bold uppercase tracking-wider">The Heart Of Deducto</span>
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-ink h2">
              Your Private Member Dashboard
            </h2>
            <p className="text-muted text-lg max-w-xl mx-auto">
              This is where your text logs magically organize. Check real-time totals, monitor category budgets, and review IRS-ready records.
            </p>
          </div>

          {/* DUAL-WIDGET WRAPPER: SIDEBAR + CONTENT MOCKUP */}
          <div id="mock-dashboard" className="bg-bg border border-border rounded-3xl shadow-lg overflow-hidden transition-all duration-300 max-w-6xl mx-auto">
            
            {/* Dashboard Header Panel */}
            <div className="bg-bg-alt text-on-accent px-6 py-4 flex flex-col sm:flex-row justify-between items-center border-b border-white/10 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center p-1.5 shadow">
                  <svg className="w-full h-full text-on-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <rect x="3" y="3" width="18" height="18" rx="4" />
                    <path d="M7 14h10M7 10h6" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-white">Deducto Member Account</h3>
                  <p className="text-[10px] text-slate-400">Sole Proprietor Schedule C Track</p>
                </div>
              </div>

              {/* Simulation Quick Add Actions */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-slate-400 font-semibold hidden md:inline">Simulate quick log:</span>
                <button
                  onClick={() => {
                    const parsed = {
                      id: Math.random().toString(),
                      date: "Today",
                      note: "Client Coffee (Starbucks)",
                      amount: 14.50,
                      category: "Client Meals",
                      method: "Web" as const
                    };
                    setTransactions(prev => [parsed, ...prev]);
                    setDashboardTotal(prev => prev + 14.50);
                    setCategorySpending(prev => ({ ...prev, "Client Meals": prev["Client Meals"] + 14.50 }));
                  }}
                  className="bg-accent/20 text-accent hover:bg-accent/30 border border-accent/30 text-[10px] font-bold px-3 py-1.5 rounded-full transition-all cursor-pointer"
                >
                  + Log $14.50 Meals
                </button>
                <button
                  onClick={() => {
                    const parsed = {
                      id: Math.random().toString(),
                      date: "Today",
                      note: "Figma Template Kit",
                      amount: 45.00,
                      category: "Software & SaaS",
                      method: "Web" as const
                    };
                    setTransactions(prev => [parsed, ...prev]);
                    setDashboardTotal(prev => prev + 45.00);
                    setCategorySpending(prev => ({ ...prev, "Software & SaaS": prev["Software & SaaS"] + 45.00 }));
                  }}
                  className="bg-accent/20 text-accent hover:bg-accent/30 border border-accent/30 text-[10px] font-bold px-3 py-1.5 rounded-full transition-all cursor-pointer"
                >
                  + Log $45.00 Software
                </button>
                <button
                  onClick={() => {
                    const parsed = {
                      id: Math.random().toString(),
                      date: "Today",
                      note: "Facebook Lead Ads",
                      amount: 80.00,
                      category: "Marketing & Web",
                      method: "Web" as const
                    };
                    setTransactions(prev => [parsed, ...prev]);
                    setDashboardTotal(prev => prev + 80.00);
                    setCategorySpending(prev => ({ ...prev, "Marketing & Web": prev["Marketing & Web"] + 80.00 }));
                  }}
                  className="bg-accent/20 text-accent hover:bg-accent/30 border border-accent/30 text-[10px] font-bold px-3 py-1.5 rounded-full transition-all cursor-pointer"
                >
                  + Log $80.00 Marketing
                </button>
              </div>
            </div>

            {/* Dashboard Inner Grid */}
            <div className="grid md:grid-cols-12 min-h-[480px]">
              
              {/* Sidebar Tabs Mock */}
              <div className="md:col-span-3 border-r border-border bg-slate-50 p-4 space-y-1.5">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-lg transition-colors border-none cursor-pointer text-left ${activeTab === "overview" ? "bg-accent text-on-accent" : "text-muted hover:bg-border/30 hover:text-ink"}`}
                >
                  <ChartBarIcon className="w-4 h-4" />
                  📊 Overview Summary
                </button>
                <button
                  onClick={() => setActiveTab("transactions")}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-lg transition-colors border-none cursor-pointer text-left ${activeTab === "transactions" ? "bg-accent text-on-accent" : "text-muted hover:bg-border/30 hover:text-ink"}`}
                >
                  <ListBulletIcon className="w-4 h-4" />
                  💸 Transactions ({transactions.length})
                </button>
                <button
                  onClick={() => setActiveTab("budgets")}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-lg transition-colors border-none cursor-pointer text-left ${activeTab === "budgets" ? "bg-accent text-on-accent" : "text-muted hover:bg-border/30 hover:text-ink"}`}
                >
                  <CogIcon className="w-4 h-4" />
                  🎯 Custom Budgets
                </button>
                <button
                  onClick={() => setActiveTab("export")}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-lg transition-colors border-none cursor-pointer text-left ${activeTab === "export" ? "bg-accent text-on-accent" : "text-muted hover:bg-border/30 hover:text-ink"}`}
                >
                  <ShieldCheckIcon className="w-4 h-4" />
                  📥 Tax Export (Form 1040)
                </button>

                <div className="pt-6 mt-6 border-t border-border space-y-3">
                  <div className="bg-accent-soft p-3.5 rounded-xl border border-accent/20">
                    <h5 className="text-[10px] font-bold text-accent uppercase tracking-widest mb-1">PRO ADVICE</h5>
                    <p className="text-[11px] text-muted-foreground leading-normal">
                      Every dollar logged through Deducto reduces taxable freelance income. Track co-working passes under Supplies!
                    </p>
                  </div>
                </div>
              </div>

              {/* Main Content Area */}
              <div className="md:col-span-9 p-6 sm:p-8 space-y-6">
                
                {activeTab === "overview" && (
                  <div className="space-y-6 animate-fadeIn">
                    
                    {/* Widget metric strips */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="bg-surface border border-border p-4 rounded-xl">
                        <span className="text-[10px] font-bold text-muted uppercase tracking-wider">Spending This Month</span>
                        <div className="font-display text-2xl font-black text-ink mt-1">
                          ${dashboardTotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                        <span className="text-[10px] text-emerald-600 font-semibold mt-1 inline-flex items-center gap-0.5">
                          ▲ +31.4% MoM (Full tracking active)
                        </span>
                      </div>

                      <div className="bg-surface border border-border p-4 rounded-xl">
                        <span className="text-[10px] font-bold text-muted uppercase tracking-wider">Estimated Tax Savings</span>
                        <div className="font-display text-2xl font-black text-accent mt-1">
                          ${(dashboardTotal * 0.3).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                        <p className="text-[9px] text-muted mt-1">Based on a combined 30% Schedule C tax rate</p>
                      </div>

                      <div className="bg-surface border border-border p-4 rounded-xl">
                        <span className="text-[10px] font-bold text-muted uppercase tracking-wider">MoM Compliance Audit</span>
                        <div className="font-display text-base font-black text-ink mt-1.5 flex items-center gap-1.5 text-emerald-600">
                          <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
                          100% IRS Compliant
                        </div>
                        <p className="text-[9px] text-muted mt-1">Structured directly on Form 1040 lines</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-12 gap-6">
                      
                      {/* Left graph: Categories & Progress bars */}
                      <div className="md:col-span-7 bg-white border border-border p-5 rounded-xl space-y-4">
                        <div className="flex justify-between items-center pb-2 border-b border-border">
                          <h4 className="font-display text-xs font-bold text-ink uppercase tracking-wider">Schedule C Write-off Allocation</h4>
                          <span className="text-[9px] bg-accent-soft text-accent font-bold px-2 py-0.5 rounded uppercase">Live Breakdown</span>
                        </div>

                        <div className="space-y-3.5">
                          {Object.entries(categorySpending).map(([catName, spent]) => {
                            const budgetMap: any = {
                              "Gear & Supplies": 600,
                              "Software & SaaS": 400,
                              "Business Travel": 500,
                              "Client Meals": 200,
                              "Marketing & Web": 300,
                            };
                            const budget = budgetMap[catName] || 300;
                            const percent = Math.min(Math.round((spent / budget) * 100), 100);
                            
                            return (
                              <div key={catName} className="space-y-1">
                                <div className="flex justify-between items-center text-[11px] font-semibold text-ink">
                                  <span>{catName}</span>
                                  <span className="text-muted">
                                    ${spent.toFixed(2)} / <span className="font-bold text-ink">${budget}</span> ({percent}%)
                                  </span>
                                </div>
                                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                  <div 
                                    className={`h-full rounded-full transition-all duration-500 ${
                                      percent > 90 
                                        ? "bg-amber-500" 
                                        : "bg-accent"
                                    }`}
                                    style={{ width: `${percent}%` }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Right graph: Month over Month comparison trend bars */}
                      <div className="md:col-span-5 bg-white border border-border p-5 rounded-xl flex flex-col justify-between">
                        <div className="pb-2 border-b border-border">
                          <h4 className="font-display text-xs font-bold text-ink uppercase tracking-wider">MoM Tracker comparison</h4>
                        </div>
                        
                        {/* Bar comparison graph */}
                        <div className="flex items-end justify-around h-36 pt-4">
                          <div className="flex flex-col items-center gap-1.5">
                            <div className="text-[10px] font-mono text-muted">$842.10</div>
                            <div className="w-8 bg-slate-200 hover:bg-slate-300 rounded-t-md transition-all" style={{ height: "60px" }} />
                            <div className="text-[10px] font-bold text-muted">October</div>
                          </div>
                          <div className="flex flex-col items-center gap-1.5">
                            <div className="text-[10px] font-mono text-muted">$1,084.30</div>
                            <div className="w-8 bg-slate-200 hover:bg-slate-300 rounded-t-md transition-all" style={{ height: "80px" }} />
                            <div className="text-[10px] font-bold text-muted">November</div>
                          </div>
                          <div className="flex flex-col items-center gap-1.5">
                            <div className="text-[10px] font-mono text-accent font-bold">${dashboardTotal.toFixed(0)}</div>
                            <div className="w-8 bg-accent rounded-t-md transition-all shadow-cta" style={{ height: "110px" }} />
                            <div className="text-[10px] font-bold text-accent">December</div>
                          </div>
                        </div>

                        <div className="text-[10px] text-muted text-center italic mt-2">
                          💡 You have captured <span className="font-bold text-ink">31.4%</span> more business deductions this month by logging via WhatsApp!
                        </div>
                      </div>

                    </div>

                    {/* Automatic Monthly Summary Box */}
                    <div className="bg-slate-50 border border-border rounded-xl p-4 flex items-center justify-between gap-4">
                      <div className="space-y-1">
                        <h5 className="text-[11px] font-bold text-ink flex items-center gap-1">
                          📊 December Automatic Write-Off Summary
                        </h5>
                        <p className="text-[11px] text-muted leading-relaxed">
                          Your total spending of <span className="font-bold text-ink">${dashboardTotal.toFixed(2)}</span> qualifies as deductible expense under Form 1040 Schedule C. Deducto has compiled your ledger securely. No audits flagged.
                        </p>
                      </div>
                      <button 
                        onClick={() => setActiveTab("export")}
                        className="bg-accent text-on-accent text-xs font-bold px-4 py-2 rounded-lg hover:bg-accent/90 transition-all border-none cursor-pointer shadow-cta whitespace-nowrap"
                      >
                        Download Report
                      </button>
                    </div>

                  </div>
                )}

                {activeTab === "transactions" && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="flex justify-between items-center pb-2 border-b border-border">
                      <h4 className="font-display text-sm font-bold text-ink">Recent Transaction History</h4>
                      <span className="text-xs text-muted">Showing all logged writes</span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-border text-[10px] font-bold uppercase tracking-wider text-muted">
                            <th className="py-2.5">Date</th>
                            <th className="py-2.5">Note</th>
                            <th className="py-2.5">Category</th>
                            <th className="py-2.5 text-right">Amount</th>
                            <th className="py-2.5 text-center">Source</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border text-xs text-ink font-body">
                          {transactions.map(tx => (
                            <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                              <td className="py-3 text-muted">{tx.date}</td>
                              <td className="py-3 font-semibold">{tx.note}</td>
                              <td className="py-3">
                                <span className="bg-accent-soft text-accent text-[9px] font-bold px-2 py-0.5 rounded border border-accent/10 uppercase">
                                  {tx.category}
                                </span>
                              </td>
                              <td className="py-3 text-right font-mono font-bold">${tx.amount.toFixed(2)}</td>
                              <td className="py-3 text-center">
                                <span className="bg-emerald-50 text-emerald-700 text-[9px] font-semibold px-1.5 py-0.5 rounded border border-emerald-100 flex items-center justify-center gap-0.5 w-max mx-auto">
                                  {tx.method === "WhatsApp" ? "💬 Phone" : "💻 Web"}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeTab === "budgets" && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="pb-2 border-b border-border flex justify-between items-center">
                      <h4 className="font-display text-sm font-bold text-ink">Set Category Budget Thresholds</h4>
                      <span className="text-xs text-muted">Control your monthly outlays</span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="bg-slate-50 p-4 rounded-xl border border-border space-y-3">
                        <h5 className="text-xs font-bold text-ink">Configure Warning Limits</h5>
                        <p className="text-[11px] text-muted leading-relaxed">
                          Set custom warning budgets. When you log expenses over WhatsApp, Deducto will warning-flag when you cross 85% of your threshold.
                        </p>
                        <div className="space-y-2 pt-2">
                          <label className="text-[10px] font-bold uppercase text-ink">Target Category</label>
                          <select className="w-full text-xs px-3 py-2 border border-border rounded-lg bg-white">
                            <option>Software & SaaS</option>
                            <option>Client Meals</option>
                            <option>Gear & Supplies</option>
                            <option>Business Travel</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase text-ink">Limit ($ USD)</label>
                          <input type="number" defaultValue={400} className="w-full text-xs px-3 py-2 border border-border bg-white rounded-lg" />
                        </div>
                        <button className="w-full bg-accent text-on-accent text-xs font-bold py-2 rounded-lg hover:bg-accent/90 transition-all border-none cursor-pointer">
                          Apply Limit
                        </button>
                      </div>

                      <div className="bg-accent-soft/30 p-4 rounded-xl border border-accent/20 flex flex-col justify-between">
                        <div className="space-y-2">
                          <span className="text-[9px] font-bold text-accent uppercase tracking-wider block">PREMIUM CAPABILITY</span>
                          <h5 className="text-xs font-bold text-ink">Add Custom Expense Categories</h5>
                          <p className="text-[11px] text-muted leading-relaxed">
                            Need specific custom buckets like "Adobe Assets" or "Photo Studio Rentals"? Upgrade to the Deducto Annual Plan to unlock unlimited custom categories mapped to custom IRS schedules.
                          </p>
                        </div>
                        <button 
                          onClick={() => scrollToSection("pricing")}
                          className="bg-accent text-on-accent text-xs font-bold py-2 px-4 rounded-lg hover:bg-accent/90 transition-all border-none cursor-pointer text-center block mt-4"
                        >
                          Unlock Custom Categories
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "export" && (
                  <div className="space-y-6 animate-fadeIn text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-accent-soft text-accent flex items-center justify-center mx-auto text-3xl mb-4">
                      📥
                    </div>
                    <h4 className="font-display text-lg font-bold text-ink">One-Click Tax Filing Export</h4>
                    <p className="text-muted text-sm max-w-md mx-auto leading-relaxed">
                      Download your structured transactions list formatted exactly for CPA review or direct upload into TurboTax, TaxSlayer, and H&R Block.
                    </p>

                    <div className="flex justify-center gap-3 pt-4">
                      <button className="bg-accent text-on-accent text-xs font-bold px-5 py-2.5 rounded-lg hover:bg-accent/90 transition-all border-none cursor-pointer shadow-cta">
                        Export as CSV File
                      </button>
                      <button className="bg-surface border border-border text-ink text-xs font-bold px-5 py-2.5 rounded-lg hover:bg-border/50 transition-all">
                        PDF Audit Sheet
                      </button>
                    </div>

                    <p className="text-[10px] text-muted italic">
                      Form 1040 Schedule C compliance code mapping is done automatically.
                    </p>
                  </div>
                )}

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: FEATURE GRID (Dark Contrast Background per alternating rule) */}
      <section id="features" className="py-20 sm:py-28 bg-bg-alt text-on-accent border-b border-border/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-accent text-xs font-bold uppercase tracking-widest">Built Exclusively For Creative Solopreneurs</span>
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-white h2">
              All of the deduction tracking, none of the clutter
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              We trimmed all traditional double-entry software bloat to prioritize capturing every dollar spent immediately.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-slate-900 border border-white/5 rounded-2xl p-7 space-y-4 hover:border-accent/40 transition-all">
              <div className="w-10 h-10 rounded-lg bg-accent/20 text-accent flex items-center justify-center text-xl">🔒</div>
              <h4 className="font-display font-bold text-lg text-white">Absolute Privacy First</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                No invasive bank connections or third-party credential handshakes required. Your personal financial flow remains 100% private.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-slate-900 border border-white/5 rounded-2xl p-7 space-y-4 hover:border-accent/40 transition-all">
              <div className="w-10 h-10 rounded-lg bg-accent/20 text-accent flex items-center justify-center text-xl">📋</div>
              <h4 className="font-display font-bold text-lg text-white">Schedule C Native Map</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Every text you log is auto-organized directly into the 8 specific Schedule C lines (meals, supplies, travel, etc.) ready for filing.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-slate-900 border border-white/5 rounded-2xl p-7 space-y-4 hover:border-accent/40 transition-all">
              <div className="w-10 h-10 rounded-lg bg-accent/20 text-accent flex items-center justify-center text-xl">⏱️</div>
              <h4 className="font-display font-bold text-lg text-white">10-Second Text Logs</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Log items directly on the fly while leaving a client dinner or exiting the post office. Stop letting small expenses slip away.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-slate-900 border border-white/5 rounded-2xl p-7 space-y-4 hover:border-accent/40 transition-all">
              <div className="w-10 h-10 rounded-lg bg-accent/20 text-accent flex items-center justify-center text-xl">🎯</div>
              <h4 className="font-display font-bold text-lg text-white">Category Budget Thresholds</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Set optional maximum spending targets per category and watch your progress live. Receive immediate warning texts from the bot.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-slate-900 border border-white/5 rounded-2xl p-7 space-y-4 hover:border-accent/40 transition-all">
              <div className="w-10 h-10 rounded-lg bg-accent/20 text-accent flex items-center justify-center text-xl">📊</div>
              <h4 className="font-display font-bold text-lg text-white">One-Click CSV Export</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Download beautifully parsed spreadsheets to share with your CPA or import straight into TaxSlayer or TurboTax.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-slate-900 border border-white/5 rounded-2xl p-7 space-y-4 hover:border-accent/40 transition-all">
              <div className="w-10 h-10 rounded-lg bg-accent/20 text-accent flex items-center justify-center text-xl">🛡️</div>
              <h4 className="font-display font-bold text-lg text-white">ROSCA Compliant Exits</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                No annoying cancellation phone traps or retention walls. Cancel online in exactly 2 clicks, or text "CANCEL" to the bot.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: US VS THEM COMPARISON (Light surface background) */}
      <section id="comparison" className="py-20 sm:py-28 bg-surface border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16 space-y-4">
            <span className="text-accent text-xs font-bold uppercase tracking-wider">Unbeatable Simplicity</span>
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-ink h2">
              Why creative freelancers choose Deducto
            </h2>
          </div>

          <div className="border border-border rounded-2xl overflow-hidden shadow-md">
            <table className="w-full text-left border-collapse bg-white">
              <thead>
                <tr className="bg-slate-50 border-b border-border text-xs font-bold tracking-wider text-muted uppercase">
                  <th className="px-6 py-4">Capability</th>
                  <th className="px-6 py-4 text-accent">Deducto</th>
                  <th className="px-6 py-4">Corporate accounting suites</th>
                  <th className="px-6 py-4">Manual Spreadsheet Rows</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-ink">Primary Logging</td>
                  <td className="px-6 py-4 text-accent font-semibold">WhatsApp Bot / Web Log (10 Secs)</td>
                  <td className="px-6 py-4 text-muted">Complex Desktop App & Portals</td>
                  <td className="px-6 py-4 text-muted">Manual typing on desktop sheets</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-ink">Bank Security</td>
                  <td className="px-6 py-4 text-accent font-semibold">100% Private (No bank syncs)</td>
                  <td className="px-6 py-4 text-muted">Mandatory third-party linking</td>
                  <td className="px-6 py-4 text-muted">No links, but high manual pain</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-ink">Tax Optimization</td>
                  <td className="px-6 py-4 text-accent font-semibold">Schedule C Native Mapping</td>
                  <td className="px-6 py-4 text-muted">Requires heavy accounting setup</td>
                  <td className="px-6 py-4 text-muted">None (CPA must solve later)</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-ink">Pricing Model</td>
                  <td className="px-6 py-4 text-accent font-semibold">$8/mo or $69/yr</td>
                  <td className="px-6 py-4 text-muted">Starts at $20–$40/mo</td>
                  <td className="px-6 py-4 text-muted">Free (but easily lose $1k+ write-offs)</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-ink">Cancellation Policy</td>
                  <td className="px-6 py-4 text-accent font-semibold">Frictionless 2-Click Online Exit</td>
                  <td className="px-6 py-4 text-muted">Call required / Retaining traps</td>
                  <td className="px-6 py-4 text-muted">N/A</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Testimonial Quote strip */}
          <div className="mt-16 grid md:grid-cols-2 gap-8">
            <div className="bg-white border border-border rounded-xl p-6 shadow-sm">
              <p className="text-muted text-sm italic leading-relaxed">
                "I used to spend half a Sunday every month typing restaurant receipts and software bills into Google Sheets. With Deducto, I text the bot instantly. It is literally life-changing."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center font-bold text-xs">
                  KD
                </div>
                <div>
                  <h5 className="text-xs font-bold text-ink">Kaitlyn Davis</h5>
                  <p className="text-[10px] text-muted">Freelance Graphic Designer</p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-border rounded-xl p-6 shadow-sm">
              <p className="text-muted text-sm italic leading-relaxed">
                "As a photographer, my equipment and studio expenses are huge. Deducto allows me to log purchase notes from my phone before I even leave the checkout lane. Unbelievable tool."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center font-bold text-xs">
                  MJ
                </div>
                <div>
                  <h5 className="text-xs font-bold text-ink">Marcus Johnson</h5>
                  <p className="text-[10px] text-muted">Commercial Editorial Photographer</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 7: PRICING & ROSCA COMPLIANT SIGNUP (Dark Contrast Background) */}
      <section id="pricing" className="py-20 sm:py-28 bg-bg-alt text-on-accent border-b border-border/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-accent text-xs font-bold uppercase tracking-wider">ROSCA Compliant Checkout</span>
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-white h2">
              Transparent, frictionless pricing
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              Secure your tracking account instantly. No cancellation traps. Simple, fair, and open subscription terms.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* PLAN CARDS */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
              
              {/* Monthly Plan Card */}
              <div 
                onClick={() => setPlanType("monthly")}
                className={`bg-slate-900 border p-8 rounded-2xl cursor-pointer transition-all ${
                  planType === "monthly" 
                    ? "border-accent ring-2 ring-accent/20" 
                    : "border-white/5 hover:border-accent/40"
                }`}
              >
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-display font-extrabold text-xl text-white">Monthly Plan</h4>
                  {planType === "monthly" && <span className="w-3 h-3 rounded-full bg-accent shadow-cta" />}
                </div>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="font-display text-4xl font-extrabold text-white">$8.00</span>
                  <span className="text-slate-400 text-sm">/ month</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  Perfect for freelancers testing the workflow. Pause or cancel online in exactly two clicks.
                </p>
                <ul className="text-xs space-y-2 text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-accent" /> Full WhatsApp Logging Bot
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-accent" /> Schedule C Tax Report exports
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-accent" /> Custom categories & budgets
                  </li>
                </ul>
              </div>

              {/* Annual Plan Card */}
              <div 
                onClick={() => setPlanType("annual")}
                className={`bg-slate-900 border p-8 rounded-2xl relative cursor-pointer transition-all ${
                  planType === "annual" 
                    ? "border-accent ring-2 ring-accent/20" 
                    : "border-white/5 hover:border-accent/40"
                }`}
              >
                <div className="absolute top-4 right-4 bg-accent text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  SAVE 28%
                </div>
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-display font-extrabold text-xl text-white">Annual Plan</h4>
                  {planType === "annual" && <span className="w-3 h-3 rounded-full bg-accent shadow-cta" />}
                </div>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="font-display text-4xl font-extrabold text-white">$69.00</span>
                  <span className="text-slate-400 text-sm">/ year</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  Best value for professional sole proprietors. Backed by a full 14-day refund guarantee.
                </p>
                <ul className="text-xs space-y-2 text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-accent" /> Includes everything in Monthly
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-accent" /> 14-Day Money-Back Guarantee
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-accent" /> Priority email support response
                  </li>
                </ul>
              </div>
            </div>

            {/* ROSCA CHECKOUT FORM PANEL */}
            <div id="checkout-form" className="lg:col-span-5 bg-slate-900 border border-white/5 p-8 rounded-3xl shadow-xl space-y-6">
              <h3 className="font-display font-extrabold text-xl text-white">
                {authMode === "signup" ? "Start Tracking Free Today" : "Sign In to Your Account"}
              </h3>
              
              <div className="flex bg-slate-950 p-1 rounded-lg text-xs font-semibold">
                <button 
                  onClick={() => {
                    setAuthMode("signup");
                    setAuthError("");
                  }} 
                  className={`flex-1 py-2 text-center rounded-md transition-colors cursor-pointer border-none ${authMode === "signup" ? "bg-slate-800 text-white shadow-sm" : "text-slate-400 hover:text-white bg-transparent"}`}
                >
                  Create Trial
                </button>
                <button 
                  onClick={() => {
                    setAuthMode("login");
                    setAuthError("");
                  }} 
                  className={`flex-1 py-2 text-center rounded-md transition-colors cursor-pointer border-none ${authMode === "login" ? "bg-slate-800 text-white shadow-sm" : "text-slate-400 hover:text-white bg-transparent"}`}
                >
                  Sign In
                </button>
              </div>

              {authError && (
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-lg text-xs font-medium leading-relaxed">
                  ⚠️ {authError}
                </div>
              )}

              {authSuccess ? (
                <div className="p-5 bg-accent/20 border border-accent/40 rounded-2xl text-center space-y-3 animate-fadeIn">
                  <span className="text-3xl block">🎉</span>
                  <h4 className="font-display font-bold text-white text-base">Account Simulated!</h4>
                  <p className="text-slate-300 text-xs leading-normal">
                    Welcome to Deducto. Your {planType === "monthly" ? "monthly subscription ($8.00/mo)" : "annual subscription ($69.00/yr)"} has been simulated successfully. We've logged you into your mock dashboard below!
                  </p>
                  <button 
                    onClick={() => {
                      setAuthSuccess(false);
                      scrollToSection("mock-dashboard-section");
                    }} 
                    className="bg-accent text-on-accent text-xs font-bold px-4 py-2 rounded-lg hover:bg-accent/90 transition-all border-none"
                  >
                    Go To My Dashboard
                  </button>
                </div>
              ) : (
                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  {authMode === "signup" && (
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase text-slate-300">Your Full Name</label>
                      <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Freelancer" 
                        className="w-full px-4 py-2.5 text-xs border border-white/10 bg-slate-950 text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-accent"
                        required={authMode === "signup"}
                      />
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-slate-300">Email Address</label>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@designer.com" 
                      className="w-full px-4 py-2.5 text-xs border border-white/10 bg-slate-950 text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-accent"
                      required
                    />
                  </div>

                  {authMode === "signup" && (
                    <>
                      {/* ROSCA Compliance Mandatory Unchecked Checkbox */}
                      <div className="p-4 bg-slate-950 border border-white/5 rounded-xl space-y-3">
                        <span className="text-[9px] font-bold text-accent uppercase tracking-wider block">Auto-Renewal Disclosure</span>
                        <p className="text-[9px] text-slate-400 leading-normal">
                          <strong>Renewal Terms:</strong> By clicking "Complete Purchase", you authorize Deducto to charge your card today, and automatically renew your subscription at the rate shown above ({planType === "monthly" ? "$8.00 per 30 days" : "$69.00 per 365 days"}) until you cancel. Cancel anytime online in exactly two clicks or by emailing wiz2+clerk_test@example.com.
                        </p>

                        <div className="flex items-start gap-2 pt-1.5">
                          <input 
                            type="checkbox" 
                            id="rosca_billing_consent"
                            checked={roscaConsent}
                            onChange={(e) => setRoscaConsent(e.target.checked)}
                            className="mt-0.5 w-4 h-4 rounded border-white/10 text-accent bg-slate-950 focus:ring-accent focus:ring-offset-slate-950"
                            required
                          />
                          <label htmlFor="rosca_billing_consent" className="text-[10px] text-slate-300 font-medium leading-tight cursor-pointer select-none">
                            I authorize automatic renewals at my selected plan rate (${planType === "monthly" ? "8/month" : "69/year"}) until I cancel. I accept Terms of Service & Cancellation Policy.
                          </label>
                        </div>
                      </div>
                    </>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center px-6 py-3 rounded-xl text-xs font-bold bg-accent text-on-accent hover:bg-accent/90 shadow-cta hover:translate-y-[-1px] transition-all cursor-pointer"
                    disabled={authLoading}
                  >
                    {authLoading 
                      ? "Creating simulated account..." 
                      : authMode === "signup" 
                        ? `Create Free Trial (${planType === "monthly" ? "$8/mo" : "$69/yr"})` 
                        : "Sign In"}
                  </button>
                  
                  {authMode === "signup" && (
                    <p className="text-[9px] text-slate-500 text-center leading-normal">
                      🔒 Secured SSL checkout. Cancel instantly anytime. Supported by Negative-Option FTC Guidelines.
                    </p>
                  )}
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 8: FAQ ACCORDION (Light background) */}
      <section id="faq" className="py-20 sm:py-28 bg-bg border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16 space-y-4">
            <span className="text-accent text-xs font-bold uppercase tracking-wider">Got Questions?</span>
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-ink h2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4 divide-y divide-border">
            <details className="group py-5 cursor-pointer" open>
              <summary className="flex justify-between items-center font-display font-bold text-base sm:text-lg text-ink list-none">
                <span>How does the WhatsApp ledger parser actually work?</span>
                <span className="text-accent group-open:rotate-180 transition-transform text-xs">▼</span>
              </summary>
              <p className="text-muted text-sm mt-3 leading-relaxed font-body">
                When you text your expense note to our dedicated line, our webhook parses the text. It maps prices, dates, and matches keywords to your standard Schedule C categories. Relative terms (like "spent yesterday") are converted to actual calendar dates automatically.
              </p>
            </details>

            <details className="group py-5 cursor-pointer">
              <summary className="flex justify-between items-center font-display font-bold text-base sm:text-lg text-ink list-none">
                <span>Do I have to connect my actual bank accounts?</span>
                <span className="text-accent group-open:rotate-180 transition-transform text-xs">▼</span>
              </summary>
              <p className="text-muted text-sm mt-3 leading-relaxed font-body">
                Absolutely not! Deducto is 100% manual-first on purpose. Linking bank credentials introduces security concerns and leads to bloated, misclassified entries. With Deducto, you track everything securely in under 10 seconds of conversational texting.
              </p>
            </details>

            <details className="group py-5 cursor-pointer">
              <summary className="flex justify-between items-center font-display font-bold text-base sm:text-lg text-ink list-none">
                <span>How easy is it to cancel my Deducto subscription?</span>
                <span className="text-accent group-open:rotate-180 transition-transform text-xs">▼</span>
              </summary>
              <p className="text-muted text-sm mt-3 leading-relaxed font-body">
                Completely frictionless. In full compliance with modern FTC and ROSCA laws, we guarantee a strict click-to-cancel flow. You can stop recurring charges in exactly 2 clicks in your Settings &gt; Billing panel, or by texting "CANCEL" to our receipt bot line. No phone calls, no retention stalls.
              </p>
            </details>

            <details className="group py-5 cursor-pointer">
              <summary className="flex justify-between items-center font-display font-bold text-base sm:text-lg text-ink list-none">
                <span>Is my historical financial data secure?</span>
                <span className="text-accent group-open:rotate-180 transition-transform text-xs">▼</span>
              </summary>
              <p className="text-muted text-sm mt-3 leading-relaxed font-body">
                Yes. Since we do not link to real bank vaults, your financial footprint is minimal. All data is backed up using state-of-the-art secure TLS encryption, so your historical ledgers are safely stored until you request their permanent erasure.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* FOOTER (Dark Background) */}
      <footer className="bg-bg-alt text-on-accent border-t border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            
            <div className="space-y-4 col-span-2 md:col-span-1">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center p-1.5 shadow">
                  <svg className="w-full h-full text-on-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <rect x="3" y="3" width="18" height="18" rx="4" />
                    <path d="M7 14h10M7 10h6" strokeLinecap="round" />
                  </svg>
                </div>
                <span className="font-display font-bold text-lg text-white">Deducto</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Automated tax write-off capture for creative freelancers. Zero bank connections, maximum privacy, and IRS Schedule C native CSV outputs.
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-200">Product</h5>
              <ul className="text-xs text-slate-400 space-y-2">
                <li><button onClick={() => scrollToSection("features")} className="hover:text-white transition-colors cursor-pointer border-none bg-transparent">Features</button></li>
                <li><button onClick={() => scrollToSection("how-it-works")} className="hover:text-white transition-colors cursor-pointer border-none bg-transparent">How It Works</button></li>
                <li><button onClick={() => scrollToSection("mock-dashboard-section")} className="hover:text-white transition-colors cursor-pointer border-none bg-transparent">Interactive Demo</button></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-200">Legal & Trust</h5>
              <ul className="text-xs text-slate-400 space-y-2">
                <li><span className="hover:text-white transition-colors">Terms of Service</span></li>
                <li><span className="hover:text-white transition-colors">Privacy Policy</span></li>
                <li><span className="hover:text-white transition-colors">FTC & ROSCA Disclosures</span></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-200">Contact & Support</h5>
              <p className="text-xs text-slate-400 leading-normal">
                FTC Compliance Representative Desk:<br />
                <a href="mailto:wiz2+clerk_test@example.com" className="text-accent hover:underline font-semibold">
                  wiz2+clerk_test@example.com
                </a>
              </p>
            </div>

          </div>

          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Deducto LLC. All rights reserved. Managed under strict ROSCA and negative-option laws.</p>
            <p>Built for commercial graphic designers, copywriters & photographers.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
