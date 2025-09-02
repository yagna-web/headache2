// api/subscribe.js
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { email } = req.body;

  const response = await fetch("https://hubigcpxujjfejtzmnnw.supabase.co", {
    method: "POST",
    headers: {
      apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh1YmlnY3B4dWpqZmVqdHptbm53Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY4MTM3MTAsImV4cCI6MjA3MjM4OTcxMH0.XsYp4L80Ucy5TV3k7dSVXk3SaQM1okKSnM5CIPQxqig",
      Authorization: `Bearer ${process.env.SUPABASE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal"
    },
    body: JSON.stringify({ email })
  });

  if (response.ok) {
    res.status(200).json({ success: true });
  } else {
    const error = await response.text();
    res.status(400).json({ success: false, error });
  }
}

