// Salvataggio dei dati della dashboard Novamec su Vercel Blob.
// GET  /api/dati  -> restituisce { cfg, dati } oppure null se non c'è ancora nulla
// PUT  /api/dati  -> salva { cfg, dati }
import { put, head } from "@vercel/blob";

const PATH = "novamec/dashboard-v2.json";

export default async function handler(req, res) {
  try {
    if (req.method === "GET") {
      try {
        const info = await head(PATH);
        const r = await fetch(info.url, { cache: "no-store" });
        return res.status(200).json(await r.json());
      } catch (e) {
        return res.status(200).json(null);
      }
    }
    if (req.method === "PUT") {
      const corpo = typeof req.body === "string" ? req.body : JSON.stringify(req.body);
      await put(PATH, corpo, {
        access: "public",
        contentType: "application/json",
        addRandomSuffix: false,
        allowOverwrite: true
      });
      return res.status(200).json({ ok: true });
    }
    return res.status(405).json({ error: "Metodo non consentito" });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
}
