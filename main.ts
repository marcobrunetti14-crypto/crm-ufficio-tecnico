import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
app.use(cors());
app.use(express.json({ limit: "5mb" }));

const prisma = new PrismaClient();

app.get("/health", (_req, res) => res.json({ ok: true }));

app.post("/tickets/ingest/email", async (req, res) => {
  const { to, from, subject, text } = req.body || {};
  const addr = (to || "").toLowerCase();
  const cat =
    addr.includes("comodato") ? "COMODATO_PC" :
    addr.includes("chiavi") ? "CHIAVI" :
    addr.includes("ordini") ? "ORDINI_PREVENTIVI" : "MAGAZZINO";

  const user = await prisma.utente.upsert({
    where: { email: from || "anonimo@example.com" },
    update: {},
    create: { email: from || "anonimo@example.com", nome: (from||'').split('@')[0] || "Anonimo", ruolo: "RICHIEDENTE" }
  });

  const ticket = await prisma.ticket.create({
    data: { categoria: cat, titolo: subject || "(senza oggetto)", descrizione: text || "", richiedenteId: user.id }
  });

  res.json({ ok: true, ticket });
});

app.get("/tickets", async (_req, res) => {
  const items = await prisma.ticket.findMany({ orderBy: { id: "desc" }, take: 50 });
  res.json({ items });
});

app.post("/tickets/:id/chiudi", async (req, res) => {
  const id = Number(req.params.id);
  await prisma.ticket.update({ where: { id }, data: { stato: "CHIUSO", chiusoIl: new Date() } });
  res.json({ ok: true });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`[api] listening on :${PORT}`));
