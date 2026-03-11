import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { getLandingPage } from './pages/landing'
import { getDashboardPage } from './pages/dashboard'
import { scoutWorkflow, getScoutStatus, searchBusinesses, scoreLeadWithAI } from './agents/scout'

type Bindings = {
  GROQ_API_KEY?: string;
  SERPAPI_KEY?: string;
  SUPABASE_URL?: string;
  SUPABASE_ANON_KEY?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
}

const app = new Hono<{ Bindings: Bindings }>()

// CORS for API
app.use('/api/*', cors())

// ============================================================
// PAGE ROUTES
// ============================================================

// Landing Page
app.get('/', (c) => {
  return c.html(getLandingPage())
})

// Dashboard
app.get('/dashboard', (c) => {
  return c.html(getDashboardPage())
})

// ============================================================
// API ROUTES - System
// ============================================================

// Health Check
app.get('/api/health', (c) => {
  return c.json({
    status: 'operational',
    version: '3.0.0',
    phase: 'Digital Imperium',
    project: 'Sovereign Predator Suite',
    agents: {
      scout: getScoutStatus(),
      closer: 'standby',
      architect: 'standby',
      harvester: 'standby'
    },
    timestamp: new Date().toISOString()
  })
})

// Stats
app.get('/api/stats', (c) => {
  return c.json({
    total_leads: 0,
    hot_leads: 0,
    contacted: 0,
    closed: 0,
    revenue_idr: 0,
    revenue_usd: 0,
    target_usd: 500,
    progress_pct: 0,
    demos_deployed: 0,
    messages_sent: 0,
    agents_active: 1
  })
})

// Dashboard Stats (aggregated)
app.get('/api/stats/dashboard', (c) => {
  return c.json({
    leads: { total: 0, hot: 0, warm: 0, cold: 0 },
    revenue: { total_idr: 0, total_usd: 0, today_idr: 0 },
    agents: {
      scout: { status: getScoutStatus(), hunts_today: 0 },
      closer: { status: 'standby', messages_today: 0 },
      architect: { status: 'standby', deploys_today: 0 },
      harvester: { status: 'standby', revenue_today: 0 }
    },
    liquidity: { current: 0, target: 500, progress_pct: 0 }
  })
})

// ============================================================
// API ROUTES - Scout Agent
// ============================================================

// Scout Search (the main hunt)
app.get('/api/scout/search', async (c) => {
  const area = c.req.query('area') || 'jakarta selatan'
  const category = c.req.query('category') || 'barber'
  const limit = parseInt(c.req.query('limit') || '10')

  try {
    const leads = await scoutWorkflow(area, category, limit, {
      SERPAPI_KEY: c.env?.SERPAPI_KEY,
      GROQ_API_KEY: c.env?.GROQ_API_KEY
    })

    return c.json({
      success: true,
      area,
      category,
      total: leads.length,
      leads,
      timestamp: new Date().toISOString()
    })
  } catch (error: any) {
    return c.json({
      success: false,
      error: error.message || 'Scout search failed',
      leads: []
    }, 500)
  }
})

// Scout Status
app.get('/api/scout/status', (c) => {
  return c.json({
    agent: 'scout',
    status: getScoutStatus(),
    capabilities: ['google_maps_search', 'ai_scoring', 'digital_gap_analysis'],
    api_keys: {
      serpapi: c.env?.SERPAPI_KEY ? 'configured' : 'not_configured (using demo data)',
      groq: c.env?.GROQ_API_KEY ? 'configured' : 'not_configured (using heuristic scoring)'
    }
  })
})

// Score a single business
app.post('/api/scout/score', async (c) => {
  try {
    const body = await c.req.json()
    const business = body.business

    if (!business) {
      return c.json({ error: 'Missing business data' }, 400)
    }

    const score = await scoreLeadWithAI(business, c.env?.GROQ_API_KEY)
    return c.json({ success: true, ...score })
  } catch (error: any) {
    return c.json({ error: error.message }, 500)
  }
})

// ============================================================
// API ROUTES - Leads
// ============================================================

app.get('/api/leads', (c) => {
  const status = c.req.query('status')
  const category = c.req.query('category')
  const search = c.req.query('search')
  const minScore = parseInt(c.req.query('min_score') || '0')

  // Placeholder - will connect to Supabase in Phase 6
  return c.json({
    leads: [],
    total: 0,
    filters: { status, category, search, min_score: minScore }
  })
})

app.get('/api/leads/:id', (c) => {
  const id = c.req.param('id')
  return c.json({ error: 'Lead not found', id }, 404)
})

app.post('/api/leads', async (c) => {
  try {
    const body = await c.req.json()
    return c.json({ 
      success: true, 
      message: 'Lead created (Phase 6: Supabase integration)',
      lead: body 
    })
  } catch (error: any) {
    return c.json({ error: error.message }, 400)
  }
})

// ============================================================
// API ROUTES - Messages
// ============================================================

app.get('/api/messages/:leadId', (c) => {
  const leadId = c.req.param('leadId')
  return c.json({ messages: [], lead_id: leadId })
})

// ============================================================
// API ROUTES - Demos
// ============================================================

app.get('/api/demos', (c) => {
  return c.json({ demos: [], total: 0 })
})

// ============================================================
// API ROUTES - Agent Logs
// ============================================================

app.get('/api/agent-logs', (c) => {
  return c.json({
    logs: [
      {
        agent: 'system',
        action: 'boot',
        message: 'Sovereign Predator Suite v3.0 initialized',
        timestamp: new Date().toISOString()
      }
    ]
  })
})

// ============================================================
// API ROUTES - Transactions & Treasury
// ============================================================

app.get('/api/transactions', (c) => {
  return c.json({
    transactions: [],
    summary: { total_idr: 0, total_usd: 0, count: 0 }
  })
})

app.get('/api/treasury/stats', (c) => {
  return c.json({
    total_revenue_idr: 0,
    total_revenue_usd: 0,
    liquidity_target: 500,
    liquidity_current: 0,
    profit_split: {
      operational: { pct: 30, amount: 0 },
      growth: { pct: 20, amount: 0 },
      liquidity: { pct: 30, amount: 0 },
      sovereign: { pct: 20, amount: 0 }
    },
    chart_data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      values: [0, 0, 0, 0, 0, 0, 0]
    }
  })
})

export default app
