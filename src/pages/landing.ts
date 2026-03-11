export function getLandingPage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sovereign Predator Suite | Autonomous AI Business Empire</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800;900&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Inter', sans-serif; background: #050505; color: #fff; overflow-x: hidden; }
    h1,h2,h3,h4 { font-family: 'Montserrat', sans-serif; }
    .gold { color: #FFD700; }
    .neon { color: #00FF00; }
    .glass { background: rgba(26,26,26,0.8); backdrop-filter: blur(12px); border: 1px solid rgba(255,215,0,0.15); }
    .glow-gold { box-shadow: 0 0 20px rgba(255,215,0,0.3); }
    .glow-neon { box-shadow: 0 0 20px rgba(0,255,0,0.3); }
    .scan-line { position: relative; overflow: hidden; }
    .scan-line::after {
      content: '';
      position: absolute;
      top: -100%;
      left: 0;
      width: 100%;
      height: 2px;
      background: linear-gradient(90deg, transparent, #FFD700, transparent);
      animation: scan 3s ease-in-out infinite;
    }
    @keyframes scan { 0% { top: -10%; } 100% { top: 110%; } }
    @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
    @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
    .pulse { animation: pulse 2s infinite; }
    .float { animation: float 3s ease-in-out infinite; }
    .gradient-gold { background: linear-gradient(135deg, #FFD700, #FFA500); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .btn-predator {
      background: linear-gradient(135deg, #FFD700, #FFA500);
      color: #050505;
      font-weight: 800;
      padding: 16px 40px;
      border-radius: 12px;
      font-size: 18px;
      text-decoration: none;
      display: inline-block;
      transition: all 0.3s;
      text-transform: uppercase;
      letter-spacing: 2px;
    }
    .btn-predator:hover { transform: scale(1.05); box-shadow: 0 0 30px rgba(255,215,0,0.5); }
    .engine-card {
      background: rgba(26,26,26,0.6);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255,215,0,0.1);
      border-radius: 16px;
      padding: 24px;
      transition: all 0.3s;
    }
    .engine-card:hover { border-color: rgba(255,215,0,0.4); transform: translateY(-4px); }
  </style>
</head>
<body>
  <div class="min-h-screen flex flex-col">
    <!-- Header -->
    <header class="p-4 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 flex items-center justify-center text-black font-bold text-sm">S</div>
        <span class="gold font-bold text-sm">SOVEREIGN</span>
      </div>
      <div class="flex items-center gap-2">
        <div class="w-2 h-2 rounded-full bg-green-400 pulse"></div>
        <span class="text-green-400 text-xs font-medium">SYSTEM ACTIVE</span>
      </div>
    </header>

    <!-- Hero -->
    <main class="flex-1 flex flex-col items-center justify-center px-4 py-8">
      <div class="text-center max-w-2xl mx-auto">
        <div class="mb-4 text-xs uppercase tracking-[6px] text-gray-500">The Autonomous AI Business Empire</div>
        <h1 class="text-4xl md:text-6xl font-black mb-4 leading-tight">
          <span class="gradient-gold">SOVEREIGN</span><br>
          <span class="text-white">PREDATOR</span><br>
          <span class="text-gray-500 text-2xl md:text-3xl">SUITE</span>
        </h1>
        <p class="text-gray-400 text-sm md:text-base mb-8 max-w-md mx-auto">
          Mesin otonom yang menemukan leads, membangun website demo, dan menghasilkan revenue 24/7 tanpa intervensi manual.
        </p>
        <a href="/dashboard" class="btn-predator">
          LAUNCH PREDATOR
        </a>
        <div class="mt-4 text-xs text-gray-600">Version 3.0 | Digital Imperium Edition</div>
      </div>

      <!-- Engine Cards -->
      <div class="grid grid-cols-2 gap-3 mt-12 max-w-lg mx-auto w-full px-2">
        <div class="engine-card scan-line">
          <div class="text-2xl mb-2">🎯</div>
          <h3 class="gold font-bold text-sm mb-1">HUNTER</h3>
          <p class="text-gray-500 text-xs">Scout Agent - Cari leads UMKM otomatis via Google Maps</p>
        </div>
        <div class="engine-card">
          <div class="text-2xl mb-2">💀</div>
          <h3 class="gold font-bold text-sm mb-1">CLOSER</h3>
          <p class="text-gray-500 text-xs">Devil Hunter - Pesan WA personal yang tak tertolak</p>
        </div>
        <div class="engine-card">
          <div class="text-2xl mb-2">🏗️</div>
          <h3 class="gold font-bold text-sm mb-1">BUILDER</h3>
          <p class="text-gray-500 text-xs">Architect Agent - Generate demo web &lt;60 detik</p>
        </div>
        <div class="engine-card">
          <div class="text-2xl mb-2">💰</div>
          <h3 class="gold font-bold text-sm mb-1">HARVESTER</h3>
          <p class="text-gray-500 text-xs">Revenue Engine - Kumpulkan profit otomatis</p>
        </div>
      </div>

      <!-- Stats -->
      <div class="mt-12 glass rounded-2xl p-6 max-w-lg mx-auto w-full">
        <div class="grid grid-cols-3 gap-4 text-center">
          <div>
            <div class="gold font-bold text-2xl">$500</div>
            <div class="text-gray-500 text-xs mt-1">TARGET LIQUIDITY</div>
          </div>
          <div>
            <div class="neon font-bold text-2xl">24/7</div>
            <div class="text-gray-500 text-xs mt-1">AUTONOMOUS</div>
          </div>
          <div>
            <div class="text-white font-bold text-2xl">5</div>
            <div class="text-gray-500 text-xs mt-1">AI AGENTS</div>
          </div>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="p-4 text-center">
      <div class="text-gray-600 text-xs">
        Sovereign Digital Imperium | Zero Mercy, Full Autonomy
      </div>
    </footer>
  </div>
</body>
</html>`;
}
