import { detectMode } from "./serious.js";
import { moderateText } from "./moderation.js";
import { getCommandReply } from "./commands.js";
import { askAI } from "./ai.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return Response.json({
        bot: "RE AI BOT",
        status: "Online",
        ai: "OpenRouter"
      });
    }

    if (url.pathname === "/health") {
      return Response.json({ ok: true });
    }

    if (request.method === "POST" &&
        url.pathname === "/test-message") {

      const body = await request.json();
      const message = String(body.message || "").trim();

      if (!message) {
        return Response.json({ error: "Message required" }, { status: 400 });
      }

      if (moderateText(message).flagged) {
        return Response.json({
          mode: "moderation",
          reply: "කරුණාකර ගෞරවයෙන් කතා කරමු."
        });
      }

      const command = getCommandReply(message);

      if (command) {
        return Response.json({
          mode: "command",
          reply: command
        });
      }

      const mode = detectMode(message);
      const reply = await askAI(message, env, mode);

      return Response.json({ mode, reply });
    }

    return Response.json({ error: "Not found" }, { status: 404 });
  }
};
