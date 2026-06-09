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
  importPresetDataAction,
  DashboardData
} from "../actions";

// --- CUSTOM SVG ICONS FOR OPTIMAL BUILD AND RENDER SPEED ---
const LogOutIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
);

const TrashIcon = () => (
  <svg className="w-4.5 h-4.5 text-slate-400 hover:text-red-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const EditIcon = () => (
  <svg className="w-4.5 h-4.5 text-slate-400 hover:text-cyan-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
);

const PlusIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
  </svg>
);

const DesignerIcon = () => (
  <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
  </svg>
);

const WriterIcon = () => (
  <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
);

const PhotographerIcon = () => (
  <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
    <circle cx="12" cy="13" r="4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
  </svg>
);

const PhoneIcon = () => (
  <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
  </svg>
);

// --- PRESET TAX PROFILE METRICS ---
interface PresetData {
  title: string;
  focusLines: string;
  description: string;
  defaultBudget: number;
  irsLines: { [key: string]: { code: string; label: string } };
  categories: { id: string; name: string; budget: number }[];
  expenses: { id: string; amount: number; category: string; note: string; date: string }[];
  summary: string;
}

const PROFILE_PRESETS: { [key: string]: PresetData } = {
  designer: {
    title: "Independent Designer",
    focusLines: "Lines 27a, 8, 22, 24b",
    description: "Tailored for brand stylists & UI/UX creators. Tracking Figma licenses, asset supplies, and client coffees.",
    defaultBudget: 525.00,
    irsLines: {
      "Software & SaaS": { code: "Line 27a", label: "Other Expenses (SaaS)" },
      "Marketing & Web": { code: "Line 8", label: "Advertising & Promo" },
      "Gear & Supplies": { code: "Line 22", label: "Supplies & Assets" },
      "Client Meals": { code: "Line 24b", label: "Deductible Meals (50%)" }
    },
    categories: [
      { id: "cat-1", name: "Software & SaaS", budget: 150 },
      { id: "cat-2", name: "Marketing & Web", budget: 100 },
      { id: "cat-3", name: "Gear & Supplies", budget: 250 },
      { id: "cat-4", name: "Client Meals", budget: 50 }
    ],
    expenses: [
      { id: "e-1", amount: 15.00, category: "Software & SaaS", note: "Figma Professional Plan", date: "2026-06-08" },
      { id: "e-2", amount: 29.00, category: "Marketing & Web", note: "Webflow Portfolio Hosting", date: "2026-06-07" },
      { id: "e-3", amount: 120.00, category: "Gear & Supplies", note: "Bricolage Display Type Licenses", date: "2026-06-06" },
      { id: "e-4", amount: 50.00, category: "Gear & Supplies", note: "Custom Web Graphics Pack", date: "2026-06-05" },
      { id: "e-5", amount: 12.00, category: "Client Meals", note: "Client coffee at Blue Bottle", date: "2026-06-04" },
      { id: "e-6", amount: 54.99, category: "Software & SaaS", note: "Adobe Creative Cloud", date: "2026-06-02" },
      { id: "e-7", amount: 6.00, category: "Software & SaaS", note: "Google Workspace Admin", date: "2026-06-01" }
    ],
    summary: "You have logged **$286.99** of your **$525.00** monthly allowance. Your primary Schedule C write-off driver is **Gear & Supplies** ($170.00) representing 59% of current expenditures. <span class='text-emerald-400 font-bold'>✅ All active categories are tracking safely in the green.</span> You are successfully pacing under your limits!"
  },
  copywriter: {
    title: "Freelance Copywriter",
    focusLines: "Lines 27a, 18, 22, 24b",
    description: "Designed for content strategists & copy specialists. Tracking grammar memberships, desk accessories, and dinners.",
    defaultBudget: 350.00,
    irsLines: {
      "Software & SaaS": { code: "Line 27a", label: "Other Expenses (SaaS)" },
      "Office & Shipping": { code: "Line 18", label: "Office Expenses" },
      "Gear & Supplies": { code: "Line 22", label: "Supplies & Materials" },
      "Client Meals": { code: "Line 24b", label: "Deductible Meals (50%)" },
      "Marketing & Web": { code: "Line 8", label: "Advertising & Promo" }
    },
    categories: [
      { id: "cat-1", name: "Software & SaaS", budget: 100 },
      { id: "cat-2", name: "Office & Shipping", budget: 50 },
      { id: "cat-3", name: "Gear & Supplies", budget: 100 },
      { id: "cat-4", name: "Client Meals", budget: 100 },
      { id: "cat-5", name: "Marketing & Web", budget: 50 }
    ],
    expenses: [
      { id: "e-1", amount: 30.00, category: "Software & SaaS", note: "Grammarly Premium Subscription", date: "2026-06-08" },
      { id: "e-2", amount: 15.00, category: "Office & Shipping", note: "Premium physical notebooks & pens", date: "2026-06-07" },
      { id: "e-3", amount: 45.00, category: "Gear & Supplies", note: "SaaS Industry Copywriting Briefing", date: "2026-06-06" },
      { id: "e-4", amount: 85.00, category: "Client Meals", note: "Client dinner (Contract review)", date: "2026-06-05" },
      { id: "e-5", amount: 8.00, category: "Software & SaaS", note: "Notion Personal Premium Plan", date: "2026-06-04" },
      { id: "e-6", amount: 10.00, category: "Marketing & Web", note: "Substack Writer Pro Membership", date: "2026-06-03" },
      { id: "e-7", amount: 25.00, category: "Gear & Supplies", note: "Copywriting style reference guides", date: "2026-06-02" }
    ],
    summary: "You have logged **$218.00** of your **$350.00** monthly budget. Your primary spending driver is **Client Meals** ($85.00) taking up 39% of total spent. <span class='text-amber-400 font-bold'>⚠️ Keep an eye on Client Meals</span>—you have already exhausted 85% of its $100 allocation! Your other lines are well within green thresholds."
  },
  photographer: {
    title: "Commercial Photographer",
    focusLines: "Lines 20b, 22, 24a, 11",
    description: "Configured for editorial & event media pros. Tracking equipment hire, studio rentals, and editing labor.",
    defaultBudget: 1800.00,
    irsLines: {
      "Rent & Studio": { code: "Line 20b", label: "Studio Rental & Cowork" },
      "Gear & Supplies": { code: "Line 22", label: "Supplies & Gear Hire" },
      "Subcontractors": { code: "Line 11", label: "Contract Labor" },
      "Business Travel": { code: "Line 24a", label: "Travel Expenses" },
      "Software & SaaS": { code: "Line 27a", label: "Other Expenses (SaaS)" }
    },
    categories: [
      { id: "cat-1", name: "Rent & Studio", budget: 500 },
      { id: "cat-2", name: "Gear & Supplies", budget: 400 },
      { id: "cat-3", name: "Subcontractors", budget: 700 },
      { id: "cat-4", name: "Business Travel", budget: 200 },
      { id: "cat-5", name: "Software & SaaS", budget: 50 }
    ],
    expenses: [
      { id: "e-1", amount: 450.00, category: "Rent & Studio", note: "Downtown Creative Studio Rent", date: "2026-06-08" },
      { id: "e-2", amount: 350.00, category: "Gear & Supplies", note: "85mm f/1.2 Lens Gear Rental Fee", date: "2026-06-07" },
      { id: "e-3", amount: 600.00, category: "Subcontractors", note: "Lighting Assistant & Second-shooter", date: "2026-06-06" },
      { id: "e-4", amount: 150.00, category: "Business Travel", note: "Client location shoot mileage & toll", date: "2026-06-05" },
      { id: "e-5", amount: 35.00, category: "Gear & Supplies", note: "Pro SD Cards & sensor cleaner", date: "2026-06-03" },
      { id: "e-6", amount: 200.00, category: "Subcontractors", note: "Professional raw photo editor fee", date: "2026-06-02" },
      { id: "e-7", amount: 24.00, category: "Software & SaaS", note: "Capture One Professional SaaS", date: "2026-06-01" }
    ],
    summary: "<span class='text-red-400 font-bold'>⚠️ Budget Overrun Alert:</span> You have logged **$1,809.00**, exceeding your total monthly target of **$1,800.00**! Your primary spend driver is **Subcontractors** ($800.00), where you exceed your budget by **$100.00**. Try reducing auxiliary supplies spending or local travel for the remainder of this cycle."
  }
};

export default function Dashboard() {
  const { data: session, isPending: sessionPending } = authClient.useSession();
  
  // --- CORE UI VIEW STATES ---
  const [activeTab, setActiveTab] = useState<"onboarding" | "settings">("onboarding");
  const [isLiveLedger, setIsLiveLedger] = useState(false);
  const [activeProfile, setActiveProfile] = useState<"designer" | "copywriter" | "photographer">("designer");
  const [loading, setLoading] = useState(true);
  const [dbData, setDbData] = useState<DashboardData | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  // --- INTERACTIVE PRESET MOCK STATE (FOR DEMO/ONBOARDING VIEW) ---
  const [demoExpenses, setDemoExpenses] = useState<any[]>(PROFILE_PRESETS.designer.expenses);
  const [demoCategories, setDemoCategories] = useState<any[]>(PROFILE_PRESETS.designer.categories);
  const [demoBudget, setDemoBudget] = useState<number>(PROFILE_PRESETS.designer.defaultBudget);

  // --- FORMS & DIALOG STATES ---
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<any>(null);

  // Manual expense state
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Software & SaaS");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  // Profile / Settings states
  const [phoneInput, setPhoneInput] = useState("");
  const [phoneMessage, setPhoneMessage] = useState("");
  
  // New Category states
  const [newCatName, setNewCatName] = useState("");
  const [newCatBudget, setNewCatBudget] = useState("");
  const [catError, setCatError] = useState("");

  // Category Budget state
  const [selectedCatName, setSelectedCatName] = useState("");
  const [updateBudgetVal, setUpdateBudgetVal] = useState("");

  // Webhook playground states
  const [simText, setSimText] = useState("spent 15 dollars on Figma software");
  const [simFromPhone, setSimFromPhone] = useState("");
  const [simResponse, setSimResponse] = useState<any>(null);
  const [simLoading, setSimLoading] = useState(false);

  // Cancellation (ROSCA)
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelConfirmed, setCancelConfirmed] = useState(false);

  // Sign up modal (for demo users to easily register)
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<"signup" | "login">("signup");
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [roscaConsent, setRoscaConsent] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Synchronize preset data when switching demo profile
  useEffect(() => {
    if (!isLiveLedger) {
      const preset = PROFILE_PRESETS[activeProfile];
      setDemoExpenses(preset.expenses);
      setDemoCategories(preset.categories);
      setDemoBudget(preset.defaultBudget);
      // Update quick select webhook simulation text based on profile
      if (activeProfile === "designer") {
        setSimText("spent 15 dollars on Figma software");
      } else if (activeProfile === "copywriter") {
        setSimText("spent 30 dollars on Grammarly Premium");
      } else {
        setSimText("studio space rental was 450 dollars");
      }
    }
  }, [activeProfile, isLiveLedger]);

  // Load live DB metrics if authenticated
  const loadLiveData = async () => {
    setLoading(true);
    const result = await getDashboardData();
    if ("error" in result) {
      setErrorMessage(result.error);
      setIsLiveLedger(false); // Fallback to demo
    } else {
      setDbData(result);
      if (result.userPhone) {
        setPhoneInput(result.userPhone);
        setSimFromPhone(result.userPhone);
      }
      setIsLiveLedger(true); // Flip to live ledger since we have real data!
    }
    setLoading(false);
  };

  useEffect(() => {
    if (session) {
      loadLiveData();
    } else {
      setLoading(false);
    }
  }, [session]);

  // Read URL query params (for ROSCA cancellation)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get("cancel_session") === "true") {
        setShowCancelModal(true);
      }
    }
  }, []);

  // --- ACTIONS IMPLEMENTATION ---

  const handleToggleMode = (mode: boolean) => {
    if (mode && !session) {
      setShowAuthModal(true);
      setAuthError("Sign up or log in to access your live encrypted database ledger.");
    } else {
      setIsLiveLedger(mode);
    }
  };

  const handleAddExpenseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert("Please enter a valid numeric amount.");
      return;
    }

    if (isLiveLedger) {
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
        loadLiveData();
      } else {
        alert(res.error);
      }
    } else {
      // Demo Mode
      const newExp = {
        id: `demo-e-${Date.now()}`,
        amount: parsedAmount,
        category,
        note: note || `Manual expense for ${category}`,
        date,
      };
      setDemoExpenses([newExp, ...demoExpenses]);
      setIsAddOpen(false);
      setAmount("");
      setNote("");
    }
  };

  const handleEditExpenseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert("Please enter a valid numeric amount.");
      return;
    }

    if (isLiveLedger) {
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
        loadLiveData();
      } else {
        alert(res.error);
      }
    } else {
      // Demo Mode
      setDemoExpenses(
        demoExpenses.map((exp) =>
          exp.id === editingExpense.id
            ? { ...exp, amount: parsedAmount, category, note, date }
            : exp
        )
      );
      setIsEditOpen(false);
      setEditingExpense(null);
      setAmount("");
      setNote("");
    }
  };

  const handleDeleteExpenseClick = async (id: string) => {
    if (confirm("Are you sure you want to delete this expense record?")) {
      if (isLiveLedger) {
        const res = await deleteExpense(id);
        if (res.success) {
          loadLiveData();
        } else {
          alert(res.error);
        }
      } else {
        // Demo Mode
        setDemoExpenses(demoExpenses.filter((exp) => exp.id !== id));
      }
    }
  };

  const handleAddCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCatError("");
    if (!newCatName.trim()) {
      setCatError("Category name is required");
      return;
    }

    const budgetVal = newCatBudget.trim() ? parseFloat(newCatBudget) : null;
    if (budgetVal !== null && (isNaN(budgetVal) || budgetVal < 0)) {
      setCatError("Please enter a valid budget limit.");
      return;
    }

    if (isLiveLedger) {
      const res = await addCategory(newCatName, budgetVal);
      if (res.success) {
        setNewCatName("");
        setNewCatBudget("");
        loadLiveData();
      } else {
        setCatError(res.error || "Failed to create category");
      }
    } else {
      // Demo Mode
      const exists = demoCategories.some(c => c.name.toLowerCase() === newCatName.trim().toLowerCase());
      if (exists) {
        setCatError("This category already exists in the preset ledger.");
        return;
      }
      const newCat = {
        id: `demo-cat-${Date.now()}`,
        name: newCatName.trim(),
        budget: budgetVal
      };
      setDemoCategories([...demoCategories, newCat]);
      setNewCatName("");
      setNewCatBudget("");
    }
  };

  const handleUpdateBudgetSubmit = async (catName: string, val: string) => {
    const budgetVal = val.trim() ? parseFloat(val) : null;
    if (budgetVal !== null && (isNaN(budgetVal) || budgetVal < 0)) {
      alert("Please enter a valid budget limit.");
      return;
    }

    if (isLiveLedger) {
      const catObj = dbData?.categories.find(c => c.name === catName);
      if (catObj) {
        const res = await updateCategoryBudget(catObj.id, budgetVal);
        if (res.success) {
          setSelectedCatName("");
          setUpdateBudgetVal("");
          loadLiveData();
        } else {
          alert(res.error || "Failed to update budget");
        }
      }
    } else {
      // Demo Mode
      setDemoCategories(
        demoCategories.map((c) =>
          c.name === catName ? { ...c, budget: budgetVal } : c
        )
      );
      setSelectedCatName("");
      setUpdateBudgetVal("");
    }
  };

  const handleUpdatePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneMessage("");
    if (isLiveLedger) {
      const res = await updateUserProfilePhone(phoneInput);
      if (res.success) {
        setPhoneMessage("✅ Phone number connected. WhatsApp messages parsed from this sender will now sync live!");
        setSimFromPhone(res.phone || "");
        loadLiveData();
      } else {
        setPhoneMessage(`❌ ${res.error}`);
      }
    } else {
      // Demo Mode
      const cleanedPhone = phoneInput.replace(/\D/g, "");
      setPhoneMessage("🧪 Demo Mode: Linked phone successfully in simulator memory!");
      setSimFromPhone(cleanedPhone);
    }
  };

  const handleTriggerWebhookSimulatorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!simText.trim()) return;
    setSimLoading(true);
    setSimResponse(null);

    if (isLiveLedger) {
      try {
        const res = await fetch("/api/webhook/whatsapp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: simText,
            from: simFromPhone || "15550250000",
            senderName: dbData?.userName || "Live User",
          }),
        });

        const json = await res.json();
        setSimResponse(json);

        if (json.action === "cancel_subscription") {
          setShowCancelModal(true);
        }

        loadLiveData();
      } catch (err) {
        console.error(err);
        alert("Failed to dispatch simulator webhook payload");
      } finally {
        setSimLoading(false);
      }
    } else {
      // Demo Mode Local NLP simulation to feel real-time and ultra-fast
      setTimeout(() => {
        const lowercaseText = simText.toLowerCase();
        let amountParsed = 0;
        let noteParsed = simText;
        let categoryMatched = demoCategories[0]?.name || "Software & SaaS";

        // Regex parser for simple statements: e.g. "adobe 54 software" or "lunch 45 client"
        const numMatch = lowercaseText.match(/(\d+(?:\.\d{2})?)/);
        if (numMatch) {
          amountParsed = parseFloat(numMatch[1]);
        }

        if (lowercaseText.includes("figma") || lowercaseText.includes("software") || lowercaseText.includes("saas") || lowercaseText.includes("adobe") || lowercaseText.includes("hosting")) {
          categoryMatched = "Software & SaaS";
          noteParsed = "Figma / Digital Creative Tool";
        } else if (lowercaseText.includes("coffee") || lowercaseText.includes("lunch") || lowercaseText.includes("meals") || lowercaseText.includes("dinner") || lowercaseText.includes("food")) {
          categoryMatched = "Client Meals";
          noteParsed = "Client Meal / Creative Cafe Session";
        } else if (lowercaseText.includes("marketing") || lowercaseText.includes("ads") || lowercaseText.includes("webflow") || lowercaseText.includes("web")) {
          categoryMatched = "Marketing & Web";
          noteParsed = "Web Marketing / Asset Licensing";
        } else if (lowercaseText.includes("studio") || lowercaseText.includes("rent") || lowercaseText.includes("co-working")) {
          categoryMatched = "Rent & Studio";
          noteParsed = "Studio rental spacing";
        } else if (lowercaseText.includes("assistant") || lowercaseText.includes("shooter") || lowercaseText.includes("subcontractor")) {
          categoryMatched = "Subcontractors";
          noteParsed = "Subcontractor service payout";
        } else {
          categoryMatched = demoCategories[0]?.name || "Software & SaaS";
          noteParsed = simText;
        }

        if (amountParsed > 0) {
          const newExp = {
            id: `sim-e-${Date.now()}`,
            amount: amountParsed,
            category: categoryMatched,
            note: noteParsed,
            date: new Date().toISOString().split("T")[0],
          };
          setDemoExpenses([newExp, ...demoExpenses]);
          setSimResponse({
            success: true,
            action: "log_expense",
            replyMessage: `✅ Logged $${amountParsed.toFixed(2)} under ${categoryMatched}: "${noteParsed}".`,
            parsedResult: {
              amount: amountParsed,
              category: categoryMatched,
              note: noteParsed,
            }
          });
        } else {
          setSimResponse({
            success: false,
            replyMessage: "⚠️ Could not extract numerical amount from simulated text body. Try typing 'spent 45 dollars on lunch with a client'.",
          });
        }
        setSimLoading(false);
      }, 800);
    }
  };

  const handleCancelSubscriptionSubmit = async () => {
    const res = await cancelSubscriptionAction();
    if (res.success) {
      setCancelConfirmed(true);
      setTimeout(() => {
        setShowCancelModal(false);
        setCancelConfirmed(false);
        if (typeof window !== "undefined") {
          window.history.replaceState({}, document.title, window.location.pathname);
        }
      }, 3000);
    } else {
      alert(res.error);
    }
  };

  const handleImportPresetClick = async () => {
    if (!session) {
      setShowAuthModal(true);
      return;
    }
    if (confirm(`Importing presets will overwrite your current live ledger categories & transactions with the ${PROFILE_PRESETS[activeProfile].title} template. Do you want to continue?`)) {
      setLoading(true);
      const res = await importPresetDataAction(activeProfile);
      if (res.success) {
        await loadLiveData();
        setIsLiveLedger(true);
        setActiveTab("onboarding");
      } else {
        alert(res.error || "Failed to import presets");
        setLoading(false);
      }
    }
  };

  // --- MOCK AUTHENTICATION HANDLERS ---
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);

    if (authMode === "signup" && !roscaConsent) {
      setAuthError("You must authorize recurring auto-renewals to start tracking.");
      setAuthLoading(false);
      return;
    }

    try {
      if (authMode === "signup") {
        const res = await authClient.signUp.email({
          email: authEmail,
          password: authPassword,
          name: authName || authEmail.split("@")[0],
          callbackURL: "/dashboard"
        });
        if (res.error) {
          setAuthError(res.error.message || "Failed to sign up.");
        } else {
          window.location.reload();
        }
      } else {
        const res = await authClient.signIn.email({
          email: authEmail,
          password: authPassword,
          callbackURL: "/dashboard"
        });
        if (res.error) {
          setAuthError(res.error.message || "Invalid credentials.");
        } else {
          window.location.reload();
        }
      }
    } catch (err: any) {
      setAuthError(err.message || "Authentication error");
    } finally {
      setAuthLoading(false);
    }
  };

  // --- RENDER CALCULATED VALUES ---
  const currentPreset = PROFILE_PRESETS[activeProfile];

  const expensesToRender = isLiveLedger && dbData 
    ? dbData.recentTransactions 
    : demoExpenses;

  const categoriesToRender = isLiveLedger && dbData
    ? dbData.categoryBreakdown
    : demoCategories.map(cat => {
        const amt = demoExpenses
          .filter(e => e.category === cat.name)
          .reduce((sum, e) => sum + e.amount, 0);
        const totalThisMonth = demoExpenses.reduce((sum, e) => sum + e.amount, 0);
        return {
          category: cat.name,
          amount: amt,
          percentage: totalThisMonth > 0 ? Math.round((amt / totalThisMonth) * 100) : 0,
          budget: cat.budget
        };
      }).sort((a, b) => b.amount - a.amount);

  const thisMonthTotal = isLiveLedger && dbData
    ? dbData.thisMonthTotal
    : demoExpenses.reduce((sum, e) => sum + e.amount, 0);

  const prevMonthTotal = isLiveLedger && dbData
    ? dbData.prevMonthTotal
    : (activeProfile === "designer" ? 342.50 : activeProfile === "copywriter" ? 180.00 : 1620.00);

  const monthOverMonthPercent = isLiveLedger && dbData
    ? dbData.monthOverMonthPercent
    : (prevMonthTotal > 0 ? Math.round(((thisMonthTotal - prevMonthTotal) / prevMonthTotal) * 100) : null);

  const monthlySummaryHTML = isLiveLedger && dbData
    ? dbData.monthlySummary
    : (() => {
        const highestSpent = categoriesToRender[0];
        const overBudget = categoriesToRender.filter(c => c.budget && c.amount > c.budget);
        
        let summary = `You've logged **$${thisMonthTotal.toFixed(2)}** in total expenses in your simulated dashboard. `;
        
        const diff = Math.abs(thisMonthTotal - prevMonthTotal);
        if (thisMonthTotal > prevMonthTotal) {
          summary += `This is **$${diff.toFixed(2)} more** than your estimated baseline last month (${Math.round((diff / prevMonthTotal) * 100)}% increase). `;
        } else {
          summary += `Excellent! You've spent **$${diff.toFixed(2)} less** than last month (${Math.round((diff / prevMonthTotal) * 100)}% decrease). `;
        }
        
        if (highestSpent && highestSpent.amount > 0) {
          summary += `Your primary spending driver is **${highestSpent.category}**, totaling **$${highestSpent.amount.toFixed(2)}** (${highestSpent.percentage}% of your total budget). `;
        }
        
        if (overBudget.length > 0) {
          const list = overBudget.map(c => `**${c.category}** (by $${(c.amount - (c.budget || 0)).toFixed(2)})`).join(", ");
          summary += `<br /><span class='text-amber-400 font-bold'>⚠️ Warning: You've exceeded your budget limits in: ${list}.</span> Consider scaling back on these categories.`;
        } else {
          const withBudgets = categoriesToRender.filter(c => c.budget && c.amount > 0);
          if (withBudgets.length > 0) {
            summary += "<br /><span class='text-emerald-400 font-bold'>✅ Fantastic! All of your budgeted categories are in the green.</span> You are pacing safely under limits.";
          }
        }
        return summary;
      })();

  const irsLineMappingForCat = (catName: string) => {
    if (isLiveLedger) {
      const mappings: { [key: string]: { code: string; label: string } } = {
        "Marketing & Web": { code: "Line 8", label: "Advertising & Promo" },
        "Subcontractors": { code: "Line 11", label: "Contract Labor" },
        "Office & Shipping": { code: "Line 18", label: "Office Expenses" },
        "Rent & Studio": { code: "Line 20b", label: "Studio Rental & Cowork" },
        "Gear & Supplies": { code: "Line 22", label: "Supplies & Gear" },
        "Business Travel": { code: "Line 24a", label: "Travel Expenses" },
        "Client Meals": { code: "Line 24b", label: "Deductible Meals (50%)" },
        "Software & SaaS": { code: "Line 27a", label: "Other Expenses (SaaS)" }
      };
      return mappings[catName] || { code: "Line 27a", label: "Other Expenses (SaaS)" };
    } else {
      return currentPreset.irsLines[catName] || { code: "Line 22", label: "Supplies & Assets" };
    }
  };

  return (
    <div className="flex-1 bg-[#090d16] min-h-screen flex flex-col font-body text-[#f8fafc] selection:bg-cyan-500/20 selection:text-cyan-300">
      
      {/* NAVBAR */}
      <nav className="bg-[#0c1220] border-b border-slate-800/80 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="w-9 h-9 rounded-lg bg-cyan-500 flex items-center justify-center p-1.5 shadow-md">
            <svg className="w-full h-full text-[#090d16]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="3" y="3" width="18" height="18" rx="4" />
              <path d="M7 14h10M7 10h6" strokeLinecap="round" />
            </svg>
          </Link>
          <span className="font-display font-extrabold text-lg text-[#f8fafc]">Deducto Dashboard</span>
          <span className="hidden sm:inline bg-slate-800 text-slate-400 text-[9px] font-bold font-mono uppercase tracking-wider px-2 py-0.5 rounded border border-slate-700">
            v1.2 beta
          </span>
        </div>

        <div className="flex items-center gap-4">
          {session ? (
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-xs font-bold text-[#f8fafc]">{session.user.name}</span>
                <span className="text-[10px] text-slate-400 font-medium">{session.user.email}</span>
              </div>
              <button
                onClick={async () => { await authClient.signOut(); window.location.href = "/"; }}
                className="p-2 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-800/40 transition-colors cursor-pointer"
                title="Log Out"
              >
                <LogOutIcon />
              </button>
            </div>
          ) : (
            <button
              onClick={() => { setAuthMode("signup"); setShowAuthModal(true); }}
              className="px-4 py-1.5 rounded-full text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-[#090d16] hover:translate-y-[-1px] transition-all cursor-pointer shadow-md"
            >
              Sign Up / Log In
            </button>
          )}
        </div>
      </nav>

      {/* TOP NOTIFICATION / GUEST BANNER */}
      {!session && (
        <div className="bg-gradient-to-r from-cyan-950 to-[#0c1220] border-b border-cyan-800/30 px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="animate-pulse flex h-2.5 w-2.5 rounded-full bg-cyan-400"></span>
            <span className="font-medium text-cyan-200">
              You are exploring in **Onboarding Demo Mode**. Feel free to test profiles, log expenses, and simulate WhatsApp messages.
            </span>
          </div>
          <button
            onClick={() => { setAuthMode("signup"); setShowAuthModal(true); }}
            className="w-full md:w-auto px-4 py-1.5 rounded-lg text-[11px] font-bold bg-cyan-500 text-[#090d16] hover:bg-cyan-400 shadow-md transition-colors"
          >
            Claim Real Encrypted Ledger Account
          </button>
        </div>
      )}

      {/* CORE VIEW LAYOUT CONTAINER */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* DASHBOARD HEADER & LIVE/DEMO MODE TOGGLE */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800/60 pb-6">
          <div className="space-y-1.5">
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#f8fafc]">
              IRS Schedule C Optimization
            </h1>
            <p className="text-xs sm:text-sm text-[#94a3b8] font-medium max-w-2xl">
              Frictionless expense categorizer for creative sole proprietors. Automatic tax focus lines mapping without invasive bank account syncing.
            </p>
          </div>

          {/* REALTIME VS DEMO SWITCHER */}
          {session && (
            <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 p-1 rounded-xl shadow-md">
              <button
                onClick={() => handleToggleMode(true)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  isLiveLedger 
                    ? "bg-[#090d16] text-[#22d3ee] shadow-sm border border-slate-800" 
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                🟢 Live Ledger
              </button>
              <button
                onClick={() => handleToggleMode(false)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  !isLiveLedger 
                    ? "bg-[#090d16] text-amber-400 shadow-sm border border-slate-800" 
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                🧪 Preset Sandbox
              </button>
            </div>
          )}
        </div>

        {/* PROFILE CONFIGURATION TOP BAR (CREATIVE ONBOARDING SELECTOR) */}
        <div className="bg-[#0c1220] border border-slate-800 p-6 rounded-3xl space-y-6 shadow-md">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded uppercase tracking-wider">
                Step 1: Choose Your Core Focus
              </span>
            </div>
            <h2 className="font-display font-bold text-lg text-[#f8fafc]">Freelance Creative Presets</h2>
            <p className="text-xs text-slate-400 max-w-3xl leading-relaxed">
              Select your specific creative vertical. Deducto instantly configures standard Schedule C expense category targets, custom IRS line focus points, and seeds a realistic transaction layout.
            </p>
          </div>

          {/* ACTIVE CARD ROW */}
          <div className="grid md:grid-cols-3 gap-4">
            
            {/* CARD 1: DESIGNER */}
            <button
              onClick={() => {
                setActiveProfile("designer");
                if (isLiveLedger) {
                  if (confirm("Switch to Independent Designer preset template? This will load the demo mode view so you can review before writing to your live ledger.")) {
                    setIsLiveLedger(false);
                  }
                }
              }}
              className={`text-left p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between h-[135px] ${
                activeProfile === "designer" && !isLiveLedger
                  ? "bg-[#0e172a] border-cyan-400/80 shadow-cta"
                  : "bg-[#090d16]/60 border-slate-800 hover:border-slate-700/80"
              }`}
            >
              <div className="flex justify-between items-start w-full">
                <div className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700">
                  <DesignerIcon />
                </div>
                {activeProfile === "designer" && !isLiveLedger && (
                  <span className="text-[10px] font-bold text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded-full uppercase">
                    Active Preset
                  </span>
                )}
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-[#f8fafc] mt-2">Independent Designer</h3>
                <p className="text-[10px] text-slate-400 mt-1 truncate">Focus lines: Lines 27a, 8, 22, 24b</p>
              </div>
            </button>

            {/* CARD 2: WRITER */}
            <button
              onClick={() => {
                setActiveProfile("copywriter");
                if (isLiveLedger) {
                  if (confirm("Switch to Freelance Copywriter preset template? This will load the demo mode view so you can review before writing to your live ledger.")) {
                    setIsLiveLedger(false);
                  }
                }
              }}
              className={`text-left p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between h-[135px] ${
                activeProfile === "copywriter" && !isLiveLedger
                  ? "bg-[#1c1811] border-amber-400/80 shadow-md"
                  : "bg-[#090d16]/60 border-slate-800 hover:border-slate-700/80"
              }`}
            >
              <div className="flex justify-between items-start w-full">
                <div className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700">
                  <WriterIcon />
                </div>
                {activeProfile === "copywriter" && !isLiveLedger && (
                  <span className="text-[10px] font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full uppercase">
                    Active Preset
                  </span>
                )}
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-[#f8fafc] mt-2">Freelance Copywriter</h3>
                <p className="text-[10px] text-slate-400 mt-1 truncate">Focus lines: Lines 27a, 18, 22, 24b</p>
              </div>
            </button>

            {/* CARD 3: PHOTOGRAPHER */}
            <button
              onClick={() => {
                setActiveProfile("photographer");
                if (isLiveLedger) {
                  if (confirm("Switch to Commercial Photographer preset template? This will load the demo mode view so you can review before writing to your live ledger.")) {
                    setIsLiveLedger(false);
                  }
                }
              }}
              className={`text-left p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between h-[135px] ${
                activeProfile === "photographer" && !isLiveLedger
                  ? "bg-[#181024] border-purple-400/80 shadow-md"
                  : "bg-[#090d16]/60 border-slate-800 hover:border-slate-700/80"
              }`}
            >
              <div className="flex justify-between items-start w-full">
                <div className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700">
                  <PhotographerIcon />
                </div>
                {activeProfile === "photographer" && !isLiveLedger && (
                  <span className="text-[10px] font-bold text-purple-400 bg-purple-400/10 px-2 py-0.5 rounded-full uppercase">
                    Active Preset
                  </span>
                )}
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-[#f8fafc] mt-2">Commercial Photographer</h3>
                <p className="text-[10px] text-slate-400 mt-1 truncate">Focus lines: Lines 20b, 22, 24a, 11</p>
              </div>
            </button>

          </div>

          {/* ACTIVE PROFILE EXPLAINER */}
          {!isLiveLedger && (
            <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs text-[#f8fafc] font-bold">
                  Selected Preset: <span className="text-cyan-400 font-mono text-[11px]">{currentPreset.title} ({currentPreset.focusLines})</span>
                </p>
                <p className="text-[11px] text-slate-400">
                  {currentPreset.description} Mapped automatic budget pacing limit is set to <span className="font-semibold text-slate-200">${currentPreset.defaultBudget}</span>.
                </p>
              </div>
              <div className="flex gap-2.5">
                <button
                  onClick={handleImportPresetClick}
                  className="px-4 py-2 text-[11px] font-bold rounded-lg bg-slate-800 text-slate-100 border border-slate-700 hover:bg-slate-750 transition-colors"
                >
                  {session ? "📥 Overwrite My Ledger with This Template" : "📥 Sign Up to Import preset Template"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* METRICS ROW (THIS MONTH, LAST MONTH, COMPARISON) */}
        <div className="grid md:grid-cols-12 gap-6 items-stretch">
          
          {/* STATS */}
          <div className="md:col-span-8 grid sm:grid-cols-3 gap-4">
            
            {/* STAT 1: THIS MONTH TOTAL */}
            <div className="bg-[#0c1220] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-cyan-400" />
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">This Month Total</p>
              <div className="my-3">
                <span className="font-display text-3xl font-extrabold text-[#f8fafc]">$ {thisMonthTotal.toFixed(2)}</span>
              </div>
              <p className="text-[9px] text-slate-500 font-medium font-mono">Auto-mapped to Schedule C</p>
            </div>

            {/* STAT 2: PREV MONTH */}
            <div className="bg-[#0c1220] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Previous Month</p>
              <div className="my-3">
                <span className="font-display text-3xl font-extrabold text-[#f8fafc]">$ {prevMonthTotal.toFixed(2)}</span>
              </div>
              <p className="text-[9px] text-slate-500 font-medium font-mono">Historical baseline</p>
            </div>

            {/* STAT 3: COMPARE */}
            <div className="bg-[#0c1220] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Month-over-Month</p>
              <div className="my-3 flex items-baseline gap-1.5">
                {monthOverMonthPercent !== null ? (
                  <>
                    <span className={`font-display text-3xl font-extrabold ${monthOverMonthPercent > 0 ? "text-amber-400" : "text-emerald-400"}`}>
                      {monthOverMonthPercent > 0 ? "+" : ""}{monthOverMonthPercent}%
                    </span>
                    <span className="text-[10px] text-slate-400 font-semibold font-mono">change</span>
                  </>
                ) : (
                  <span className="font-display text-lg font-bold text-slate-400">First month logging</span>
                )}
              </div>
              <p className="text-[9px] text-slate-500 font-medium font-mono">Spending trajectory</p>
            </div>

          </div>

          {/* AI MONTHLY SUMMARY */}
          <div className="md:col-span-4 bg-cyan-950/20 border border-cyan-800/30 p-6 rounded-2xl shadow-sm flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-4 right-4 text-sm font-semibold text-cyan-400">AI AGENT</div>
            <div>
              <h4 className="font-display font-extrabold text-xs text-cyan-400 tracking-wide uppercase mb-2">Automated Audit & Insights</h4>
              <p className="text-[11px] text-slate-200 leading-relaxed font-medium" 
                 dangerouslySetInnerHTML={{ __html: monthlySummaryHTML }} />
            </div>
            <div className="pt-4 text-[9px] text-cyan-400/85 font-bold uppercase tracking-wider font-mono">
              ⚡ Analyzed in 100% real-time
            </div>
          </div>

        </div>

        {/* LOG AN EXPENSE ACTION BAR */}
        <div className="bg-[#0c1220] border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-display font-bold text-base text-[#f8fafc]">Transaction Ledger</h3>
            <p className="text-xs text-slate-400">Monitor your dynamic business expenses manually or using the WhatsApp webhook simulator.</p>
          </div>
          <button
            onClick={() => {
              setEditingExpense(null);
              setAmount("");
              setNote("");
              setIsAddOpen(true);
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-cyan-500 text-[#090d16] hover:bg-cyan-400 shadow-cta hover:translate-y-[-1px] transition-all cursor-pointer"
          >
            <PlusIcon /> Log Expense Record
          </button>
        </div>

        {/* THREE COLUMN DETAILS GRID */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: SCHEDULE C TAX CARD SUMMARY (8 COLS) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* SCHEDULE C METER SUMMARY CARD */}
            <div className="bg-[#0c1220] border border-slate-800 rounded-3xl p-6 shadow-md space-y-6">
              <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded border border-cyan-500/20 uppercase tracking-wider">
                    High-Contrast Schedule C Visualizer
                  </span>
                  <h4 className="font-display font-bold text-lg text-[#f8fafc] mt-1.5">Schedule C Tax Category summary</h4>
                  <p className="text-xs text-slate-400">Dynamic IRS category pacing maps against standard sole proprietor thresholds.</p>
                </div>
              </div>

              {/* PROGRESS BARS */}
              <div className="space-y-6">
                {categoriesToRender.map((cat) => {
                  const hasBudget = cat.budget !== null;
                  const percentOfBudget = hasBudget ? Math.round((cat.amount / (cat.budget || 1)) * 100) : 0;
                  const isOver = hasBudget && cat.amount > (cat.budget || 0);
                  const irsMap = irsLineMappingForCat(cat.category);

                  return (
                    <div key={cat.category} className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5">
                          <span className="font-bold text-[#f8fafc]">{cat.category}</span>
                          <span className="text-[10px] text-slate-400 font-mono bg-slate-800/60 px-2 py-0.5 rounded border border-slate-700">
                            IRS {irsMap.code} • {irsMap.label}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2.5 font-semibold">
                          <span className="text-[#f8fafc] font-bold">$ {cat.amount.toFixed(2)}</span>
                          <span className="text-slate-500 text-[10px]">of</span>
                          {selectedCatName === cat.category ? (
                            <div className="flex items-center gap-1.5">
                              <input 
                                type="number" 
                                value={updateBudgetVal}
                                onChange={(e) => setUpdateBudgetVal(e.target.value)}
                                placeholder="Budget" 
                                className="w-16 px-2 py-0.5 text-[11px] border border-slate-700 bg-slate-900 text-[#f8fafc] rounded focus:outline-none focus:ring-1 focus:ring-cyan-400"
                              />
                              <button 
                                onClick={() => handleUpdateBudgetSubmit(cat.category, updateBudgetVal)}
                                className="text-[9px] bg-cyan-500 text-[#090d16] px-2 py-0.5 rounded font-bold cursor-pointer hover:bg-cyan-400"
                              >
                                Save
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                setSelectedCatName(cat.category);
                                setUpdateBudgetVal(hasBudget ? String(cat.budget) : "");
                              }}
                              className="text-[10px] text-cyan-400 hover:text-cyan-300 transition-colors underline decoration-dotted"
                              title="Set or update budget target limit"
                            >
                              {hasBudget ? `$ ${cat.budget?.toFixed(0)}` : "Set Budget"}
                            </button>
                          )}
                        </div>
                      </div>

                      {/* GRADIENT PROGRESS BAR */}
                      {hasBudget ? (
                        <div className="space-y-1">
                          <div className="w-full h-2 rounded-full bg-slate-800/80 overflow-hidden relative">
                            <div 
                              className={`h-full rounded-full transition-all duration-500 bg-gradient-to-r ${
                                isOver 
                                  ? "from-red-500 to-amber-500" 
                                  : "from-cyan-500 to-teal-400"
                              }`}
                              style={{ width: `${Math.min(percentOfBudget, 100)}%` }}
                            />
                          </div>
                          <div className="flex justify-between text-[10px] font-semibold font-mono">
                            <span className={isOver ? "text-red-400 font-bold" : "text-slate-400"}>
                              {percentOfBudget}% of limit allocated
                            </span>
                            {isOver && (
                              <span className="text-red-400 font-bold">
                                Exceeded by $ {(cat.amount - (cat.budget || 0)).toFixed(2)}
                              </span>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="w-full h-1 bg-slate-800/40 rounded-full" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RECENT TRANSACTION TABLE LIST VIEW */}
            <div className="bg-[#0c1220] border border-slate-800 rounded-3xl overflow-hidden shadow-md">
              <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/40">
                <h4 className="font-display font-bold text-sm text-[#f8fafc]">Recent Ledger Entries</h4>
                <span className="text-[10px] font-bold font-mono bg-cyan-500/10 text-cyan-300 px-2.5 py-0.5 rounded-full border border-cyan-500/10">
                  {expensesToRender.length} logged
                </span>
              </div>

              {expensesToRender && expensesToRender.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-[10px] font-bold text-slate-400 uppercase tracking-wider bg-slate-900/20 font-mono">
                        <th className="px-6 py-3.5">Date</th>
                        <th className="px-6 py-3.5">Note Description</th>
                        <th className="px-6 py-3.5">Category</th>
                        <th className="px-6 py-3.5">IRS Line</th>
                        <th className="px-6 py-3.5 text-right">Amount</th>
                        <th className="px-6 py-3.5 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80 text-xs text-[#f8fafc] font-medium">
                      {expensesToRender.map((exp) => {
                        const irsMap = irsLineMappingForCat(exp.category);
                        return (
                          <tr key={exp.id} className="hover:bg-slate-800/20 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-slate-400 font-mono">{exp.date}</td>
                            <td className="px-6 py-4 max-w-xs truncate">
                              <span className="font-semibold text-[#f8fafc]">{exp.note}</span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
                                {exp.category}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="text-[10px] font-mono text-cyan-400">
                                {irsMap.code}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right font-bold text-[#f8fafc]">
                              - $ {exp.amount.toFixed(2)}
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
                                  className="p-1.5 rounded hover:bg-slate-800/60 transition-colors cursor-pointer"
                                  title="Edit Record"
                                >
                                  <EditIcon />
                                </button>
                                <button
                                  onClick={() => handleDeleteExpenseClick(exp.id)}
                                  className="p-1.5 rounded hover:bg-slate-800/60 transition-colors cursor-pointer"
                                  title="Delete Record"
                                >
                                  <TrashIcon />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-12 text-center text-slate-400 text-xs leading-relaxed space-y-2">
                  <p>No logged expenses found on this active ledger.</p>
                  <p className="text-[10px] text-slate-500">Log a manual expense above or type a message into the WhatsApp Webhook simulator to seed data!</p>
                </div>
              )}
            </div>

          </div>

          {/* RIGHT COLUMN: PROFILE SETTINGS, WEBHOOK SIMULATOR & PLAYGROUND (4 COLS) */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* WHATSAPP LINK PHONE CONTAINER (PROFILE SETTING) */}
            <div className="bg-[#0c1220] border border-slate-800 p-6 rounded-3xl shadow-md space-y-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <PhoneIcon />
                  <h4 className="font-display font-bold text-sm text-[#f8fafc] font-semibold">WhatsApp Number Linkage</h4>
                </div>
                <p className="text-[10px] text-slate-400 leading-normal">
                  Associate your phone number to authorize automatic receipt logging directly via conversational WhatsApp messages.
                </p>
              </div>

              {phoneMessage && (
                <div className="p-3 bg-slate-900 border border-slate-800 text-[11px] text-cyan-300 font-medium rounded-xl leading-relaxed">
                  {phoneMessage}
                </div>
              )}

              <form onSubmit={handleUpdatePhoneSubmit} className="space-y-3.5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-[#f8fafc] uppercase tracking-wider font-mono">Linked Sender Phone ID</label>
                  <input 
                    type="tel"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="e.g. 15550250000" 
                    className="w-full px-4 py-2.5 text-xs border border-slate-800 bg-[#090d16] text-[#f8fafc] rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    required
                  />
                  <span className="text-[9px] text-slate-500 block leading-normal">
                    Enter country code and digits only. No symbols or spacing (e.g. 15550250000).
                  </span>
                </div>
                <button
                  type="submit"
                  className="w-full bg-slate-800 hover:bg-slate-750 text-white rounded-xl py-2.5 text-xs font-bold transition-colors cursor-pointer border border-slate-700"
                >
                  Link WhatsApp Number
                </button>
              </form>
            </div>

            {/* WHATSAPP WEBHOOK PLAYGROUND SIMULATOR */}
            <div className="bg-[#0c1220] border border-slate-800 p-6 rounded-3xl shadow-md space-y-4">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded uppercase">
                    Onboarding Simulator
                  </span>
                </div>
                <h4 className="font-display font-bold text-sm text-[#f8fafc] font-semibold mt-1">10-Sec Express SMS Simulator</h4>
                <p className="text-[10px] text-slate-400 leading-normal">
                  Simulate receiving conversational logs on your private WhatsApp line and see it auto-map directly to Schedule C metrics!
                </p>
              </div>

              <form onSubmit={handleTriggerWebhookSimulatorSubmit} className="space-y-3.5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-[#f8fafc] uppercase tracking-wider font-mono">Conversational Message Text</label>
                  <input 
                    type="text"
                    value={simText}
                    onChange={(e) => setSimText(e.target.value)}
                    placeholder="e.g. figma 15 dollars software today" 
                    className="w-full px-4 py-2.5 text-xs border border-slate-800 bg-[#090d16] text-[#f8fafc] rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-[#f8fafc] uppercase tracking-wider font-mono">Mock Sender Phone</label>
                  <input 
                    type="text"
                    value={simFromPhone}
                    onChange={(e) => setSimFromPhone(e.target.value)}
                    placeholder="15550250000" 
                    className="w-full px-4 py-2.5 text-xs border border-slate-800 bg-[#090d16] text-[#f8fafc] rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  />
                  <span className="text-[9px] text-slate-500 block leading-normal">Must match your linked number to log to your ledger.</span>
                </div>

                <button
                  type="submit"
                  disabled={simLoading}
                  className="w-full inline-flex items-center justify-center gap-1.5 bg-cyan-500 text-[#090d16] hover:bg-cyan-400 rounded-full py-2.5 text-xs font-bold shadow-cta cursor-pointer disabled:opacity-50 transition-all font-sans"
                >
                  {simLoading ? "Parsing simulated log..." : "Send Simulated Text"}
                </button>
              </form>

              {simResponse && (
                <div className="space-y-2 animate-fadeIn pt-3.5 border-t border-slate-800/80">
                  <h5 className="text-[9px] font-mono font-bold text-cyan-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
                    WhatsApp Response Payload Received:
                  </h5>
                  <pre className="p-3 bg-[#090d16] border border-slate-800 text-cyan-300 rounded-xl text-[9px] font-mono overflow-x-auto max-h-[140px] leading-relaxed">
                    {JSON.stringify(simResponse, null, 2)}
                  </pre>
                  <p className="text-[10px] text-emerald-400 font-semibold italic">
                    "{simResponse.replyMessage}"
                  </p>
                </div>
              )}
            </div>

            {/* CREATE CUSTOM CATEGORY CARD */}
            <div className="bg-[#0c1220] border border-slate-800 p-6 rounded-3xl shadow-md space-y-4">
              <div className="space-y-1">
                <h4 className="font-display font-bold text-sm text-[#f8fafc] font-semibold">Add Custom Category</h4>
                <p className="text-[10px] text-slate-400 leading-normal">Define a bespoke category mapped to your Schedule C returns.</p>
              </div>

              {catError && (
                <div className="p-3 bg-red-950/40 border border-red-900/40 text-red-300 text-[10px] font-medium rounded-xl">
                  {catError}
                </div>
              )}

              <form onSubmit={handleAddCategorySubmit} className="space-y-3.5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-[#f8fafc] uppercase tracking-wider font-mono">Category Label</label>
                  <input 
                    type="text" 
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    placeholder="e.g. Subcontracted Editing" 
                    className="w-full px-4 py-2.5 text-xs border border-slate-800 bg-[#090d16] text-[#f8fafc] rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-[#f8fafc] uppercase tracking-wider font-mono">Monthly Budget Limit (Optional)</label>
                  <input 
                    type="number" 
                    value={newCatBudget}
                    onChange={(e) => setNewCatBudget(e.target.value)}
                    placeholder="e.g. 500" 
                    className="w-full px-4 py-2.5 text-xs border border-slate-800 bg-[#090d16] text-[#f8fafc] rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-slate-800 hover:bg-slate-750 text-white rounded-xl py-2.5 text-xs font-bold border border-slate-700 transition-colors cursor-pointer"
                >
                  Create Custom Category
                </button>
              </form>
            </div>

            {/* FTC & ROSCA COMPLIANT SUBSCRIPTION OVERVIEW SECTION (PROFILE SETTING) */}
            <div className="bg-[#0c1220] border border-slate-800 p-6 rounded-3xl shadow-md space-y-4">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1 text-[8px] font-mono font-bold bg-slate-800 text-slate-400 border border-slate-700 px-2 py-0.5 rounded uppercase">
                  FTC negative-option compliant
                </span>
                <h4 className="font-display font-bold text-sm text-[#f8fafc] font-semibold mt-1">Billing & Subscription settings</h4>
                <p className="text-[10px] text-slate-400 leading-normal">
                  Manage your subscription status. Enjoy zero bank-sync privacy standards and simple Click-to-Cancel flexibility.
                </p>
              </div>

              <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl space-y-2 text-[10px]">
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Plan Status:</span>
                  <span className="text-emerald-400 font-bold font-mono">Active (Deducto Solo Pro)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Subscription Rate:</span>
                  <span className="text-[#f8fafc] font-bold font-mono">$8.00 USD / mo</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Automatic Renewals:</span>
                  <span className="text-[#f8fafc] font-semibold">Yes, auto-renew every 30 days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Next Charge Date:</span>
                  <span className="text-[#f8fafc] font-mono">July 09, 2026</span>
                </div>
              </div>

              <div className="text-[9px] text-slate-500 leading-normal space-y-1">
                <p>
                  Terms: Charges occur automatically on each billing date. Cancel anytime before your next cycle in exactly 2 clicks.
                </p>
                <p>
                  Conversational Cancellation: You can also text <span className="text-amber-400 font-semibold">"CANCEL"</span> directly to your Deducto WhatsApp number to halt renewals instantly!
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowCancelModal(true)}
                className="w-full bg-red-950/20 hover:bg-red-950/40 text-red-400 border border-red-900/30 rounded-xl py-2 text-xs font-bold transition-colors cursor-pointer"
              >
                Cancel Subscription
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* FOOTER */}
      <footer className="mt-auto bg-[#0c1220] border-t border-slate-800/80 py-8 px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500 space-y-2">
        <p>© 2026 Deducto Inc. All rights reserved. Zero-leak client database technology.</p>
        <p className="max-w-xl mx-auto text-[10px] text-slate-600 leading-relaxed">
          Disclaimer: Deducto provides intelligent conversational ledger organization and high-fidelity mapping models to aid your sole proprietor tracking habits. This software is not a replacement for certified financial planner audits or certified public accountant filing signatures.
        </p>
      </footer>

      {/* MODAL: LOG NEW / EDIT RECORD (44PX TOUCH TARGETS COMPLIANT) */}
      {(isAddOpen || isEditOpen) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div className="bg-[#0c1220] border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-5 shadow-lg animate-scaleIn text-[#f8fafc]">
            <h3 className="font-display font-extrabold text-lg text-[#f8fafc]">
              {isEditOpen ? "Edit Ledger Record" : "Log New Business write-off"}
            </h3>
            
            <form onSubmit={isEditOpen ? handleEditExpenseSubmit : handleAddExpenseSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Amount USD ($)</label>
                <input 
                  type="number" 
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00" 
                  className="w-full h-11 px-4 text-sm border border-slate-800 bg-[#090d16] text-[#f8fafc] rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">IRS Category</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-11 px-4 text-sm border border-slate-800 bg-[#090d16] text-[#f8fafc] rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-400"
                >
                  {isLiveLedger && dbData ? (
                    dbData.categories.map(c => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))
                  ) : (
                    demoCategories.map(c => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))
                  )}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Note / Vendor Description</label>
                <input 
                  type="text" 
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Figma Professional, client coffees" 
                  className="w-full h-11 px-4 text-sm border border-slate-800 bg-[#090d16] text-[#f8fafc] rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Date Logged</label>
                <input 
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full h-11 px-4 text-sm border border-slate-800 bg-[#090d16] text-[#f8fafc] rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  required
                />
              </div>

              <div className="flex gap-3 justify-end pt-3 border-t border-slate-800/60">
                <button
                  type="button"
                  onClick={() => { setIsAddOpen(false); setIsEditOpen(false); }}
                  className="h-11 px-5 border border-slate-800 rounded-xl text-xs font-bold text-slate-300 hover:bg-slate-900 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-11 px-6 bg-cyan-500 hover:bg-cyan-400 text-[#090d16] rounded-xl text-xs font-bold shadow-cta cursor-pointer transition-all"
                >
                  {isEditOpen ? "Save Changes" : "Save Record"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: AUTH / SIGN UP OR LOGIN MODAL WITH ROSCA CHECKBOX */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4">
          <div className="bg-[#0c1220] border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-5 shadow-lg animate-scaleIn text-[#f8fafc]">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="font-display font-extrabold text-lg text-[#f8fafc]">
                {authMode === "signup" ? "Create Free Sandbox Account" : "Access Live Member Account"}
              </h3>
              <button
                onClick={() => setShowAuthModal(false)}
                className="p-1 text-slate-500 hover:text-slate-300 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {authError && (
              <div className="p-3 bg-red-950/40 border border-red-900/40 text-red-300 text-xs font-medium rounded-xl leading-relaxed">
                {authError}
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authMode === "signup" && (
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">Your Full Name</label>
                  <input 
                    type="text" 
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="Jane Doe" 
                    className="w-full h-11 px-4 text-sm border border-slate-800 bg-[#090d16] text-[#f8fafc] rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    required
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Email Address</label>
                <input 
                  type="email" 
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="jane@example.com" 
                  className="w-full h-11 px-4 text-sm border border-slate-800 bg-[#090d16] text-[#f8fafc] rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Secure Password</label>
                <input 
                  type="password" 
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full h-11 px-4 text-sm border border-slate-800 bg-[#090d16] text-[#f8fafc] rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  required
                />
              </div>

              {authMode === "signup" && (
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
                  <p className="text-[10px] text-slate-400 leading-normal">
                    <strong>Auto-Renewal Terms:</strong> Enrolling in the free trial automatically initiates a monthly subscription to Deducto Solo Pro ($8/month) or annual plan ($69/year) upon completion. You will be billed automatically until you cancel. Cancel anytime with exactly 2 clicks in the dashboard or by texting "CANCEL".
                  </p>
                  <div className="flex items-start gap-2.5">
                    <input 
                      type="checkbox" 
                      id="dashboard_rosca_consent" 
                      checked={roscaConsent}
                      onChange={(e) => setRoscaConsent(e.target.checked)}
                      className="mt-1 w-4 h-4 text-cyan-500 bg-[#090d16] border-slate-850 rounded"
                    />
                    <label htmlFor="dashboard_rosca_consent" className="text-[10px] font-semibold text-slate-300 leading-normal cursor-pointer">
                      I authorize Deducto to automatically renew my subscription at $8/mo after my trial period until I cancel. I accept terms.
                    </label>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full h-11 bg-cyan-500 hover:bg-cyan-400 text-[#090d16] rounded-xl font-bold text-xs transition-colors cursor-pointer disabled:opacity-50"
              >
                {authLoading ? "Processing secure auth..." : (authMode === "signup" ? "Create Real Account" : "Access Live Account")}
              </button>

              <div className="text-center text-xs text-slate-400 pt-1.5">
                {authMode === "signup" ? (
                  <p>
                    Already have a Deducto account?{" "}
                    <button 
                      type="button" 
                      onClick={() => setAuthMode("login")}
                      className="text-cyan-400 underline cursor-pointer"
                    >
                      Sign In here
                    </button>
                  </p>
                ) : (
                  <p>
                    Don't have an account?{" "}
                    <button 
                      type="button" 
                      onClick={() => setAuthMode("signup")}
                      className="text-cyan-400 underline cursor-pointer"
                    >
                      Sign Up free here
                    </button>
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ROSCA SUBSCRIPTION CANCELLATION */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4">
          <div className="bg-[#0c1220] border border-red-950/40 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-lg animate-scaleIn text-[#f8fafc]">
            <div className="flex items-center gap-3 text-red-400 border-b border-slate-800 pb-3">
              <span className="text-2xl">⚠️</span>
              <h3 className="font-display font-extrabold text-lg text-red-100">Confirm Subscription Cancellation</h3>
            </div>

            {cancelConfirmed ? (
              <div className="p-4 bg-emerald-950/20 border border-emerald-900/30 text-emerald-300 rounded-xl text-xs font-semibold leading-relaxed animate-fadeIn">
                🎉 Subscription successfully cancelled. Your billing card statement will no longer show Deducto automatic renewals. Your historical transaction logs and Schedule C mapping visualizations remain 100% active until your settle date.
              </div>
            ) : (
              <>
                <p className="text-xs text-slate-300 leading-relaxed">
                  We are sorry to see you go! Deducto values your zero bank-sync privacy and guarantees immediate, two-click, FTC-compliant web cancellation.
                </p>
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl text-xs space-y-1 text-slate-300">
                  <p><strong>Member Account:</strong> {session?.user?.email || "Demo Onboarding Session"}</p>
                  <p><strong>Active Plan Rate:</strong> $8.00 USD / Month (or $69.00 / Year)</p>
                  <p><strong>Cancellation Policy:</strong> Immediate access remains active until settle date</p>
                </div>
                <p className="text-[11px] text-red-400 font-semibold leading-normal">
                  Click the button below to stop all future recurring automated payments immediately.
                </p>

                <div className="flex gap-3 justify-end pt-3 border-t border-slate-800/60">
                  <button
                    type="button"
                    onClick={() => {
                      setShowCancelModal(false);
                      if (typeof window !== "undefined") {
                        window.history.replaceState({}, document.title, window.location.pathname);
                      }
                    }}
                    className="h-11 px-5 border border-slate-800 rounded-xl text-xs font-bold text-slate-300 hover:bg-slate-900 cursor-pointer"
                  >
                    Keep My Solo Plan
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelSubscriptionSubmit}
                    className="h-11 px-6 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-bold shadow-cta cursor-pointer transition-colors"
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
