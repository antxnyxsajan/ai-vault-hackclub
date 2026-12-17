export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const secret = (process.env.SECRET_PASSWORD || "KERNEL-99").trim().toUpperCase();
  const guess = (req.body.guess || "").trim().toUpperCase();

  return res.status(200).json({ correct: guess === secret });
}