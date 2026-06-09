import { betterAuth } from "better-auth";
import { Pool } from "pg";
import { sendEmail } from "./email";

export const auth = process.env.DATABASE_URL
  ? betterAuth({
      database: new Pool({ connectionString: process.env.DATABASE_URL }),
      emailAndPassword: {
        enabled: true,
        requireEmailVerification: true,
      },
      emailVerification: {
        sendOnSignUp: true,
        sendVerificationEmail: async ({ user, url, token }) => {
          const verifyLink = url;
          const htmlContent = `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px; background-color: #ffffff; color: #1e293b;">
              <h2 style="color: #0f172a; margin-bottom: 16px;">Welcome to Deducto!</h2>
              <p style="font-size: 16px; line-height: 1.5; color: #475569; margin-bottom: 24px;">
                Thanks for signing up for Deducto, the dead-simple personal expense tracker. 
                Before accessing your private dashboard, please verify your email address by clicking the button below.
              </p>
              <div style="text-align: center; margin-bottom: 24px;">
                <a href="${verifyLink}" style="display: inline-block; background-color: #22d3ee; color: #090d16; font-weight: bold; text-decoration: none; padding: 12px 24px; border-radius: 6px; font-size: 16px;">
                  Verify Email Address
                </a>
              </div>
              <p style="font-size: 14px; color: #64748b;">
                If you didn't create an account, you can safely ignore this email.
              </p>
              <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
              <p style="font-size: 12px; color: #94a3b8; text-align: center;">
                Deducto — Creative Sole Proprietors Tax Expense Tracker
              </p>
            </div>
          `;
          
          await sendEmail({
            to: user.email,
            subject: "Verify your email address - Deducto",
            html: htmlContent,
          });
        },
      },
      secret: process.env.BETTER_AUTH_SECRET || "fallback-secret-for-build",
      baseURL: process.env.BETTER_AUTH_URL,
    })
  : (null as any);
