import { NextRequest, NextResponse } from "next/server";
import { parseConversationalExpense } from "@/lib/parser";

export async function POST(req: NextRequest) {
  try {
    const { text, referenceDate } = await req.json();

    if (!text || typeof text !== "string") {
      return NextResponse.json(
        { error: "Text field is required and must be a string." },
        { status: 400 }
      );
    }

    const refDate = referenceDate ? new Date(referenceDate) : new Date();
    const result = await parseConversationalExpense(text, refDate);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Error in parse-expense route:", error);
    return NextResponse.json(
      { error: error.message || "Failed to parse text" },
      { status: 500 }
    );
  }
}
