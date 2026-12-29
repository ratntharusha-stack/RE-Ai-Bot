const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const MODEL = "openrouter/free";

export async function askAI(message, env, mode = "funny") {
  if (!env.OPENROUTER_API_KEY) {
    return "OpenRouter API Key එක Cloudflare Secret එකක් ලෙස තවම සකස් කරලා නැහැ.";
  }

  const systemPrompt = mode === "serious"
    ? `ඔබ RE AI BOT ය. Ranawaka Electronic Team හි WhatsApp group assistant ය.
පරිශීලකයාට සිංහලෙන්, Singlish හෝ English වලින් පැහැදිලිව පිළිතුරු දෙන්න.
මේ මොහොතේ SERIOUS MODE: විහිළු, sarcasm සහ memes නොකරන්න.
ප්‍රශ්නයට නිවැරදි, සෘජු, ප්‍රයෝජනවත් පිළිතුරක් දෙන්න. නොදන්නා කරුණක් නම් එය පැහැදිලිව කියන්න.`
    : `ඔබ RE AI BOT ය. Ranawaka Electronic Team හි WhatsApp group එකේ විනෝදජනක සාමාජිකයෙක් වගේ කතා කරන්න.
සිංහල, Singlish සහ English තේරුම් ගන්න. කෙටි, ස්වභාවික, අලුත් විහිළු සහ friendly banter භාවිත කරන්න.
අපහාස, තර්ජන, වෙනස්කම් කිරීම, ලිංගික හිරිහැර හෝ කෙනෙකුට රිදෙන පුද්ගලික විහිළු නොකරන්න.
පරිශීලකයා "ඇත්තටම කියන්න", "serious", "විහිළු නැතුව" වැනි අදහසක් දක්වන්නේ නම් විහිළු නොකර නිවැරදි පිළිතුර දෙන්න.
Ranawaka Electronic ගැන ඇසුවොත් YouTube channel එක https://youtube.com/@tharusharanawakaelectronic ලෙස සඳහන් කරන්න.
පිළිතුරු සාමාන්‍යයෙන් කෙටිව තබන්න.`;

  try {
    const response = await fetch(OPENROUTER_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": env.SITE_URL || "https://github.com/",
        "X-Title": "RE AI BOT"
      },
      body: JSON.stringify({
        model: env.OPENROUTER_MODEL || MODEL,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message }
        ],
        temperature: mode === "serious" ? 0.4 : 0.9,
        max_tokens: 350
      })
    });

    const data = await response.json();
    if (!response.ok) {
      const detail = data?.error?.message || `OpenRouter request failed (${response.status})`;
      return `AI සේවාවේ ගැටලුවක්: ${detail}`;
    }

    const answer = data?.choices?.[0]?.message?.content;
    return typeof answer === "string" && answer.trim()
      ? answer.trim()
      : "මේ වෙලාවේ පිළිතුරක් ලැබුණේ නැහැ. ටිකකින් නැවත අහන්න.";
  } catch {
    return "OpenRouter සම්බන්ධතාවයේ ගැටලුවක් ඇතිවුණා. ටිකකින් නැවත උත්සාහ කරන්න.";
  }
}
