import "server-only";

/** Envoi d'un e-mail via Resend. Renvoie false si l'envoi n'est pas configuré ou a échoué. */
export async function sendMail(to: string, subject: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key || !to) return false;
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.MAIL_FROM || "Seven Taxi <onboarding@resend.dev>", to: [to], subject, text }),
    });
    return r.ok;
  } catch (e) {
    console.error("Envoi e-mail échoué", e);
    return false;
  }
}

export const mailConfigured = () => !!process.env.RESEND_API_KEY;
