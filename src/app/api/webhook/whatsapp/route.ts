import { NextRequest, NextResponse } from "next/server";
import { parseConversationalExpense } from "@/lib/parser";
import { sqlClient } from "@/lib/db";

// A verify token that can be configured in env, or falls back to a default
const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || "deducto_secret_webhook_token_2026";

/**
 * GET Handler for WhatsApp Webhook Verification
 * This is called by Meta when setting up the webhook.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (mode && token) {
    if (mode === "subscribe" && token === VERIFY_TOKEN) {
      console.log("WhatsApp Webhook verified successfully!");
      return new NextResponse(challenge, { status: 200 });
    } else {
      return new NextResponse("Forbidden", { status: 403 });
    }
  }
  return new NextResponse("Bad Request", { status: 400 });
}

/**
 * POST Handler for WhatsApp Webhook Payloads
 * Receives incoming messages, parses them with the LLM engine, and logs expenses.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    console.log("Received WhatsApp Webhook body:", JSON.stringify(body, null, 2));

    // 1. Extract message text & sender phone number from the standard Meta payload
    let text = "";
    let senderPhone = "";
    let messageId = "";
    let senderName = "";

    try {
      const entry = body.entry?.[0];
      const change = entry?.changes?.[0];
      const value = change?.value;
      const message = value?.messages?.[0];
      const contact = value?.contacts?.[0];

      if (message) {
        messageId = message.id || "";
        senderPhone = message.from || ""; // e.g., "15550250000"
        senderName = contact?.profile?.name || "WhatsApp User";

        if (message.type === "text") {
          text = message.text?.body || "";
        }
      }
    } catch (e) {
      console.error("Failed to extract message details from nested payload structure:", e);
    }

    // Fallbacks if payload is flat/simplified (useful for playground testing!)
    if (!text && body.text) {
      text = body.text;
    }
    if (!senderPhone && body.from) {
      senderPhone = body.from;
    }
    if (!senderName && body.senderName) {
      senderName = body.senderName;
    }

    if (!text) {
      return NextResponse.json({ success: false, message: "No text found in message payload" }, { status: 200 });
    }

    const cleanedText = text.trim();
    const normalizedPhone = senderPhone.replace(/\D/g, ""); // strip non-digits

    // 2. CHECK FOR WHATSAPP CANCELLATION COMMAND
    if (cleanedText.toUpperCase() === "CANCEL") {
      console.log(`Received CANCEL command from phone: ${normalizedPhone}`);
      
      // Look up user by phone number
      let user = null;
      if (normalizedPhone) {
        const users = await (sqlClient as any)(
          `SELECT id, email, name FROM "user" WHERE REPLACE(REPLACE(phone, '+', ''), ' ', '') = $1 LIMIT 1`,
          [normalizedPhone]
        );
        if (users && users.length > 0) {
          user = users[0];
        }
      }

      if (user) {
        // Formulate a secure cancellation link
        const cancelLink = `${process.env.BETTER_AUTH_URL || "http://localhost:4321"}/dashboard?cancel_session=true&email=${encodeURIComponent(user.email)}`;
        
        // Return structured webhook confirmation indicating cancellation flow triggered
        return NextResponse.json({
          success: true,
          action: "cancel_subscription",
          userId: user.id,
          userEmail: user.email,
          replyMessage: `We received your CANCEL request. Click here to confirm your cancellation in exactly 2 clicks: ${cancelLink}`,
          parsedLog: {
            text: cleanedText,
            from: senderPhone,
            messageId
          }
        });
      } else {
        return NextResponse.json({
          success: true,
          action: "cancel_subscription_failed",
          replyMessage: "We received your CANCEL request, but your phone number is not linked to an active Deducto account. Please log in to your Deducto dashboard and add this phone number under Profile Settings.",
          parsedLog: {
            text: cleanedText,
            from: senderPhone,
            messageId
          }
        });
      }
    }

    // 3. PARSE EXPENSE CONVERSATIONAL LOG USING LLM
    const parsedExpense = await parseConversationalExpense(cleanedText, new Date());
    
    // 4. PERSIST TO DB IF USER IS REGISTERED
    let user = null;
    let loggedExpenseId = null;

    if (normalizedPhone) {
      // Look up user by phone number (strip spaces/plus to match)
      const users = await (sqlClient as any)(
        `SELECT id, email, name FROM "user" WHERE REPLACE(REPLACE(phone, '+', ''), ' ', '') = $1 LIMIT 1`,
        [normalizedPhone]
      );
      if (users && users.length > 0) {
        user = users[0];
      }
    }

    if (user && parsedExpense.amount > 0) {
      // Log expense in the database under this user
      const expenseId = crypto.randomUUID();
      await (sqlClient as any)(
        `INSERT INTO expenses (id, amount, category, note, date, "userId", "createdAt") 
         VALUES ($1, $2, $3, $4, $5, $6, NOW())`,
        [
          expenseId,
          parsedExpense.amount,
          parsedExpense.category,
          parsedExpense.note,
          parsedExpense.date,
          user.id
        ]
      );
      loggedExpenseId = expenseId;
      console.log(`Saved WhatsApp expense ${expenseId} for user ${user.email}`);
    }

    // 5. SEND WEBHOOK RESPONSE
    // In standard WhatsApp Cloud API webhooks, we return a 200 OK to acknowledge receipt, 
    // and our response payload contains metadata about the operation.
    const replyMessage = user
      ? `✅ Logged $${parsedExpense.amount.toFixed(2)} under ${parsedExpense.category}: "${parsedExpense.note}" on ${parsedExpense.date}. View it here: ${process.env.BETTER_AUTH_URL || "http://localhost:4321"}/dashboard`
      : `⚠️ Parsed $${parsedExpense.amount.toFixed(2)} under ${parsedExpense.category}: "${parsedExpense.note}" on ${parsedExpense.date}. To save this automatically, link your phone number (${senderPhone}) on your Deducto dashboard.`;

    return NextResponse.json({
      success: true,
      action: "log_expense",
      userId: user?.id || null,
      userEmail: user?.email || null,
      expenseId: loggedExpenseId,
      parsedResult: parsedExpense,
      replyMessage,
      parsedLog: {
        text: cleanedText,
        from: senderPhone,
        messageId,
        senderName
      }
    }, { status: 200 });

  } catch (error: any) {
    console.error("Error in WhatsApp webhook processing:", error);
    return NextResponse.json({ success: false, error: error.message || "Failed to process webhook" }, { status: 500 });
  }
}
