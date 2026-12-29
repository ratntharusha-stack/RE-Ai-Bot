// Starter moderation placeholder. Add a carefully reviewed list before enabling moderation.
// This flags messages for admin review; it does NOT delete WhatsApp messages.
const blockedTerms = ["[example_bad_word]"];

export function moderateText(message) {
  const text = String(message || "").toLowerCase();
  const matched = blockedTerms.some(term => term && term !== "[example_bad_word]" && text.includes(term));
  return { flagged: matched };
}
