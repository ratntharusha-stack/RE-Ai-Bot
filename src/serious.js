const seriousPhrases = [
  "ඇත්තටම", "සිරාවටම", "serious", "seriously", "නිවැරදිව කියන්න",
  "විහිළු නැතුව", "විහිළු නැතිව", "ගැඹුරින් පැහැදිලි කරන්න",
  "real answer", "truth", "සත්‍යය කියන්න"
];

export function detectMode(message) {
  const text = String(message || "").toLowerCase();
  return seriousPhrases.some(phrase => text.includes(phrase)) ? "serious" : "funny";
}
