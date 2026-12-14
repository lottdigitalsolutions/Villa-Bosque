// Endpoint Serverless na Vercel: /api/ical
// Busca o calendário iCal oficial do Airbnb da Villa Bosque (evita CORS)
// e retorna todas as datas reservadas/indisponíveis em formato YYYY-MM-DD.

export const AIRBNB_ICAL_URL =
  process.env.AIRBNB_ICAL_URL ||
  "https://www.airbnb.com/calendar/ical/t/0971860d3bab4416a601d8e56ef9d7d5.ics?locale=pt";

export function parseIcalBooked(icsText) {
  const unfolded = String(icsText || "").replace(/\r\n[ \t]/g, "").replace(/\n[ \t]/g, "");
  const events = unfolded.split("BEGIN:VEVENT").slice(1);
  const booked = new Set();

  const parseDate = (block, field) => {
    const re = new RegExp(`^${field}[^:\\r\\n]*:(\\d{4})(\\d{2})(\\d{2})`, "m");
    const m = block.match(re);
    if (!m) return null;
    return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  };

  const toKey = (ms) => {
    const d = new Date(ms);
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, "0");
    const day = String(d.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  const DAY_MS = 86400000;
  for (const raw of events) {
    const block = raw.split("END:VEVENT")[0] || "";
    const startMs = parseDate(block, "DTSTART");
    if (startMs === null) continue;
    const endMs = parseDate(block, "DTEND");
    const limitMs = endMs !== null && endMs > startMs ? endMs : startMs + DAY_MS;
    for (let cur = startMs; cur < limitMs; cur += DAY_MS) {
      booked.add(toKey(cur));
    }
  }

  return Array.from(booked).sort();
}

export default async function handler(req, res) {
  try {
    const upstream = await fetch(AIRBNB_ICAL_URL, {
      headers: {
        "User-Agent": "VillaBosque-CalendarSync/1.0",
        Accept: "text/calendar, text/plain, */*",
      },
    });
    if (!upstream.ok) {
      res.status(502).json({ ok: false, error: `Airbnb iCal retornou HTTP ${upstream.status}` });
      return;
    }
    const text = await upstream.text();
    const booked = parseIcalBooked(text);
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
    res.status(200).json({
      ok: true,
      updatedAt: new Date().toISOString(),
      count: booked.length,
      booked,
    });
  } catch (err) {
    res.status(500).json({ ok: false, error: err?.message || "Erro ao sincronizar iCal" });
  }
}
