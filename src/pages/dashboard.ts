export function getDashboardPage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Predator Dashboard | Sovereign Suite</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800;900&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Inter', sans-serif; background: #050505; color: #fff; min-height: 100vh; padding-bottom: 80px; }
    h1,h2,h3,h4 { font-family: 'Montserrat', sans-serif; }
    .gold { color: #FFD700; }
    .neon { color: #00FF00; }
    .glass { background: rgba(26,26,26,0.8); backdrop-filter: blur(12px); border: 1px solid rgba(255,215,0,0.15); }
    .glass-dark { background: rgba(10,10,10,0.9); backdrop-filter: blur(12px); border: 1px solid rgba(255,215,0,0.1); }
    .glow-gold { box-shadow: 0 0 20px rgba(255,215,0,0.3); }
    .glow-neon { box-shadow: 0 0 15px rgba(0,255,0,0.3); }
    @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
    @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes scanning { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
    .pulse { animation: pulse 2s infinite; }
    .slide-up { animation: slideUp 0.3s ease-out; }
    .scanning { background: linear-gradient(90deg, transparent 0%, rgba(255,215,0,0.1) 50%, transparent 100%); background-size: 200% 100%; animation: scanning 2s infinite; }
    .tab-content { display: none; }
    .tab-content.active { display: block; }
    .score-badge { width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 14px; }
    .score-high { background: linear-gradient(135deg, #00FF00, #00CC00); color: #000; }
    .score-mid { background: linear-gradient(135deg, #FFD700, #FFA500); color: #000; }
    .score-low { background: linear-gradient(135deg, #FF4444, #CC0000); color: #fff; }
    .bottom-nav { position: fixed; bottom: 0; left: 0; right: 0; z-index: 50; }
    .nav-item { transition: all 0.3s; }
    .nav-item.active { color: #FFD700; }
    .nav-item.active::after { content: ''; display: block; width: 20px; height: 3px; background: #FFD700; margin: 4px auto 0; border-radius: 2px; box-shadow: 0 0 8px rgba(255,215,0,0.5); }
    .lead-card { background: rgba(26,26,26,0.6); border: 1px solid rgba(255,215,0,0.08); border-radius: 16px; padding: 16px; margin-bottom: 12px; transition: all 0.3s; }
    .lead-card:hover { border-color: rgba(255,215,0,0.3); }
    .status-badge { padding: 2px 8px; border-radius: 9999px; font-size: 10px; font-weight: 600; text-transform: uppercase; }
    .hunt-btn { background: linear-gradient(135deg, #00FF00, #00CC00); color: #000; font-weight: 800; padding: 14px 32px; border-radius: 12px; border: none; font-size: 16px; cursor: pointer; width: 100%; text-transform: uppercase; letter-spacing: 2px; transition: all 0.3s; }
    .hunt-btn:hover { box-shadow: 0 0 25px rgba(0,255,0,0.4); transform: scale(1.02); }
    .hunt-btn:disabled { background: #333; color: #666; cursor: not-allowed; box-shadow: none; transform: none; }
    input, select { background: rgba(26,26,26,0.6); border: 1px solid rgba(255,215,0,0.15); color: #fff; border-radius: 10px; padding: 10px 14px; font-size: 14px; width: 100%; outline: none; }
    input:focus, select:focus { border-color: #FFD700; box-shadow: 0 0 10px rgba(255,215,0,0.2); }
    select option { background: #1a1a1a; }
  </style>
</head>
<body>
  <!-- Header -->
  <header class="p-4 flex items-center justify-between sticky top-0 z-40 glass-dark">
    <a href="/" class="flex items-center gap-2 no-underline">
      <div class="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 flex items-center justify-center text-black font-bold text-sm">S</div>
      <span class="gold font-bold text-sm">PREDATOR</span>
    </a>
    <div class="flex items-center gap-3">
      <div class="text-right">
        <div class="text-xs text-gray-500">TARGET</div>
        <div class="gold font-bold text-sm">$500</div>
      </div>
      <div class="flex items-center gap-1">
        <div class="w-2 h-2 rounded-full bg-green-400 pulse"></div>
        <span class="neon text-xs">LIVE</span>
      </div>
    </div>
  </header>

  <!-- Tab Content -->
  <main class="px-4 py-4">
    <!-- TAB 1: PREDATOR (Command Center) -->
    <div id="tab-predator" class="tab-content active slide-up">
      <h2 class="gold text-lg font-bold mb-4">Command Center</h2>
      
      <!-- Quick Stats -->
      <div class="grid grid-cols-2 gap-3 mb-4">
        <div class="glass rounded-xl p-3">
          <div class="text-gray-500 text-xs">LEADS FOUND</div>
          <div class="gold font-bold text-2xl" id="stat-leads">0</div>
        </div>
        <div class="glass rounded-xl p-3">
          <div class="text-gray-500 text-xs">REVENUE</div>
          <div class="neon font-bold text-2xl" id="stat-revenue">Rp 0</div>
        </div>
      </div>

      <!-- Goal Setting -->
      <div class="glass rounded-2xl p-4 mb-4">
        <h3 class="text-sm font-bold mb-3 text-gray-300">TARGET AREA</h3>
        <div class="grid grid-cols-2 gap-3 mb-3">
          <select id="area-select">
            <option value="">Pilih Area</option>
            <option value="jakarta selatan">Jakarta Selatan</option>
            <option value="jakarta pusat">Jakarta Pusat</option>
            <option value="jakarta barat">Jakarta Barat</option>
            <option value="jakarta timur">Jakarta Timur</option>
            <option value="jakarta utara">Jakarta Utara</option>
            <option value="bandung">Bandung</option>
            <option value="surabaya">Surabaya</option>
            <option value="bali">Bali</option>
            <option value="yogyakarta">Yogyakarta</option>
          </select>
          <select id="category-select">
            <option value="">Kategori</option>
            <option value="barber">Barber Shop</option>
            <option value="cafe">Cafe / Coffee</option>
            <option value="salon">Salon</option>
            <option value="restaurant">Restaurant</option>
            <option value="gym">Gym / Fitness</option>
            <option value="laundry">Laundry</option>
            <option value="clinic">Klinik</option>
            <option value="workshop">Bengkel</option>
          </select>
        </div>
        <button class="hunt-btn" id="start-hunt-btn" onclick="startHunt()">
          START HUNTING
        </button>
        <div id="hunt-status" class="mt-3 text-center text-xs text-gray-500 hidden"></div>
      </div>

      <!-- Crew Status -->
      <div class="glass rounded-2xl p-4 mb-4">
        <h3 class="text-sm font-bold mb-3 text-gray-300">PREDATOR CREW</h3>
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span>🎯</span><span class="text-sm">Scout Agent</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 rounded-full bg-green-400 pulse" id="scout-status"></div>
              <span class="neon text-xs" id="scout-text">IDLE</span>
            </div>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span>💀</span><span class="text-sm">Closer Agent</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 rounded-full bg-yellow-400"></div>
              <span class="text-yellow-400 text-xs">STANDBY</span>
            </div>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span>🏗️</span><span class="text-sm">Architect Agent</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 rounded-full bg-yellow-400"></div>
              <span class="text-yellow-400 text-xs">STANDBY</span>
            </div>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span>💰</span><span class="text-sm">Harvester Engine</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 rounded-full bg-yellow-400"></div>
              <span class="text-yellow-400 text-xs">STANDBY</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Liquidity Progress -->
      <div class="glass rounded-2xl p-4">
        <h3 class="text-sm font-bold mb-2 text-gray-300">LIQUIDITY PROGRESS</h3>
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs text-gray-500">$0</span>
          <span class="gold text-xs font-bold" id="progress-amount">$0 / $500</span>
          <span class="text-xs text-gray-500">$500</span>
        </div>
        <div class="w-full bg-gray-800 rounded-full h-3">
          <div class="bg-gradient-to-r from-yellow-400 to-yellow-600 h-3 rounded-full transition-all duration-500" style="width: 0%" id="progress-bar"></div>
        </div>
      </div>
    </div>

    <!-- TAB 2: LEADS -->
    <div id="tab-leads" class="tab-content">
      <div class="flex items-center justify-between mb-4">
        <h2 class="gold text-lg font-bold">Lead Pipeline</h2>
        <span class="text-xs text-gray-500" id="lead-count">0 leads</span>
      </div>
      
      <!-- Search -->
      <div class="mb-4">
        <input type="text" placeholder="Search leads..." id="lead-search" oninput="filterLeads()">
      </div>

      <!-- Filter -->
      <div class="flex gap-2 mb-4 overflow-x-auto pb-2">
        <button class="status-badge bg-yellow-500/20 text-yellow-400 whitespace-nowrap" onclick="filterByStatus('all')">All</button>
        <button class="status-badge bg-green-500/20 text-green-400 whitespace-nowrap" onclick="filterByStatus('hot')">Hot</button>
        <button class="status-badge bg-blue-500/20 text-blue-400 whitespace-nowrap" onclick="filterByStatus('contacted')">Contacted</button>
        <button class="status-badge bg-purple-500/20 text-purple-400 whitespace-nowrap" onclick="filterByStatus('closed')">Closed</button>
      </div>

      <!-- Lead Cards Container -->
      <div id="leads-container">
        <div class="text-center py-12">
          <div class="text-4xl mb-4">🎯</div>
          <div class="text-gray-500 text-sm">No leads yet. Start hunting!</div>
          <div class="text-gray-600 text-xs mt-1">Go to Command Center and hit START HUNTING</div>
        </div>
      </div>
    </div>

    <!-- TAB 3: BUILDER -->
    <div id="tab-builder" class="tab-content">
      <h2 class="gold text-lg font-bold mb-4">Ghost Web Builder</h2>
      
      <!-- Template Selector -->
      <div class="glass rounded-2xl p-4 mb-4">
        <h3 class="text-sm font-bold mb-3 text-gray-300">TEMPLATE</h3>
        <div class="grid grid-cols-3 gap-2 mb-4">
          <div class="glass rounded-lg p-3 text-center cursor-pointer border-2 border-yellow-500/30" onclick="selectTemplate('barber')">
            <div class="text-2xl mb-1">💈</div>
            <div class="text-xs">Barber</div>
          </div>
          <div class="glass rounded-lg p-3 text-center cursor-pointer" onclick="selectTemplate('cafe')">
            <div class="text-2xl mb-1">☕</div>
            <div class="text-xs">Cafe</div>
          </div>
          <div class="glass rounded-lg p-3 text-center cursor-pointer" onclick="selectTemplate('salon')">
            <div class="text-2xl mb-1">💇</div>
            <div class="text-xs">Salon</div>
          </div>
          <div class="glass rounded-lg p-3 text-center cursor-pointer" onclick="selectTemplate('restaurant')">
            <div class="text-2xl mb-1">🍽️</div>
            <div class="text-xs">Restaurant</div>
          </div>
          <div class="glass rounded-lg p-3 text-center cursor-pointer" onclick="selectTemplate('gym')">
            <div class="text-2xl mb-1">🏋️</div>
            <div class="text-xs">Gym</div>
          </div>
        </div>
        <input type="text" placeholder="Business Name" id="builder-name" class="mb-2">
        <input type="text" placeholder="Phone Number" id="builder-phone" class="mb-3">
        <button class="hunt-btn" onclick="generateDemo()" style="background: linear-gradient(135deg, #FFD700, #FFA500);">
          GENERATE & DEPLOY
        </button>
      </div>

      <!-- Recent Deploys -->
      <div class="glass rounded-2xl p-4">
        <h3 class="text-sm font-bold mb-3 text-gray-300">RECENT DEPLOYS</h3>
        <div id="deploys-container">
          <div class="text-center py-6">
            <div class="text-3xl mb-2">🏗️</div>
            <div class="text-gray-500 text-xs">No demo sites yet</div>
          </div>
        </div>
      </div>
    </div>

    <!-- TAB 4: TREASURY -->
    <div id="tab-treasury" class="tab-content">
      <h2 class="gold text-lg font-bold mb-4">Treasury</h2>
      
      <!-- Revenue Counter -->
      <div class="glass rounded-2xl p-6 mb-4 text-center">
        <div class="text-gray-500 text-xs mb-1">TOTAL REVENUE</div>
        <div class="gold font-black text-4xl" id="treasury-total">Rp 0</div>
        <div class="text-gray-500 text-xs mt-1" id="treasury-usd">$0.00</div>
      </div>

      <!-- Chart -->
      <div class="glass rounded-2xl p-4 mb-4">
        <h3 class="text-sm font-bold mb-3 text-gray-300">PROFIT SPLIT</h3>
        <div style="max-width: 200px; margin: 0 auto;">
          <canvas id="profitChart"></canvas>
        </div>
        <div class="grid grid-cols-2 gap-2 mt-4 text-xs">
          <div class="flex items-center gap-2"><div class="w-3 h-3 rounded bg-yellow-400"></div>Operational 30%</div>
          <div class="flex items-center gap-2"><div class="w-3 h-3 rounded bg-green-400"></div>Growth 20%</div>
          <div class="flex items-center gap-2"><div class="w-3 h-3 rounded bg-blue-400"></div>Liquidity 30%</div>
          <div class="flex items-center gap-2"><div class="w-3 h-3 rounded bg-purple-400"></div>Sovereign 20%</div>
        </div>
      </div>

      <!-- Transaction History -->
      <div class="glass rounded-2xl p-4">
        <h3 class="text-sm font-bold mb-3 text-gray-300">TRANSACTIONS</h3>
        <div id="transactions-container">
          <div class="text-center py-6">
            <div class="text-3xl mb-2">💰</div>
            <div class="text-gray-500 text-xs">No transactions yet</div>
          </div>
        </div>
      </div>
    </div>
  </main>

  <!-- Bottom Navigation -->
  <nav class="bottom-nav glass-dark">
    <div class="flex justify-around items-center py-3">
      <button class="nav-item active flex flex-col items-center" onclick="switchTab('predator')" id="nav-predator">
        <span class="text-lg">🎯</span>
        <span class="text-[10px] mt-1">Predator</span>
      </button>
      <button class="nav-item flex flex-col items-center" onclick="switchTab('leads')" id="nav-leads">
        <span class="text-lg">📋</span>
        <span class="text-[10px] mt-1">Leads</span>
      </button>
      <button class="nav-item flex flex-col items-center" onclick="switchTab('builder')" id="nav-builder">
        <span class="text-lg">🏗️</span>
        <span class="text-[10px] mt-1">Builder</span>
      </button>
      <button class="nav-item flex flex-col items-center" onclick="switchTab('treasury')" id="nav-treasury">
        <span class="text-lg">💰</span>
        <span class="text-[10px] mt-1">Treasury</span>
      </button>
    </div>
  </nav>

  <script>
    // State
    let leads = [];
    let currentTab = 'predator';
    let selectedTemplate = 'barber';
    let isHunting = false;

    // Tab switching
    function switchTab(tab) {
      document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
      document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
      document.getElementById('tab-' + tab).classList.add('active');
      document.getElementById('nav-' + tab).classList.add('active');
      currentTab = tab;
      window.location.hash = tab;
      if (tab === 'treasury') initChart();
    }

    // Init from hash
    if (window.location.hash) {
      const hash = window.location.hash.replace('#', '');
      if (['predator','leads','builder','treasury'].includes(hash)) switchTab(hash);
    }

    // Start Hunt
    async function startHunt() {
      const area = document.getElementById('area-select').value;
      const category = document.getElementById('category-select').value;
      if (!area || !category) { alert('Pilih area dan kategori dulu!'); return; }
      
      const btn = document.getElementById('start-hunt-btn');
      const status = document.getElementById('hunt-status');
      btn.disabled = true;
      btn.textContent = 'HUNTING...';
      status.classList.remove('hidden');
      status.innerHTML = '<span class="neon pulse">Scanning ' + area + ' for ' + category + '...</span>';
      document.getElementById('scout-text').textContent = 'HUNTING';
      document.getElementById('scout-status').classList.add('bg-green-400');
      
      try {
        const res = await fetch('/api/scout/search?area=' + encodeURIComponent(area) + '&category=' + encodeURIComponent(category) + '&limit=10');
        const data = await res.json();
        if (data.leads) {
          leads = data.leads;
          renderLeads();
          document.getElementById('stat-leads').textContent = leads.length;
          document.getElementById('lead-count').textContent = leads.length + ' leads';
          status.innerHTML = '<span class="neon">Found ' + leads.length + ' leads!</span>';
        }
      } catch (err) {
        status.innerHTML = '<span class="text-red-400">Error: ' + err.message + '</span>';
      }
      
      btn.disabled = false;
      btn.textContent = 'START HUNTING';
      document.getElementById('scout-text').textContent = 'IDLE';
    }

    // Render leads
    function renderLeads() {
      const container = document.getElementById('leads-container');
      if (!leads.length) {
        container.innerHTML = '<div class="text-center py-12"><div class="text-4xl mb-4">🎯</div><div class="text-gray-500 text-sm">No leads yet</div></div>';
        return;
      }
      container.innerHTML = leads.map((l, i) => {
        const scoreClass = l.ai_score >= 80 ? 'score-high' : l.ai_score >= 50 ? 'score-mid' : 'score-low';
        const stars = '⭐'.repeat(Math.round(l.rating || 0));
        return '<div class="lead-card slide-up" style="animation-delay: ' + (i * 50) + 'ms">' +
          '<div class="flex items-start gap-3">' +
            '<div class="score-badge ' + scoreClass + '">' + (l.ai_score || '?') + '</div>' +
            '<div class="flex-1 min-w-0">' +
              '<div class="font-bold text-sm truncate">' + (l.business_name || l.name || 'Unknown') + '</div>' +
              '<div class="text-gray-500 text-xs truncate">' + (l.address || '') + '</div>' +
              '<div class="text-xs mt-1">' + stars + ' <span class="text-gray-600">' + (l.rating || 'N/A') + '</span></div>' +
              '<div class="flex gap-2 mt-2">' +
                (l.website ? '' : '<span class="status-badge bg-red-500/20 text-red-400">No Web</span>') +
                '<span class="status-badge bg-yellow-500/20 text-yellow-400">' + (l.category || 'UMKM') + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="flex gap-2 mt-3">' +
            '<button class="flex-1 bg-green-500/20 text-green-400 text-xs font-bold py-2 rounded-lg" onclick="sendWA(' + i + ')">Send WA</button>' +
            '<button class="flex-1 bg-yellow-500/20 text-yellow-400 text-xs font-bold py-2 rounded-lg" onclick="deployDemo(' + i + ')">Deploy Demo</button>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    function filterLeads() {
      const q = document.getElementById('lead-search').value.toLowerCase();
      const filtered = leads.filter(l => (l.business_name || l.name || '').toLowerCase().includes(q));
      const container = document.getElementById('leads-container');
      if (!filtered.length) {
        container.innerHTML = '<div class="text-center py-8"><div class="text-gray-500 text-sm">No matching leads</div></div>';
        return;
      }
      // Re-render with filtered leads
      const origLeads = leads;
      leads = filtered;
      renderLeads();
      leads = origLeads;
    }

    function filterByStatus(status) {
      if (status === 'all') { renderLeads(); return; }
      const filtered = leads.filter(l => l.status === status);
      const origLeads = leads;
      leads = filtered;
      renderLeads();
      leads = origLeads;
    }

    function sendWA(index) {
      const lead = leads[index];
      const phone = (lead.phone || '').replace(/[^0-9]/g, '');
      const msg = encodeURIComponent('Halo ' + (lead.business_name || '') + '! Saya punya penawaran menarik untuk membantu bisnis Anda go-digital. Mau saya buatkan demo website gratis?');
      if (phone) window.open('https://wa.me/' + phone + '?text=' + msg, '_blank');
      else alert('No phone number available');
    }

    function deployDemo(index) {
      const lead = leads[index];
      document.getElementById('builder-name').value = lead.business_name || lead.name || '';
      document.getElementById('builder-phone').value = lead.phone || '';
      switchTab('builder');
    }

    function selectTemplate(t) {
      selectedTemplate = t;
      document.querySelectorAll('#tab-builder .glass.rounded-lg').forEach(el => el.classList.remove('border-2', 'border-yellow-500/30'));
      event.target.closest('.glass').classList.add('border-2', 'border-yellow-500/30');
    }

    async function generateDemo() {
      const name = document.getElementById('builder-name').value;
      if (!name) { alert('Enter business name'); return; }
      alert('Demo generation coming in Phase 4! Template: ' + selectedTemplate + ' for: ' + name);
    }

    // Treasury Chart
    function initChart() {
      const ctx = document.getElementById('profitChart');
      if (!ctx || ctx.chart) return;
      ctx.chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Operational', 'Growth', 'Liquidity', 'Sovereign'],
          datasets: [{
            data: [30, 20, 30, 20],
            backgroundColor: ['#EAB308', '#22C55E', '#3B82F6', '#A855F7'],
            borderWidth: 0
          }]
        },
        options: {
          cutout: '65%',
          plugins: { legend: { display: false } },
          responsive: true
        }
      });
    }

    // Load initial stats
    async function loadStats() {
      try {
        const res = await fetch('/api/stats');
        const data = await res.json();
        if (data.total_leads) document.getElementById('stat-leads').textContent = data.total_leads;
        if (data.revenue_idr) {
          document.getElementById('stat-revenue').textContent = 'Rp ' + Number(data.revenue_idr).toLocaleString();
          document.getElementById('treasury-total').textContent = 'Rp ' + Number(data.revenue_idr).toLocaleString();
          document.getElementById('treasury-usd').textContent = '$' + (data.revenue_usd || 0).toFixed(2);
        }
        if (data.progress_pct) {
          document.getElementById('progress-bar').style.width = data.progress_pct + '%';
          document.getElementById('progress-amount').textContent = '$' + (data.revenue_usd || 0).toFixed(0) + ' / $500';
        }
      } catch(e) {}
    }
    loadStats();
  </script>
</body>
</html>`;
}
