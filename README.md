# SOVEREIGN DIGITAL IMPERIUM

## The Mother Folder | Autonomous AI Business Empire

**Owner**: GYS (The Sovereign Orchestrator)  
**Status**: PHASE 3 READY  
**Target**: $500 Liquidity dalam 30 hari, lalu Scale ke Infinity  
**Version**: 3.0.0 (Digital Imperium Edition)  
**Last Updated**: 2026-03-11

---

## Apa Ini?

**Sovereign Digital Imperium** adalah "Ibu Folder" (Mother Folder / Monorepo) yang menyatukan seluruh ekosistem Sovereign Predator Suite menjadi satu organisme utuh: **"Satu Otak, Banyak Tangan"**.

Repository ini berisi:
1. **Working App** - Hono v4 web application (Landing Page + Dashboard + Scout Agent)
2. **72+ Dokumen Strategis** - Seluruh dokumentasi visi, arsitektur, strategi, dan eksekusi
3. **Database Schema** - Migration files untuk Supabase/D1
4. **AI Agents** - Scout Agent (lead hunter + AI scoring)

---

## URLs

| Service | URL |
|:---|:---|
| **Production** | https://sovereign-predator-suite.pages.dev |
| **GitHub** | https://github.com/Estes786/Svereign-dgital-imperium |
| **Old Repo** | https://github.com/Estes786/Svereign-predtor-suite |

---

## Architecture: The 4-Layer Stack

```
LAYER 4: WEB 5 IDENTITY (DIDs + DWNs) - Kedaulatan Data
LAYER 3: WEB 4 AI AGENTS (CrewAI + Orchestrator) - Otak Otonom
LAYER 2: WEB 3 ECONOMY ($HYPHA Token + Staking) - Mesin Ekonomi
LAYER 1: WEB 2.5 BRIDGE (Hono + Cloudflare + Supabase) - Pintu Masuk <-- WE ARE HERE
```

## Tech Stack

| Komponen | Teknologi | Fungsi |
|:---|:---|:---|
| **Framework** | Hono v4 | Ultra-fast API di Edge |
| **Runtime** | Cloudflare Workers | Edge Computing |
| **AI Brain** | Groq (Llama-3.3-70b) | LLM untuk scoring & copywriting |
| **Database** | Supabase (PostgreSQL) | Real-time data |
| **Maps Data** | SerpAPI | Google Maps scraping |
| **Frontend** | Tailwind CSS + Vanilla JS | Mobile-first UI |
| **Deployment** | Cloudflare Pages | Auto-deploy |
| **Communication** | WhatsApp Deeplink | CRM outreach |

---

## Project Structure (The Mother Folder)

```
sovereign-digital-imperium/
|
|-- README.md                              # File ini
|-- MASTER_CONSOLIDATED_DOCUMENT.md        # SEMUA dokumen jadi satu
|
|-- src/                                   # APPLICATION CODE
|   |-- index.tsx                          # Main Hono app (15+ API routes)
|   |-- pages/
|   |   |-- landing.ts                     # Landing page (Obsidian + Gold + Neon)
|   |   |-- dashboard.ts                   # 4-tab Dashboard (Predator/Leads/Builder/Treasury)
|   |-- agents/
|   |   |-- scout.ts                       # Scout Agent (Google Maps + AI Scoring)
|   |-- utils/
|
|-- migrations/
|   |-- 0001_initial_schema.sql            # Database schema (6 tables)
|
|-- public/static/                         # Static assets
|
|-- docs/                                  # DOCUMENTATION (72+ files)
|   |-- 01-vision/                         # Visi & 4-Layer Architecture (3 docs)
|   |-- 02-product/                        # PRD, BRD, FSD (3 docs)
|   |-- 03-architecture/                   # Arsitektur teknis (11 docs)
|   |-- 04-design/                         # UI/UX & Design System (5 docs)
|   |-- 05-strategy/                       # Strategi bisnis & marketing (8 docs)
|   |-- 06-execution/                      # Protokol eksekusi & checklist (11 docs)
|   |-- 07-learning-blueprints/            # Claude API course blueprints (14 docs)
|   |-- 08-conversation-logs/              # Log percakapan AI (5 docs)
|   |-- 09-eco-green/                      # Eco-Barber & Green initiative
|   |-- 10-vps-setup/                      # VPS 2GB RAM optimization
|   |-- 11-omni-presence/                  # Omni-channel social predator
|   |-- 12-session-handoffs/               # Phase handoff reports
|
|-- ecosystem.config.cjs                   # PM2 config
|-- wrangler.jsonc                         # Cloudflare config
|-- package.json                           # Dependencies
|-- tsconfig.json                          # TypeScript config
|-- vite.config.ts                         # Vite build config
```

---

## API Endpoints (15+ routes)

| Method | Path | Description |
|:---|:---|:---|
| GET | `/` | Landing page |
| GET | `/dashboard` | 4-tab Dashboard |
| GET | `/api/health` | Health check (v3.0.0) |
| GET | `/api/stats` | Stats overview |
| GET | `/api/stats/dashboard` | Dashboard aggregated stats |
| GET | `/api/scout/search?area=X&category=X` | **Scout Agent - Hunt leads** |
| GET | `/api/scout/status` | Scout agent status |
| POST | `/api/scout/score` | Score single business with AI |
| GET | `/api/leads` | Leads list (filterable) |
| GET | `/api/leads/:id` | Lead detail |
| POST | `/api/leads` | Create lead |
| GET | `/api/messages/:leadId` | Messages per lead |
| GET | `/api/demos` | Demo websites |
| GET | `/api/agent-logs` | Agent activity logs |
| GET | `/api/transactions` | Transaction list |
| GET | `/api/treasury/stats` | Treasury + profit split |

---

## 5 Predator Agents

| Agent | Status | Function |
|:---|:---|:---|
| **Scout** (The Hunter) | ACTIVE | Cari leads via Google Maps + AI Scoring |
| **Closer** (Devil Hunter) | Phase 4 | Generate pesan WA personal |
| **Architect** (Ghost Builder) | Phase 4 | Generate demo website < 60 detik |
| **Harvester** (Revenue Engine) | Phase 6 | Kumpulkan profit otomatis |
| **Orchestrator** (Master Brain) | Phase 7 | Koordinasi semua agen |

---

## Design System (Vibe Code)

| Element | Value | Meaning |
|:---|:---|:---|
| **Background** | #050505 (Obsidian Black) | Fokus, Mewah, Rahasia |
| **Accent** | #FFD700 (Gold) | Kekuasaan, Kedaulatan |
| **Active Status** | #00FF00 (Neon Green) | Sistem berjalan otonom |
| **Typography** | Montserrat Bold + Inter | Modern, Bersih, Profesional |
| **Style** | Glassmorphism | Futuristic, Transparent |

---

## Development Phases

| Phase | Name | Status | Description |
|:---|:---|:---|:---|
| 1 | Foundation | COMPLETE | Project setup, Landing page, basic Dashboard |
| 2 | Dashboard UI | COMPLETE | Full 4-tab dashboard, 13+ API routes |
| 3 | Scout Agent | COMPLETE | Google Maps search + AI lead scoring |
| 4 | Closer Agent | PENDING | WhatsApp Devil Hunter messaging |
| 5 | Architect Agent | PENDING | Auto-generate & deploy demo websites |
| 6 | Harvester Agent | PENDING | Supabase integration + payment |
| 7 | Orchestrator | PENDING | CrewAI full autonomous workflow |
| 8 | Sovereign | PENDING | Web3/4/5 activation |

---

## Quick Start

```bash
# Clone
git clone https://github.com/Estes786/Svereign-dgital-imperium.git
cd Svereign-dgital-imperium

# Install
npm install

# Create .dev.vars with your keys
echo "GROQ_API_KEY=your-key" > .dev.vars
echo "SERPAPI_KEY=your-key" >> .dev.vars

# Build & Run
npm run build
npx wrangler pages dev dist --ip 0.0.0.0 --port 3000

# Visit: http://localhost:3000
```

---

## Financial Target

| Phase | Target | Timeline |
|:---|:---|:---|
| **Seed** | $0 - $500 | Day 1-30 |
| **Sprout** | $500 - $5,000 | Month 2-3 |
| **Predator** | $5,000 - $50,000 | Month 4-6 |
| **Sovereign** | $50,000+ | Month 7+ |

---

## Database Schema

6 tables: `leads`, `messages`, `demo_websites`, `transactions`, `agent_logs`, `system_config`

See `migrations/0001_initial_schema.sql` for full schema.

---

*Sovereign Digital Imperium v3.0 | "Satu Otak, Banyak Tangan. Zero Mercy."*  
*By: GYS (The Sovereign Orchestrator) + AI Agents*
