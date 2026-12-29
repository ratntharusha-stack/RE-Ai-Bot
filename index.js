import { detectMode } from "./serious.js";
import { moderateText } from "./moderation.js";
import { getCommandReply } from "./commands.js";
import { askAI } from "./ai.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/") {
      return json({
        name: "RE AI BOT",
        status: "running",
        ai: "OpenRouter configuration ready",
        whatsapp: "not connected"
      });
    }

    if (request.method === "GET" && url.pathname === "/health") {
      return json({ ok: true, service: "RE AI BOT" });
    }

    if (request.method === "POST" && url.pathname === "/test-message") {
      let body;
      try {
        body = await request.json();
      } catch {
        return json({ error: "Send valid JSON." }, 400);
      }

      const message = String(body.message || "").trim();
      if (!message) return json({ error: "message is required." }, 400);

      const moderation = moderateText(message);
      if (moderation.flagged) {
        return json({
          mode: "moderation",
          flagged: true,
          action: "review_required",
          reply: "කරුණාකර ගෞරවයෙන් කතා කරමු. මේ පණිවිඩය admin කෙනෙකුට පරීක්ෂා කරන්න යොමු කරන්න."
        });
      }

      const commandReply = getCommandReply(message);
      if (commandReply) return json({ mode: "command", reply: commandReply });

      const mode = detectMode(message);
      const reply = await askAI(message, env, mode);
      return json({ mode, reply });
    }

    return json({ error: "Not found" }, 404);
  }
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" }
  });
}
