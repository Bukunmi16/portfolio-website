import { PROFILE } from "@/data/profile";

// Set VITE_CONTACT_ENDPOINT in your .env to a form service URL (e.g. https://formspree.io/f/xxxx)
// or to your own API route. Without it, the form falls back to opening the visitor's email app.
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;

export async function sendMessage(data) {
  if (!ENDPOINT) {
    const to = PROFILE.social.email.replace("mailto:", "");
    const subject = encodeURIComponent(`[${data.type}] Message from ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    return { fallback: true };
  }

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
  return { fallback: false };
}