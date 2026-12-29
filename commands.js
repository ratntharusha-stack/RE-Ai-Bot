export function getCommandReply(message) {
  const command = String(message || "").trim().toLowerCase();

  if (command === "/help") {
    return "🤖 RE AI BOT Commands: /help, /channel, /rules, /about";
  }
  if (command === "/channel") {
    return "📺 Ranawaka Electronic YouTube Channel: https://youtube.com/@tharusharanawakaelectronic";
  }
  if (command === "/rules") {
    return "📌 Group නීති: ගෞරවයෙන් කතා කරන්න, spam නොකරන්න, අන් අයට කරදර නොකරන්න.";
  }
  if (command === "/about") {
    return "🤖 RE AI BOT – Ranawaka Electronic Team හි AI group assistant project එක.";
  }

  return null;
}
