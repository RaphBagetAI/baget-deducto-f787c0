import { DEFAULT_CATEGORIES } from "./db";

export interface ParsedExpense {
  amount: number;
  category: string;
  note: string;
  date: string; // YYYY-MM-DD
  isSimulated: boolean;
  confidence: number; // 0.0 to 1.0
}

/**
 * Clean up text of common prefixes/suffixes
 */
function cleanText(text: string): string {
  return text
    .trim()
    .replace(/^spent\s+/i, "")
    .replace(/^paid\s+/i, "")
    .replace(/^bought\s+/i, "")
    .replace(/^logged\s+/i, "")
    .replace(/\s+on\s+my\s+card$/i, "")
    .replace(/\s+for\s+business$/i, "");
}

/**
 * Highly sophisticated regex and rule-based parser that mimics an LLM
 * when OPENAI_API_KEY is not configured.
 */
export function parseExpenseWithRules(text: string, referenceDate: Date = new Date()): ParsedExpense {
  const lowercaseText = text.toLowerCase();
  
  // 1. Amount Extraction
  // Look for values like $45.00, 45 dollars, 45 bucks, usd 45, 45.50 etc.
  let amount = 0;
  
  // Match things like $45.99, 45.99 dollars, 45 dollars, 45usd, etc.
  const amountPatterns = [
    /(?:\$|usd)\s*(\d+(?:\.\d{1,2})?)/i, // $45.00 or usd 45
    /(\d+(?:\.\d{1,2})?)\s*(?:dollars|usd|bucks|\$)/i, // 45 dollars or 45$
    /\b(\d+\.\d{2})\b/, // Just any decimal number like 45.00
    /\b(\d+)\s*(?:cents|ct)\b/i, // 50 cents -> 0.50
    /\b(\d+)\b/ // Fallback to any standalone number
  ];
  
  for (const pattern of amountPatterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      const parsed = parseFloat(match[1]);
      if (!isNaN(parsed) && parsed > 0) {
        amount = parsed;
        // If it's cents, convert
        if (pattern.source.includes("cents")) {
          amount = amount / 100;
        }
        break;
      }
    }
  }

  // 2. Date Extraction
  let dateStr = referenceDate.toISOString().split("T")[0]; // default is today
  
  if (lowercaseText.includes("yesterday")) {
    const yesterday = new Date(referenceDate);
    yesterday.setDate(yesterday.getDate() - 1);
    dateStr = yesterday.toISOString().split("T")[0];
  } else if (lowercaseText.includes("day before yesterday")) {
    const dby = new Date(referenceDate);
    dby.setDate(dby.getDate() - 2);
    dateStr = dby.toISOString().split("T")[0];
  } else {
    // Look for days of week (e.g. "on Monday", "last Friday")
    const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
    for (let i = 0; i < 7; i++) {
      if (lowercaseText.includes(days[i])) {
        const targetDay = i;
        const currentDay = referenceDate.getDay();
        let diff = currentDay - targetDay;
        if (diff <= 0) diff += 7; // Go back to last week's day
        const pastDate = new Date(referenceDate);
        pastDate.setDate(pastDate.getDate() - diff);
        dateStr = pastDate.toISOString().split("T")[0];
        break;
      }
    }
  }

  // 3. Category Mapping
  // Categorization keywords mapped to Deducto standard categories
  let category = "Software & SaaS"; // Default fallback
  let highestScore = 0;
  
  const categoryKeywords: { [key: string]: string[] } = {
    "Marketing & Web": [
      "website", "hosting", "domain", "ads", "advertising", "marketing", "godaddy", 
      "vercel", "fly.io", "aws", "google ads", "facebook ads", "newsletter", "mailchimp", "convertkit"
    ],
    "Subcontractors": [
      "developer", "designer", "editor", "contractor", "help", "assistant", "outsourced", 
      "freelance", "second-shooter", "consultant", "developer fee", "copywriter"
    ],
    "Office & Shipping": [
      "office", "desk", "printer", "shipping", "mail", "stamps", "paper", "pens", 
      "envelopes", "fedex", "ups", "usps", "staples", "notebook", "packaging"
    ],
    "Rent & Studio": [
      "rent", "studio", "co-working", "desk rent", "wework", "space", "location fee", "studio hire"
    ],
    "Gear & Supplies": [
      "camera", "lens", "tripod", "gear", "supplies", "filter", "sd card", "monitor", 
      "keyboard", "mouse", "microphone", "lighting", "hardware"
    ],
    "Business Travel": [
      "travel", "flight", "hotel", "uber", "lyft", "taxi", "train", "transit", "parking", 
      "toll", "gas", "car rental", "airbnb", "subway", "flight ticket"
    ],
    "Client Meals": [
      "meals", "lunch", "dinner", "food", "coffee", "restaurant", "cafe", "client", 
      "starbucks", "dinner with", "lunch with", "brunch", "breakfast", "dinner client"
    ],
    "Software & SaaS": [
      "software", "saas", "adobe", "figma", "grammarly", "chatgpt", "github", "notion", 
      "slack", "zoom", "subscription", "cloud", "openai", "copilot", "canva", "gsuite"
    ]
  };

  for (const [catName, keywords] of Object.entries(categoryKeywords)) {
    let score = 0;
    for (const kw of keywords) {
      if (lowercaseText.includes(kw)) {
        score += kw.split(" ").length; // Give more weight to multi-word keywords
      }
    }
    // Boost matching client meals if explicit mention of "with client" or "for client"
    if (catName === "Client Meals" && (lowercaseText.includes("with") || lowercaseText.includes("client"))) {
      score += 2;
    }
    if (score > highestScore) {
      highestScore = score;
      category = catName;
    }
  }

  // 4. Note Extraction
  // Clean up the text, stripping away the amount and date references
  let note = text;
  
  // Remove amount strings
  note = note.replace(/\$?\s*\d+(?:\.\d{1,2})?\s*(?:dollars|usd|bucks|\$)?/gi, "");
  // Remove common words/conjunctions at beginning or end
  note = note.replace(/\b(spent|paid|bought|logged|yesterday|today|on monday|on tuesday|on wednesday|on thursday|on friday|on saturday|on sunday)\b/gi, "");
  // Clean up punctuation and spacing
  note = note.replace(/[,.]\s*$/g, "");
  note = note.replace(/\s+/g, " ").trim();
  
  if (!note || note.length < 2) {
    // If we stripped everything, reconstruct a simple note from the category
    note = `Expense for ${category}`;
  } else {
    // Capitalize first letter of the note
    note = note.charAt(0).toUpperCase() + note.slice(1);
  }

  return {
    amount: amount || 0,
    category,
    note,
    date: dateStr,
    isSimulated: true,
    confidence: highestScore > 0 ? 0.85 : 0.5
  };
}

/**
 * Core LLM Webhook Parser
 * Parses conversational logs using either OpenAI LLM or rule-based fallback.
 */
export async function parseConversationalExpense(
  text: string,
  referenceDate: Date = new Date()
): Promise<ParsedExpense> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    // No OpenAI API key configured, use the sophisticated local parser
    return parseExpenseWithRules(text, referenceDate);
  }

  try {
    const formattedDate = referenceDate.toISOString().split("T")[0];
    const systemPrompt = `You are Deducto's production AI accountant. Your job is to parse unstructured conversational logs from freelancers/business owners into a clean, tax-compliant JSON expense.
    
    The current date is ${formattedDate}. Use this as the reference date for parsing expressions like "today", "yesterday", "last Friday", etc.
    
    You MUST classify the expense into EXACTLY one of the following IRS Schedule C compliant categories:
    - "Marketing & Web" (hosting, domains, ads, email tools)
    - "Subcontractors" (contractors, assistants, freelance hire)
    - "Office & Shipping" (office supplies, shipping, packaging, postage)
    - "Rent & Studio" (co-working desk rent, studio hire, space hire)
    - "Gear & Supplies" (lenses, cameras, fonts, assets, design templates)
    - "Business Travel" (flights, hotels, ubers, transit, parking, toll)
    - "Client Meals" (business lunches, client coffee, meals with prospects)
    - "Software & SaaS" (Adobe CC, Figma, Grammarly, ChatGPT, Github, Notion, SaaS subscriptions)
    
    Respond ONLY with a valid JSON object matching this schema. Do not output markdown, text blocks, or explanations.
    {
      "amount": number, // The parsed monetary amount. Must be a float or integer, e.g. 45.00 or 120. If not found, default to 0.
      "category": string, // EXACTLY one of the 8 category names listed above.
      "note": string, // A cleaned-up, professional note describing the item, e.g. "Lunch with creative client" or "Figma monthly subscription". Strip out the pricing text, currency, and date keywords.
      "date": string, // Formatted as YYYY-MM-DD. Calculate correctly relative to the current date (${formattedDate}).
      "confidence": number // Floating point number from 0.0 to 1.0 representing your parsing confidence.
    }`;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Unstructured conversational log: "${text}"` }
        ],
        temperature: 0.1,
        response_format: { type: "json_object" }
      })
    });

    if (!response.ok) {
      throw new Error(`OpenAI API responded with status ${response.status}`);
    }

    const data = await response.json();
    const parsedJson = JSON.parse(data.choices[0].message.content);

    // Validate and clean categories
    const validCategories = DEFAULT_CATEGORIES.map(c => c.name);
    let category = parsedJson.category;
    if (!validCategories.includes(category)) {
      // Find closest category or default
      category = "Software & SaaS";
    }

    return {
      amount: Number(parsedJson.amount) || 0,
      category: category,
      note: String(parsedJson.note || `Expense for ${category}`).trim(),
      date: String(parsedJson.date || formattedDate).trim(),
      isSimulated: false,
      confidence: Number(parsedJson.confidence) || 0.95
    };
  } catch (error) {
    console.error("OpenAI parsing failed, falling back to rule-based parser:", error);
    return parseExpenseWithRules(text, referenceDate);
  }
}
