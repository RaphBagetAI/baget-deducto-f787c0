export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) {
  const endpoint = process.env.BAGET_EMAIL_ENDPOINT || "https://app.baget.ai/api/platform/v1/email";
  const key = process.env.BAGET_EMAIL_KEY;

  if (!key) {
    console.warn("BAGET_EMAIL_KEY is not set. Simulated email to:", to);
    console.log("Subject:", subject);
    console.log("HTML:", html);
    return;
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${key}`,
      },
      body: JSON.stringify({
        to,
        subject,
        html,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Failed to send email via Baget. Status:", res.status, errText);
    } else {
      console.log(`Email successfully sent to ${to} via Baget.`);
    }
  } catch (error) {
    console.error("Error sending email:", error);
  }
}
