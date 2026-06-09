import { neon } from "@neondatabase/serverless";

export const sqlClient = process.env.DATABASE_URL ? neon(process.env.DATABASE_URL) : (() => {
  console.warn("DATABASE_URL is not set");
  return null;
}) as any;

export interface Expense {
  id: string;
  amount: number;
  category: string;
  note: string;
  date: string; // YYYY-MM-DD
  userId: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  budget: number | null;
  userId: string;
  createdAt: string;
}

// Default Deducto categories
export const DEFAULT_CATEGORIES = [
  { name: "Marketing & Web", budget: null },
  { name: "Subcontractors", budget: null },
  { name: "Office & Shipping", budget: null },
  { name: "Rent & Studio", budget: null },
  { name: "Gear & Supplies", budget: null },
  { name: "Business Travel", budget: null },
  { name: "Client Meals", budget: null },
  { name: "Software & SaaS", budget: null },
];

export async function ensureUserCategories(userId: string) {
  try {
    if (!process.env.DATABASE_URL) return;
    // Check if user already has categories
    const existing = await (sqlClient as any)(
      `SELECT COUNT(*) FROM categories WHERE "userId" = $1`,
      [userId]
    );
    const count = parseInt(existing[0]?.count || "0", 10);
    
    if (count === 0) {
      // Seed default categories
      for (const cat of DEFAULT_CATEGORIES) {
        const id = crypto.randomUUID();
        await (sqlClient as any)(
          `INSERT INTO categories (id, name, budget, "userId", "createdAt") 
           VALUES ($1, $2, $3, $4, NOW())`,
          [id, cat.name, cat.budget, userId]
        );
      }
    }
  } catch (error) {
    console.error("Error ensuring categories:", error);
  }
}
