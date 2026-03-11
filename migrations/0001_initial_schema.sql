-- Sovereign Predator Suite - Initial Schema
-- Target: Supabase (PostgreSQL) or Cloudflare D1 (SQLite)
-- Version: 3.0

-- Leads table
CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  business_name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'umkm',
  area TEXT NOT NULL DEFAULT '',
  address TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  rating REAL DEFAULT 0,
  reviews INTEGER DEFAULT 0,
  website TEXT,
  maps_url TEXT,
  thumbnail TEXT,
  ai_score INTEGER DEFAULT 0,
  digital_gap_score INTEGER DEFAULT 0,
  digital_gap_analysis TEXT,
  recommended_approach TEXT,
  status TEXT DEFAULT 'new' CHECK(status IN ('new', 'hot', 'warm', 'cold', 'contacted', 'follow_up', 'closed', 'lost')),
  source TEXT DEFAULT 'scout_agent',
  notes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Messages table (WhatsApp outreach)
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id INTEGER NOT NULL,
  message_text TEXT NOT NULL,
  message_type TEXT DEFAULT 'outreach' CHECK(message_type IN ('outreach', 'follow_up', 'closing', 'support')),
  wa_deeplink TEXT,
  response_status TEXT DEFAULT 'sent' CHECK(response_status IN ('draft', 'sent', 'delivered', 'read', 'replied', 'no_response')),
  sent_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lead_id) REFERENCES leads(id)
);

-- Demo websites table
CREATE TABLE IF NOT EXISTS demo_websites (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id INTEGER,
  template_type TEXT DEFAULT 'barber' CHECK(template_type IN ('barber', 'cafe', 'salon', 'restaurant', 'gym', 'generic')),
  business_name TEXT NOT NULL,
  deploy_url TEXT,
  deploy_provider TEXT DEFAULT 'cloudflare' CHECK(deploy_provider IN ('cloudflare', 'vercel')),
  html_content TEXT,
  status TEXT DEFAULT 'generating' CHECK(status IN ('generating', 'deployed', 'shared', 'accepted', 'expired')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lead_id) REFERENCES leads(id)
);

-- Transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id INTEGER,
  amount_idr INTEGER NOT NULL DEFAULT 0,
  amount_usd REAL DEFAULT 0,
  payment_method TEXT DEFAULT 'transfer' CHECK(payment_method IN ('transfer', 'ewallet', 'qris', 'crypto')),
  payment_status TEXT DEFAULT 'pending' CHECK(payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  service_type TEXT DEFAULT 'website',
  invoice_number TEXT,
  notes TEXT,
  paid_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lead_id) REFERENCES leads(id)
);

-- Agent activity logs
CREATE TABLE IF NOT EXISTS agent_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  agent_type TEXT NOT NULL CHECK(agent_type IN ('scout', 'closer', 'architect', 'harvester', 'orchestrator', 'system')),
  action TEXT NOT NULL,
  input_data TEXT,
  output_data TEXT,
  status TEXT DEFAULT 'success' CHECK(status IN ('started', 'success', 'failed', 'timeout')),
  execution_time_ms INTEGER DEFAULT 0,
  error_message TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- System configuration
CREATE TABLE IF NOT EXISTS system_config (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  description TEXT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_category ON leads(category);
CREATE INDEX IF NOT EXISTS idx_leads_ai_score ON leads(ai_score);
CREATE INDEX IF NOT EXISTS idx_leads_area ON leads(area);
CREATE INDEX IF NOT EXISTS idx_messages_lead_id ON messages(lead_id);
CREATE INDEX IF NOT EXISTS idx_demo_websites_lead_id ON demo_websites(lead_id);
CREATE INDEX IF NOT EXISTS idx_transactions_lead_id ON transactions(lead_id);
CREATE INDEX IF NOT EXISTS idx_transactions_status ON transactions(payment_status);
CREATE INDEX IF NOT EXISTS idx_agent_logs_agent ON agent_logs(agent_type);
CREATE INDEX IF NOT EXISTS idx_agent_logs_created ON agent_logs(created_at);

-- Initial system config
INSERT OR IGNORE INTO system_config (key, value, description) VALUES
  ('version', '3.0.0', 'System version'),
  ('phase', 'digital_imperium', 'Current development phase'),
  ('liquidity_target', '500', 'Target liquidity in USD'),
  ('revenue_total_idr', '0', 'Total revenue in IDR'),
  ('revenue_total_usd', '0', 'Total revenue in USD'),
  ('scout_daily_limit', '50', 'Max scout searches per day'),
  ('groq_model', 'llama-3.3-70b-versatile', 'AI model for scoring');
