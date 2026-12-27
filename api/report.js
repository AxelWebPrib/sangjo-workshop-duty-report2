// Vercel Serverless Function: /api/report
// Set DISCORD_WEBHOOK_URL di Project Settings > Environment Variables.
// Jangan pernah menaruh URL webhook Discord di file Lua atau repository publik.

const allowedFields = [
  "ucp",
  "ic_name",
  "start_time",
  "end_time",
  "duration",
  "duration_seconds",
  "note",
];

function clean(value, max = 500) {
  return String(value ?? "").trim().slice(0, max);
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const webhook = process.env.DISCORD_WEBHOOK_URL;
  const expectedKey = process.env.REPORT_API_KEY;
  if (!webhook || !expectedKey) {
    return res.status(500).json({ ok: false, error: "Webhook belum dikonfigurasi" });
  }

  const suppliedKey = req.headers["x-report-key"];
  if (!suppliedKey || suppliedKey !== expectedKey) {
    return res.status(401).json({ ok: false, error: "Unauthorized" });
  }

  const body = req.body || {};
  const ucp = clean(body.ucp, 64);
  const icName = clean(body.ic_name, 64);
  const start = clean(body.start_time, 40);
  const end = clean(body.end_time, 40);
  const duration = clean(body.duration, 32);
  const note = clean(body.note, 500);

  if (!ucp || !icName || !start || !end || !duration) {
    return res.status(400).json({ ok: false, error: "Data laporan belum lengkap" });
  }

  const embed = {
    title: "🔧 WORKSHOP DUTY REPORT",
    color: 0x2878d0,
    fields: [
      { name: "Nama UCP", value: ucp, inline: true },
      { name: "Nama IC", value: icName, inline: true },
      { name: "Mulai Duty", value: start, inline: false },
      { name: "Selesai Duty", value: end, inline: false },
      { name: "Durasi", value: duration, inline: true },
      { name: "Catatan", value: note || "-", inline: false },
    ],
    footer: { text: "SANGJO WORKSHOP • Duty Report System" },
    timestamp: new Date().toISOString(),
  };

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ embeds: [embed] }),
    });

    if (!response.ok) {
      return res.status(502).json({ ok: false, error: "Discord menolak laporan" });
    }

    return res.status(200).json({ ok: true, message: "Laporan terkirim" });
  } catch (error) {
    return res.status(502).json({ ok: false, error: "Gagal menghubungi Discord" });
  }
};
