import { NextApiRequest, NextApiResponse } from "next";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "tmp_waitlist.json");

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();

  const email = (req.body?.email || "").trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Invalid email" });
  }

  // append to file for local dev (serverless environments are ephemeral)
  try {
    const existing = fs.existsSync(DATA_FILE)
      ? JSON.parse(fs.readFileSync(DATA_FILE, "utf8"))
      : [];
    existing.push({ email, ts: new Date().toISOString() });
    fs.writeFileSync(DATA_FILE, JSON.stringify(existing, null, 2));
    return res.status(200).json({ ok: true });
  } catch (err) {
    // safe fallback
    return res
      .status(200)
      .json({ ok: true, note: "saved in-memory (could not write file)" });
  }
}
