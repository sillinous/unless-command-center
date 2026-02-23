/**
 * UNLESS Ecosystem Navigation Bar
 * 
 * Drop this <script> tag into any platform's HTML to add 
 * the unified ecosystem navigation bar:
 * 
 *   <script src="https://unless-command-center.netlify.app/ecosystem-nav.js"></script>
 * 
 * Or paste the entire file inline.
 */
(function() {
  'use strict';
  
  // Don't inject if already present
  if (document.getElementById('unless-ecosystem-nav')) return;

  const PLATFORMS = [
    { name: 'ORACLE', url: 'https://oracle-intelligence.netlify.app', icon: '◉', color: '#F59E0B', desc: 'AI Market Research' },
    { name: 'Grant OS', url: 'https://grant-os-platform.netlify.app', icon: '◈', color: '#22C55E', desc: 'Grant Discovery' },
    { name: 'CLEAR', url: 'https://clear-platform.netlify.app', icon: '◇', color: '#6366F1', desc: 'AI Intelligence' },
    { name: 'PLE', url: 'https://postlaboreconomics.netlify.app', icon: '⊕', color: '#EC4899', desc: 'Community & Research' },
    { name: 'Fortuna', url: 'https://fortuna-engine.netlify.app', icon: '⚙', color: '#F97316', desc: 'AI Engine' },
    { name: 'LVN', url: 'https://latent-value-network.netlify.app', icon: '⊛', color: '#0EA5E9', desc: 'Research Tools' },
    { name: 'ATLAS', url: 'https://unless-atlas-platform.netlify.app', icon: '⊗', color: '#14B8A6', desc: 'Financial Models' },
  ];

  const CROSS_SELLS = {
    'oracle-intelligence.netlify.app': [
      { platform: 'Grant OS', msg: 'Found your market? Discover grants →', url: 'https://grant-os-platform.netlify.app' },
      { platform: 'CLEAR', msg: 'Need ongoing intelligence? Try CLEAR →', url: 'https://clear-platform.netlify.app' },
    ],
    'grant-os-platform.netlify.app': [
      { platform: 'ORACLE', msg: 'Need market validation for your grant? →', url: 'https://oracle-intelligence.netlify.app' },
      { platform: 'Fortuna', msg: 'AI-powered grant matching →', url: 'https://fortuna-engine.netlify.app' },
    ],
    'clear-platform.netlify.app': [
      { platform: 'ORACLE', msg: 'Get a deep market report →', url: 'https://oracle-intelligence.netlify.app' },
      { platform: 'PLE', msg: 'Join the intelligence community →', url: 'https://postlaboreconomics.netlify.app' },
    ],
    'postlaboreconomics.netlify.app': [
      { platform: 'ORACLE', msg: 'Market intelligence reports →', url: 'https://oracle-intelligence.netlify.app' },
      { platform: 'LVN', msg: 'Interactive research tools →', url: 'https://latent-value-network.netlify.app' },
    ],
    'latent-value-network.netlify.app': [
      { platform: 'PLE', msg: 'Discuss this research →', url: 'https://postlaboreconomics.netlify.app' },
      { platform: 'ATLAS', msg: 'Financial modeling →', url: 'https://unless-atlas-platform.netlify.app' },
    ],
  };

  // Detect current platform
  const currentHost = window.location.hostname;
  const currentPlatform = PLATFORMS.find(p => p.url.includes(currentHost));
  const crossSells = CROSS_SELLS[currentHost] || [];

  // Inject fonts
  if (!document.querySelector('link[href*="Space+Grotesk"]')) {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }

  // Create styles
  const style = document.createElement('style');
  style.textContent = `
    #unless-ecosystem-nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 99999;
      background: rgba(6,6,11,0.95); backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255,255,255,0.06);
      font-family: 'Space Grotesk', sans-serif;
      transition: transform 0.3s ease;
    }
    #unless-ecosystem-nav.collapsed { transform: translateY(-100%); }
    #unless-ecosystem-nav .eco-bar {
      display: flex; align-items: center; justify-content: space-between;
      padding: 8px 20px; max-width: 1400px; margin: 0 auto;
    }
    #unless-ecosystem-nav .eco-brand {
      display: flex; align-items: center; gap: 10px; text-decoration: none;
    }
    #unless-ecosystem-nav .eco-logo {
      width: 24px; height: 24px; background: linear-gradient(135deg, #F59E0B, #EF4444);
      border-radius: 6px; display: flex; align-items: center; justify-content: center;
      font-size: 11px; font-weight: 800; color: #06060b;
      font-family: 'JetBrains Mono', monospace;
    }
    #unless-ecosystem-nav .eco-label {
      font-size: 11px; font-weight: 600; color: rgba(255,255,255,0.7);
      letter-spacing: -0.01em;
    }
    #unless-ecosystem-nav .eco-platforms {
      display: flex; gap: 4px; align-items: center;
    }
    #unless-ecosystem-nav .eco-platform {
      display: flex; align-items: center; gap: 6px; padding: 5px 10px;
      border-radius: 6px; text-decoration: none; transition: all 0.2s;
      border: 1px solid transparent;
    }
    #unless-ecosystem-nav .eco-platform:hover {
      background: rgba(255,255,255,0.06);
      border-color: rgba(255,255,255,0.08);
    }
    #unless-ecosystem-nav .eco-platform.current {
      background: rgba(255,255,255,0.08);
      border-color: rgba(255,255,255,0.12);
    }
    #unless-ecosystem-nav .eco-platform .icon { font-size: 12px; }
    #unless-ecosystem-nav .eco-platform .name {
      font-size: 11px; font-weight: 500; color: rgba(255,255,255,0.6);
    }
    #unless-ecosystem-nav .eco-platform.current .name { color: rgba(255,255,255,0.9); }
    #unless-ecosystem-nav .eco-toggle {
      background: none; border: none; color: rgba(255,255,255,0.3);
      cursor: pointer; font-size: 14px; padding: 4px 8px;
    }
    
    /* Cross-sell banner */
    #unless-crosssell-banner {
      position: fixed; bottom: 20px; right: 20px; z-index: 99998;
      background: rgba(6,6,11,0.95); backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.1); border-radius: 12px;
      padding: 14px 18px; max-width: 320px;
      font-family: 'Space Grotesk', sans-serif;
      box-shadow: 0 8px 32px rgba(0,0,0,0.4);
      animation: slideUp 0.4s ease;
      display: none;
    }
    #unless-crosssell-banner.visible { display: block; }
    #unless-crosssell-banner .cs-header {
      display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;
    }
    #unless-crosssell-banner .cs-title {
      font-size: 10px; color: rgba(255,255,255,0.3); text-transform: uppercase;
      letter-spacing: 0.08em; font-family: 'JetBrains Mono', monospace;
    }
    #unless-crosssell-banner .cs-close {
      background: none; border: none; color: rgba(255,255,255,0.3);
      cursor: pointer; font-size: 14px;
    }
    #unless-crosssell-banner .cs-item {
      display: block; padding: 8px 12px; background: rgba(255,255,255,0.04);
      border-radius: 8px; text-decoration: none; margin-bottom: 6px;
      transition: background 0.2s;
    }
    #unless-crosssell-banner .cs-item:hover { background: rgba(255,255,255,0.08); }
    #unless-crosssell-banner .cs-item .cs-name {
      font-size: 12px; font-weight: 600; color: rgba(255,255,255,0.8);
    }
    #unless-crosssell-banner .cs-item .cs-msg {
      font-size: 11px; color: rgba(255,255,255,0.4); margin-top: 2px;
    }
    @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    
    @media (max-width: 768px) {
      #unless-ecosystem-nav .eco-platforms { display: none; }
    }
  `;
  document.head.appendChild(style);

  // Create nav bar
  const nav = document.createElement('div');
  nav.id = 'unless-ecosystem-nav';
  nav.innerHTML = `
    <div class="eco-bar">
      <a href="https://unless-command-center.netlify.app" class="eco-brand">
        <div class="eco-logo">U</div>
        <span class="eco-label">UNLESS</span>
      </a>
      <div class="eco-platforms">
        ${PLATFORMS.map(p => `
          <a href="${p.url}" class="eco-platform ${p.url.includes(currentHost) ? 'current' : ''}" title="${p.desc}">
            <span class="icon" style="color:${p.color}">${p.icon}</span>
            <span class="name">${p.name}</span>
          </a>
        `).join('')}
      </div>
      <button class="eco-toggle" onclick="document.getElementById('unless-ecosystem-nav').classList.toggle('collapsed')" title="Toggle navigation">▲</button>
    </div>
  `;
  document.body.prepend(nav);

  // Adjust body padding
  document.body.style.paddingTop = (document.body.style.paddingTop ? parseInt(document.body.style.paddingTop) + 42 : 42) + 'px';

  // Create cross-sell banner (shown after 30 seconds)
  if (crossSells.length > 0) {
    const banner = document.createElement('div');
    banner.id = 'unless-crosssell-banner';
    banner.innerHTML = `
      <div class="cs-header">
        <span class="cs-title">Explore More</span>
        <button class="cs-close" onclick="this.closest('#unless-crosssell-banner').classList.remove('visible')">✕</button>
      </div>
      ${crossSells.map(cs => `
        <a href="${cs.url}" class="cs-item">
          <div class="cs-name">${cs.platform}</div>
          <div class="cs-msg">${cs.msg}</div>
        </a>
      `).join('')}
    `;
    document.body.appendChild(banner);

    // Show after 30 seconds if user hasn't dismissed it before
    const dismissed = sessionStorage.getItem('unless-crosssell-dismissed');
    if (!dismissed) {
      setTimeout(() => banner.classList.add('visible'), 30000);
    }
    banner.querySelector('.cs-close').addEventListener('click', () => {
      sessionStorage.setItem('unless-crosssell-dismissed', 'true');
    });
  }

  // Track cross-platform navigation (fire and forget)
  document.querySelectorAll('#unless-ecosystem-nav a, #unless-crosssell-banner a').forEach(a => {
    a.addEventListener('click', () => {
      try {
        const data = { from: currentHost, to: new URL(a.href).hostname, ts: Date.now() };
        navigator.sendBeacon && navigator.sendBeacon(
          'https://oracle-intelligence.netlify.app/api/ab-track',
          JSON.stringify({ event: 'cross-nav', ...data })
        );
      } catch(e) {}
    });
  });
})();
