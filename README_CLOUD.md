# CRM Ufficio Tecnico — iis-antonio-scarpa — Cloud Ready (Vercel + Render + Neon)

Questa cartella è pronta per essere messa **online**. Ti bastano due azioni:
1) **Deploy API** (Render) — un form con 3 campi da incollare
2) **Deploy Web** (Vercel) — un form con 1 campo da incollare

## Cosa ti serve creare (gratuito)
- Account **Neon.tech** (Postgres gestito) → per il Database
- Account **Render.com** → per l'API
- Account **Vercel.com** → per il sito web

### 0) Crea il Database (Neon)
1. vai su https://neon.tech e crea un progetto Postgres
2. copia la **connection string** (formato `postgresql://...`)

### 1) Deploy API (Render)
1. vai su https://dashboard.render.com → "New" → "Web Service"
2. Scegli **"Build and deploy from a Git repository"** → collega il repo che creerai con questi file, oppure usa **"Public Git repo URL"** se lo pubblichi.
3. Imposta:
   - **Name**: `iis-antonio-scarpa-api`
   - **Root directory**: `apps/api`
   - **Build Command**: `pnpm install && pnpm -r prisma:generate`
   - **Start Command**: `pnpm dev:api`
4. Env vars (Environment → Add):
   - `DATABASE_URL` = `postgresql://...` (da Neon)
   - `APP_BASE_URL` = `https://iis-antonio-scarpa.vercel.app` (provvisorio, cambierai dopo il deploy web)
5. Deploy. Render ti darà un URL tipo `https://iis-antonio-scarpa-api.onrender.com`

> Dopo il primo deploy **esegui le migrazioni** dal tuo PC:
```bash
# sulla tua macchina (dove hai il progetto)
DATABASE_URL="postgresql://...neon" pnpm -r prisma:generate
DATABASE_URL="postgresql://...neon" pnpm -r prisma:migrate deploy
```

### 2) Deploy Web (Vercel)
1. vai su https://vercel.com → "New Project" → importa il repo → root: `apps/web`
2. Variabili ambiente su Vercel:
   - `NEXT_PUBLIC_API_BASE` = `https://iis-antonio-scarpa-api.onrender.com`  (o il dominio Render se personalizzato)
3. Deploy → otterrai `https://iis-antonio-scarpa.vercel.app`

FINE: Apri l'URL da smartphone e PC.


## Note
- Il codice è lo stesso dell’MVP: ticket, magazzino, comodati, chiavi, ordini base.
- Per SMTP reale usa SendGrid o SMTP aziendale (variabili env sull’API: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`).

