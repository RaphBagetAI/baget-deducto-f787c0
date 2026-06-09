"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { 
  getDashboardData, 
  addExpense, 
  editExpense, 
  deleteExpense, 
  addCategory, 
  updateCategoryBudget, 
  updateUserProfilePhone,
  cancelSubscriptionAction,
  DashboardData
} from "../actions";

// Icons for Dashboard Panel
const LogOutIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
);

const TrashIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const EditIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
);

const PlusIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
  </svg>
);

const KeyIcon = () => (
  <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m-5 4a5 5 0 01-10 0 5 5 0 0110 0zm0 0l3 3m0 0l3-3m-3 3V10" />
  </svg>
);

export default function Dashboard() {
  const { data: session, isPending: sessionPending } = authClient.useSession();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<DashboardData | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  // Modals / Forms States
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<any>(null);

  // Form Fields
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Software & SaaS");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  // Phone State
  const [phoneInput, setPhoneInput] = useState("");
  const [phoneMessage, setPhoneMessage] = useState("");

  // Custom Category State
  const [newCatName, setNewCatName] = useState("");
  const [newCatBudget, setNewCatBudget] = useState("");
  const [catError, setCatError] = useState("");

  // Category Budget Updates
  const [selectedCatId, setSelectedCatId] = useState("");
  const [updateBudgetVal, setUpdateBudgetVal] = useState("");

  // Webhook Simulator States
  const [simText, setSimText] = useState("spent 45 dollars on lunch with a client");
  const [simFromPhone, setSimFromPhone] = useState("");
  const [simResponse, setSimResponse] = useState<any>(null);
  const [simLoading, setSimLoading] = useState(false);

  // ROSCA Click-to-Cancel States
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelConfirmed, setCancelConfirmed] = useState(false);

  useEffect(() => {
    // If not logged in, redirect to home
    if (!sessionPending && !session) {
      window.location.href = "/";
    }
  }, [session, sessionPending]);

  // Load dashboard metrics
  const loadData = async () => {
    setLoading(true);
    const result = await getDashboardData();
    if ("error" in result) {
      setErrorMessage(result.error);
    } else {
      setData(result);
      if (result.userPhone) {
        setPhoneInput(result.userPhone);
        setSimFromPhone(result.userPhone);
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    if (session) {
      loadData();
    }
  }, [session]);

  // Triggered if cancel_session was passed in query (from WhatsApp webhook CANCEL exit)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get("cancel_session") === "true") {
        setShowCancelModal(true);
      }
    }
  }, []);

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    const res = await addExpense({
      amount: parsedAmount,
      category,
      note: note || `Expense for ${category}`,
      date,
    });

    if (res.success) {
      setIsAddOpen(false);
      setAmount("");
      setNote("");
      loadData();
    } else {
      alert(res.error);
    }
  };

  const handleEditExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    const res = await editExpense(editingExpense.id, {
      amount: parsedAmount,
      category,
      note: note || `Expense for ${category}`,
      date,
    });

    if (res.success) {
      setIsEditOpen(false);
      setEditingExpense(null);
      setAmount("");
      setNote("");
      loadData();
    } else {
      alert(res.error);
    }
  };

  const handleDeleteExpense = async (id: string) => {
    if (confirm("Are you sure you want to delete this expense?")) {
      const res = await deleteExpense(id);
      if (res.success) {
        loadData();
      } else {
        alert(res.error);
      }
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setCatError("");
    if (!newCatName.trim()) {
      setCatError("Category name is required");
      return;
    }

    const budgetVal = newCatBudget.trim() ? parseFloat(newCatBudget) : null;
    if (budgetVal !== null && (isNaN(budgetVal) || budgetVal < 0)) {
      setCatError("Please enter a valid budget amount");
      return;
    }

    const res = await addCategory(newCatName, budgetVal);
    if (res.success) {
      setNewCatName("");
      setNewCatBudget("");
      loadData();
    } else {
      setCatError(res.error || "Failed to add category");
    }
  };

  const handleUpdateCategoryBudget = async (categoryId: string, val: string) => {
    const budgetVal = val.trim() ? parseFloat(val) : null;
    if (budgetVal !== null && (isNaN(budgetVal) || budgetVal < 0)) {
      alert("Please enter a valid budget amount");
      return;
    }

    const res = await updateCategoryBudget(categoryId, budgetVal);
    if (res.success) {
      setSelectedCatId("");
      setUpdateBudgetVal("");
      loadData();
    } else {
      alert(res.error || "Failed to update budget");
    }
  };

  const handleUpdatePhone = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneMessage("");
    const res = await updateUserProfilePhone(phoneInput);
    if (res.success) {
      setPhoneMessage("✅ Phone number updated successfully!");
      setSimFromPhone(res.phone || "");
      loadData();
    } else {
      setPhoneMessage(`❌ ${res.error}`);
    }
  };

  const handleTriggerWebhookSimulator = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!simText.trim()) return;
    setSimLoading(true);
    setSimResponse(null);

    try {
      const res = await fetch("/api/webhook/whatsapp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: simText,
          from: simFromPhone || "15550250000",
          senderName: data?.userName || "Simulated User",
        }),
      });

      const json = await res.json();
      setSimResponse(json);

      // If a subscription cancellation command was triggered, sync our modal
      if (json.action === "cancel_subscription") {
        setShowCancelModal(true);
      }

      // Reload dashboard stats to immediately reflect changes
      loadData();
    } catch (err) {
      console.error(err);
      alert("Failed to simulate webhook payload dispatch");
    } finally {
      setSimLoading(false);
    }
  };

  const handleCancelSubscription = async () => {
    const res = await cancelSubscriptionAction();
    if (res.success) {
      setCancelConfirmed(true);
      setTimeout(() => {
        setShowCancelModal(false);
        setCancelConfirmed(false);
        // Clear cancel session url if present
        if (typeof window !== "undefined") {
          window.history.replaceState({}, document.title, window.location.pathname);
        }
      }, 3000);
    } else {
      alert(res.error);
    }
  };

  if (sessionPending || !session) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-screen bg-bg">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
        <p className="mt-4 text-sm text-muted font-semibold">Authenticating session...</p>
      </div>
    );
  }

  if (loading && !data) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-screen bg-bg">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
        <p className="mt-4 text-sm text-muted font-semibold">Loading your financial records...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-screen bg-bg">
        <p className="text-red-500 font-bold">Error loading dashboard data</p>
        <p className="mt-2 text-sm text-muted">{errorMessage || "Please try refreshing the page."}</p>
        <button onClick={loadData} className="mt-4 px-4 py-2 bg-accent text-on-accent rounded-lg text-sm font-semibold">Retry</button>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-surface min-h-screen flex flex-col font-body">
      
      {/* NAVBAR */}
      <nav className="bg-bg border-b border-border px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center p-1.5 shadow">
            <svg className="w-full h-full text-on-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="3" y="3" width="18" height="18" rx="4" />
              <path d="M7 14h10M7 10h6" strokeLinecap="round" />
            </svg>
          </Link>
          <span className="font-display font-extrabold text-lg text-ink">Deducto Members</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-xs font-bold text-ink">{data?.userName}</span>
            <span className="text-[10px] text-muted font-medium">{data?.userEmail}</span>
          </div>

          <button
            onClick={() => async () => { await authClient.signOut(); window.location.href = "/"; }}
            className="p-2 text-muted hover:text-red-500 rounded-lg hover:bg-red-50/50 transition-colors cursor-pointer"
            title="Log Out"
          >
            <LogOutIcon />
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 space-y-8 w-full">
        
        {/* UPPER SUMMARY GRID */}
        <div className="grid md:grid-cols-12 gap-6 items-stretch">
          
          {/* STATS & COMPARISONS */}
          <div className="md:col-span-8 grid sm:grid-cols-3 gap-6">
            
            {/* CARD 1: This Month Spent */}
            <div className="bg-bg border border-border rounded-2xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-accent" />
              <p className="text-xs font-bold text-muted uppercase tracking-wider">This Month Total</p>
              <div className="my-3">
                <span className="font-display text-4xl font-extrabold text-ink">$ {data?.thisMonthTotal.toFixed(2)}</span>
              </div>
              <p className="text-[10px] text-muted font-medium">Auto-mapped to Schedule C</p>
            </div>

            {/* CARD 2: Prev Month Total */}
            <div className="bg-bg border border-border rounded-2xl p-6 flex flex-col justify-between shadow-sm">
              <p className="text-xs font-bold text-muted uppercase tracking-wider">Previous Month</p>
              <div className="my-3">
                <span className="font-display text-4xl font-extrabold text-ink">$ {data?.prevMonthTotal.toFixed(2)}</span>
              </div>
              <p className="text-[10px] text-muted font-medium">Historical baseline</p>
            </div>

            {/* CARD 3: MoM Comparison */}
            <div className="bg-bg border border-border rounded-2xl p-6 flex flex-col justify-between shadow-sm">
              <p className="text-xs font-bold text-muted uppercase tracking-wider">Month-over-Month</p>
              <div className="my-3 flex items-baseline gap-1.5">
                {data?.monthOverMonthPercent !== null ? (
                  <>
                    <span className={`font-display text-4xl font-extrabold ${data.monthOverMonthPercent > 0 ? "text-amber-600" : "text-emerald-600"}`}>
                      {data.monthOverMonthPercent > 0 ? "+" : ""}{data.monthOverMonthPercent}%
                    </span>
                    <span className="text-[10px] text-muted font-semibold">change</span>
                  </>
                ) : (
                  <span className="font-display text-xl font-bold text-muted">First month tracking</span>
                )}
              </div>
              <p className="text-[10px] text-muted font-medium">Spending trajectory</p>
            </div>

          </div>

          {/* AI MONTHLY SUMMARY */}
          <div className="md:col-span-4 bg-accent-soft/50 border border-accent-soft p-6 rounded-2xl shadow-sm flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-4 right-4 text-xl">💡</div>
            <div>
              <h4 className="font-display font-extrabold text-sm text-accent tracking-wide uppercase mb-2">AI Monthly Summary</h4>
              <p className="text-xs text-ink/85 leading-relaxed font-medium" 
                 dangerouslySetInnerHTML={{ __html: data?.monthlySummary || "" }} />
            </div>
            <div className="pt-4 text-[10px] text-accent/80 font-bold uppercase tracking-wider">
              Updated in real-time
            </div>
          </div>

        </div>

        {/* LOG AN EXPENSE ACTION BAR */}
        <div className="bg-bg border border-border rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-display font-bold text-lg text-ink">Expenses Ledger</h3>
            <p className="text-xs text-muted">Manage your business write-offs manually or simulate incoming messages.</p>
          </div>
          <button
            onClick={() => {
              setEditingExpense(null);
              setAmount("");
              setNote("");
              setIsAddOpen(true);
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-accent text-on-accent hover:bg-accent/90 shadow-cta hover:translate-y-[-1px] transition-all cursor-pointer"
          >
            <PlusIcon /> Log Expense Manually
          </button>
        </div>

        {/* DETAILS GRID */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDE: LEDGER LIST & CATEGORY PROGRESS BARS */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* LEDGER TABLE */}
            <div className="bg-bg border border-border rounded-2xl overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-border flex justify-between items-center bg-slate-50">
                <h4 className="font-display font-bold text-sm text-ink">Recent Transactions</h4>
                <span className="text-[10px] font-bold bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full">
                  {data?.recentTransactions.length} Total
                </span>
              </div>

              {data?.recentTransactions && data.recentTransactions.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border text-[10px] font-bold text-muted uppercase tracking-wider bg-slate-50/50">
                        <th className="px-6 py-3">Date</th>
                        <th className="px-6 py-3">Note & Details</th>
                        <th className="px-6 py-3">Category</th>
                        <th className="px-6 py-3 text-right">Amount</th>
                        <th className="px-6 py-3 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-xs text-ink font-medium">
                      {data.recentTransactions.map((exp) => (
                        <tr key={exp.id} className="hover:bg-slate-50/40 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap text-muted font-mono">{exp.date}</td>
                          <td className="px-6 py-4">
                            <span className="block font-semibold text-ink">{exp.note}</span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold bg-accent-soft text-accent border border-accent/10">
                              {exp.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right font-bold text-ink">
                            $ {exp.amount.toFixed(2)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => {
                                  setEditingExpense(exp);
                                  setAmount(String(exp.amount));
                                  setCategory(exp.category);
                                  setNote(exp.note);
                                  setDate(exp.date);
                                  setIsEditOpen(true);
                                }}
                                className="p-1.5 text-muted hover:text-accent rounded hover:bg-slate-100 transition-colors cursor-pointer"
                                title="Edit Record"
                              >
                                <EditIcon />
                              </button>
                              <button
                                onClick={() => handleDeleteExpense(exp.id)}
                                className="p-1.5 text-muted hover:text-red-500 rounded hover:bg-slate-100 transition-colors cursor-pointer"
                                title="Delete Record"
                              >
                                <TrashIcon />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-12 text-center text-muted text-xs leading-relaxed space-y-2">
                  <p>No transactions found for this billing period.</p>
                  <p className="text-[10px]">Use the panel below to simulate a WhatsApp message or click "Log Expense" above!</p>
                </div>
              )}
            </div>

            {/* CATEGORY PROGRESS & BUDGET MANAGEMENT */}
            <div className="bg-bg border border-border rounded-2xl p-6 shadow-sm space-y-6">
              <div className="border-b border-border pb-4 flex justify-between items-center">
                <div className="space-y-0.5">
                  <h4 className="font-display font-bold text-sm text-ink font-semibold">Monthly Budget Pacing</h4>
                  <p className="text-[10px] text-muted">Budget limits and progressive pacing meters per active category.</p>
                </div>
              </div>

              <div className="space-y-5">
                {data?.categoryBreakdown.map((cat) => {
                  const hasBudget = cat.budget !== null;
                  const percentOfBudget = hasBudget ? Math.round((cat.amount / (cat.budget || 1)) * 100) : 0;
                  const isOver = hasBudget && cat.amount > (cat.budget || 0);

                  return (
                    <div key={cat.category} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-ink">{cat.category}</span>
                          <span className="text-[10px] text-muted font-medium">({cat.percentage}%)</span>
                        </div>
                        <div className="flex items-center gap-2 font-semibold">
                          <span className="text-ink font-bold">$ {cat.amount.toFixed(2)}</span>
                          <span className="text-muted text-[10px]">of</span>
                          {selectedCatId === cat.category ? (
                            <div className="flex items-center gap-1.5">
                              <input 
                                type="number" 
                                value={updateBudgetVal}
                                onChange={(e) => setUpdateBudgetVal(e.target.value)}
                                placeholder="Budget" 
                                className="w-16 px-1.5 py-0.5 text-[10px] border border-border rounded focus:outline-none"
                              />
                              <button 
                                onClick={() => {
                                  const catObj = data.categories.find(c => c.name === cat.category);
                                  if (catObj) {
                                    handleUpdateCategoryBudget(catObj.id, updateBudgetVal);
                                  }
                                }}
                                className="text-[9px] bg-accent text-white px-1.5 py-0.5 rounded font-bold"
                              >
                                Save
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                const catObj = data.categories.find(c => c.name === cat.category);
                                setSelectedCatId(cat.category);
                                setUpdateBudgetVal(hasBudget ? String(cat.budget) : "");
                              }}
                              className="text-[10px] text-accent hover:underline"
                            >
                              {hasBudget ? `$ ${cat.budget?.toFixed(0)}` : "Set Budget"}
                            </button>
                          )}
                        </div>
                      </div>

                      {/* PROGRESS BAR */}
                      {hasBudget ? (
                        <div className="space-y-1">
                          <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden relative">
                            <div 
                              className={`h-full rounded-full transition-all duration-500 ${isOver ? "bg-red-500 shadow-sm" : "bg-accent"}`}
                              style={{ width: `${Math.min(percentOfBudget, 100)}%` }}
                            />
                          </div>
                          <div className="flex justify-between text-[9px] font-semibold">
                            <span className={isOver ? "text-red-600 font-bold" : "text-muted"}>
                              {percentOfBudget}% allocated
                            </span>
                            {isOver && (
                              <span className="text-red-500 font-bold">
                                Exceeded by $ {(cat.amount - (cat.budget || 0)).toFixed(2)}
                              </span>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="w-full h-1 bg-slate-100/70 rounded-full" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* RIGHT SIDE: DEVELOPER INTEGRATION & WHATSAPP WEBHOOK SIMULATOR */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* LINK PHONE CONTAINER */}
            <div className="bg-bg border border-border p-6 rounded-2xl shadow-sm space-y-4">
              <div className="space-y-1">
                <h4 className="font-display font-bold text-sm text-ink font-semibold">Link Your WhatsApp Phone</h4>
                <p className="text-[10px] text-muted">Associate your phone number to authorize automated logging via SMS.</p>
              </div>

              {phoneMessage && (
                <div className="p-2.5 bg-slate-50 border border-border text-[11px] font-medium rounded-lg">
                  {phoneMessage}
                </div>
              )}

              <form onSubmit={handleUpdatePhone} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-ink uppercase tracking-wider">Phone Number</label>
                  <input 
                    type="tel"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="e.g. 15550250000" 
                    className="w-full px-4 py-2 text-xs border border-border bg-white text-ink rounded-lg focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                  <span className="text-[9px] text-muted block leading-normal">
                    Enter numbers only including country code. No symbols or spaces (e.g. 15551234567).
                  </span>
                </div>
                <button
                  type="submit"
                  className="w-full bg-slate-900 text-white rounded-lg py-2 text-xs font-bold hover:bg-slate-850 cursor-pointer"
                >
                  Save Number
                </button>
              </form>
            </div>

            {/* WHATSAPP WEBHOOK DISPATCH SIMULATOR */}
            <div className="bg-bg border border-border p-6 rounded-2xl shadow-sm space-y-4">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1 text-[9px] font-bold bg-green-50 text-green-700 border border-green-100 px-2 py-0.5 rounded uppercase">
                  Webhook Playground
                </span>
                <h4 className="font-display font-bold text-sm text-ink font-semibold">WhatsApp Webhook Simulator</h4>
                <p className="text-[10px] text-muted">Simulate Meta webhook payload delivery to your active API handler.</p>
              </div>

              <form onSubmit={handleTriggerWebhookSimulator} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-ink uppercase tracking-wider">Message body</label>
                  <input 
                    type="text"
                    value={simText}
                    onChange={(e) => setSimText(e.target.value)}
                    placeholder="spent 12 dollars on office pens yesterday" 
                    className="w-full px-4 py-2 text-xs border border-border bg-white text-ink rounded-lg focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-ink uppercase tracking-wider">Sender WA ID (Phone)</label>
                  <input 
                    type="text"
                    value={simFromPhone}
                    onChange={(e) => setSimFromPhone(e.target.value)}
                    placeholder="15550250000" 
                    className="w-full px-4 py-2 text-xs border border-border bg-white text-ink rounded-lg focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                  <span className="text-[9px] text-muted block">Must match your linked phone to log in your account.</span>
                </div>

                <button
                  type="submit"
                  disabled={simLoading}
                  className="w-full inline-flex items-center justify-center gap-1.5 bg-accent text-white rounded-full py-2.5 text-xs font-bold hover:bg-accent/90 shadow-cta cursor-pointer disabled:opacity-50"
                >
                  {simLoading ? "Dispatching webhook..." : "Trigger Webhook API"}
                </button>
              </form>

              {simResponse && (
                <div className="space-y-2 animate-fadeIn pt-2 border-t border-border">
                  <h5 className="text-[10px] font-bold text-ink flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                    API Response Payload (POST /api/webhook/whatsapp):
                  </h5>
                  <pre className="p-3 bg-slate-900 text-slate-100 rounded-lg text-[9px] font-mono overflow-x-auto max-h-[180px]">
                    {JSON.stringify(simResponse, null, 2)}
                  </pre>
                  <p className="text-[10px] text-emerald-700 font-medium italic">
                    "{simResponse.replyMessage}"
                  </p>
                </div>
              )}
            </div>

            {/* ADD CUSTOM CATEGORY CONTAINER */}
            <div className="bg-bg border border-border p-6 rounded-2xl shadow-sm space-y-4">
              <div className="space-y-1">
                <h4 className="font-display font-bold text-sm text-ink font-semibold">Add Custom Category</h4>
                <p className="text-[10px] text-muted">Create custom categories mapped directly to your Schedule C returns.</p>
              </div>

              {catError && (
                <div className="p-2 bg-red-50 text-red-600 border border-red-100 text-[10px] font-medium rounded">
                  {catError}
                </div>
              )}

              <form onSubmit={handleAddCategory} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-ink uppercase tracking-wider">Category Name</label>
                  <input 
                    type="text" 
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    placeholder="e.g. Subcontracted Editing" 
                    className="w-full px-4 py-2 text-xs border border-border bg-white text-ink rounded-lg focus:outline-none focus:ring-1 focus:ring-accent"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-ink uppercase tracking-wider">Monthly Budget (Optional)</label>
                  <input 
                    type="number" 
                    value={newCatBudget}
                    onChange={(e) => setNewCatBudget(e.target.value)}
                    placeholder="e.g. 500" 
                    className="w-full px-4 py-2 text-xs border border-border bg-white text-ink rounded-lg focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-slate-900 text-white rounded-lg py-2 text-xs font-bold hover:bg-slate-850 cursor-pointer"
                >
                  Create Category
                </button>
              </form>
            </div>

            {/* DEVELOPER INSTRUCTIONS DETAILS PANEL */}
            <div className="bg-bg border border-border p-6 rounded-2xl shadow-sm space-y-4">
              <h4 className="font-display font-bold text-sm text-ink font-semibold flex items-center gap-1.5">
                <KeyIcon /> Developer Webhook Keys
              </h4>
              <p className="text-[10px] text-muted leading-relaxed">
                Connect the official Meta WhatsApp business Cloud API using these verified endpoints.
              </p>
              
              <div className="space-y-2 text-[10px]">
                <div className="space-y-0.5">
                  <span className="font-bold text-muted uppercase text-[9px]">Webhook Target URL:</span>
                  <pre className="p-2 bg-slate-50 border border-border rounded font-mono break-all select-all">
                    {(typeof window !== "undefined" ? window.location.origin : "https://deducto.app") + "/api/webhook/whatsapp"}
                  </pre>
                </div>
                <div className="space-y-0.5">
                  <span className="font-bold text-muted uppercase text-[9px]">Verify Token (hub.verify_token):</span>
                  <pre className="p-2 bg-slate-50 border border-border rounded font-mono break-all select-all">
                    deducto_secret_webhook_token_2026
                  </pre>
                </div>
              </div>
            </div>

            {/* FTC / ROSCA COMPLIANT SETTINGS CANCEL PANEL */}
            <div className="bg-red-50/50 border border-red-100 p-6 rounded-2xl shadow-sm space-y-3">
              <h4 className="font-display font-bold text-sm text-red-900 font-semibold">Account & Subscription</h4>
              <p className="text-[10px] text-red-700 leading-relaxed font-medium">
                We believe in simple, honest billing with zero roadblocks. You can cancel your Deducto membership at any time with a single click. No retention traps.
              </p>
              <button
                onClick={() => setShowCancelModal(true)}
                className="inline-flex items-center text-xs font-bold text-red-600 hover:text-red-700 hover:underline cursor-pointer"
              >
                Cancel Subscription
              </button>
            </div>

          </div>

        </div>

      </main>

      {/* FOOTER */}
      <footer className="bg-bg border-t border-border py-8 text-center text-xs text-muted">
        <p>© {new Date().getFullYear()} Deducto LLC. All rights reserved. ROSCA Negative-Option Certified Account Manager.</p>
      </footer>

      {/* MODAL: ADD EXPENSE */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white border border-border rounded-2xl max-w-md w-full p-6 space-y-4 shadow-lg animate-scaleIn">
            <h3 className="font-display font-bold text-lg text-ink">Log Manual Expense</h3>
            
            <form onSubmit={handleAddExpense} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-ink">Amount ($)</label>
                <input 
                  type="number" 
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00" 
                  className="w-full px-4 py-2 text-sm border border-border bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-accent"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-ink">Category</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2 text-sm border border-border bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  {data?.categories.map(c => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-ink">Note / Item description</label>
                <input 
                  type="text" 
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Adobe Creative Cloud Monthly Subscription" 
                  className="w-full px-4 py-2 text-sm border border-border bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-ink">Date</label>
                <input 
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-2 text-sm border border-border bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-accent"
                  required
                />
              </div>

              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 border border-border rounded-lg text-xs font-bold text-ink hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-accent text-white rounded-lg text-xs font-bold hover:bg-accent/95 shadow-cta cursor-pointer"
                >
                  Log Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT EXPENSE */}
      {isEditOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white border border-border rounded-2xl max-w-md w-full p-6 space-y-4 shadow-lg animate-scaleIn">
            <h3 className="font-display font-bold text-lg text-ink">Edit Expense Record</h3>
            
            <form onSubmit={handleEditExpense} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-ink">Amount ($)</label>
                <input 
                  type="number" 
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00" 
                  className="w-full px-4 py-2 text-sm border border-border bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-accent"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-ink">Category</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2 text-sm border border-border bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  {data?.categories.map(c => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-ink">Note / Item description</label>
                <input 
                  type="text" 
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Figma License update" 
                  className="w-full px-4 py-2 text-sm border border-border bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-ink">Date</label>
                <input 
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-2 text-sm border border-border bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-accent"
                  required
                />
              </div>

              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditOpen(false)}
                  className="px-4 py-2 border border-border rounded-lg text-xs font-bold text-ink hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-accent text-white rounded-lg text-xs font-bold hover:bg-accent/95 shadow-cta cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: FTC/ROSCA CLICK-TO-CANCEL SUB CONFIRMATION */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white border border-red-100 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-lg animate-scaleIn">
            <div className="flex items-center gap-3 text-red-600">
              <span className="text-2xl">⚠️</span>
              <h3 className="font-display font-extrabold text-lg text-red-950">Confirm Subscription Cancellation</h3>
            </div>

            {cancelConfirmed ? (
              <div className="p-4 bg-emerald-50 text-emerald-800 rounded-lg text-xs font-semibold leading-relaxed animate-fadeIn">
                🎉 Subscription successfully cancelled. Your card statement will no longer show Deducto recurring fees. Your full historical logs and exports remain active until your paid term settles.
              </div>
            ) : (
              <>
                <p className="text-xs text-muted leading-relaxed">
                  We are sorry to see you go! As a strict FTC Negative-Option rule compliant provider, we facilitate zero-hurdle, immediate cancellations. 
                </p>
                <div className="p-3.5 bg-slate-50 border border-border rounded-lg text-[11px] space-y-1 text-ink">
                  <p><strong>Account Name:</strong> {data?.userName}</p>
                  <p><strong>Plan Fee:</strong> $8.00 / month (or $69.00 / year)</p>
                  <p><strong>Cycle End Date:</strong> End of active paid period</p>
                </div>
                <p className="text-[11px] text-red-600 font-semibold">
                  Click the confirmation button below to stop all future recurring payments immediately.
                </p>

                <div className="flex gap-3 justify-end pt-2 border-t border-border">
                  <button
                    type="button"
                    onClick={() => {
                      setShowCancelModal(false);
                      // Clear url params if present
                      if (typeof window !== "undefined") {
                        window.history.replaceState({}, document.title, window.location.pathname);
                      }
                    }}
                    className="px-4 py-2 border border-border rounded-lg text-xs font-bold text-ink hover:bg-slate-50 cursor-pointer"
                  >
                    Keep My Plan
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelSubscription}
                    className="px-5 py-2 bg-red-600 text-white rounded-lg text-xs font-bold hover:bg-red-700 shadow-cta cursor-pointer"
                  >
                    Confirm Cancellation
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
