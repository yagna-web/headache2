// api/subscribe.js
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { email } = req.body;

  const response = await fetch("https://YOUR_PROJECT_URL.supabase.co/rest/v1/subscribers", {
    method: "POST",
    headers: {
      apikey: "YOUR_ANON_KEY",
      Authorization: `Bearer YOUR_ANON_KEY`,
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
