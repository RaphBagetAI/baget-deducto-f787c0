import { betterAuth } from "better-auth";
import { Pool } from "pg";
import { sendEmail } from "./email";
import { createAuthMiddleware } from "better-auth/api";

export const auth = process.env.DATABASE_URL
  ? betterAuth({
      database: new Pool({ connectionString: process.env.DATABASE_URL }),
      emailAndPassword: {
        enabled: true,
        requireEmailVerification: false, // allow instant access to dashboard and subscription setup
      },
      hooks: {
        after: createAuthMiddleware(async (ctx) => {
          if (ctx.path.startsWith("/sign-up")) {
            const session = ctx.context.newSession;
            if (session && session.user) {
              const userEmail = session.user.email;
              const userName = session.user.name || "there";
              const htmlContent = `
                <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #1e293b; border-radius: 8px; background-color: #0b0f19; color: #f8fafc;">
                  <h2 style="color: #22d3ee; margin-bottom: 16px; font-family: 'Inter', sans-serif;">Welcome to Deducto, ${userName}! 🎉</h2>
                  <p style="font-size: 16px; line-height: 1.5; color: #94a3b8; margin-bottom: 24px;">
                    Your account has been successfully created. Deducto is a dead-simple personal expense tracker for independent creators and freelancers who want a Schedule C spreadsheet alternative.
                  </p>
                  <p style="font-size: 16px; line-height: 1.5; color: #94a3b8; margin-bottom: 24px;">
                    Here is what you can do to get started:
                  </p>
                  <ul style="color: #cbd5e1; font-size: 14px; line-height: 1.6; padding-left: 20px; margin-bottom: 24px;">
                    <li><strong>Subscribe to our $1/month plan:</strong> Access your secure private dashboard with custom categories, progress tracking, and Schedule C mappings.</li>
                    <li><strong>Log Expenses in 10 Seconds:</strong> Quickly key in expenses on your computer or phone.</li>
                    <li><strong>WhatsApp Integration:</strong> Log on-the-go with simple messages like <em>"Figma $15 Software"</em>.</li>
                  </ul>
                  <div style="text-align: center; margin-bottom: 24px;">
                    <a href="${process.env.BETTER_AUTH_URL || "http://localhost:4321"}/dashboard" style="display: inline-block; background-color: #22d3ee; color: #090d16; font-weight: bold; text-decoration: none; padding: 12px 24px; border-radius: 6px; font-size: 16px;">
                      Go to Your Dashboard
                    </a>
                  </div>
                  <p style="font-size: 14px; color: #94a3b8; margin-top: 24px;">
                    We are thrilled to have you onboard! If you have any questions or feedback, just reply directly to this email.
                  </p>
                  <hr style="border: 0; border-top: 1px solid #1e293b; margin: 24px 0;" />
                  <p style="font-size: 12px; color: #64748b; text-align: center;">
                    Deducto — Creative Sole Proprietors Tax Expense Tracker
                  </p>
                </div>
              `;
              try {
                await sendEmail({
                  to: userEmail,
                  subject: "Welcome to Deducto! Account created successfully",
                  html: htmlContent,
                });
                console.log(`Confirmation email sent to ${userEmail}`);
              } catch (err) {
                console.error("Failed to send welcome confirmation email:", err);
              }
            }
          }
        }),
      },
      secret: process.env.BETTER_AUTH_SECRET || "fallback-secret-for-build",
      baseURL: process.env.BETTER_AUTH_URL,
    })
  : (null as any);
