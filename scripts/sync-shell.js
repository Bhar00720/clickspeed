const fs = require('fs');
const path = require('path');

function buildHeader(prefix, activeSlug) {
  const isActive = (s) => (activeSlug === s ? 'active' : '');
  const mouseActive = ['cps-test', 'kohi-click-test', 'drag-click-test', 'butterfly-click-test', 'jitter-click-test', 'mouse-polling-rate-test', 'mouse-scroll-test', 'double-click-test', 'reaction-time-test'].includes(activeSlug) ? 'active' : '';
  const kbActive = ['keyboard-ghosting-test', 'spacebar-counter', 'rapid-trigger-test'].includes(activeSlug) ? 'active' : '';
  const gameActive = ['aim-trainer', 'mouse-precision-game', 'edpi-calculator', 'wasd-warrior', 'type-blaster'].includes(activeSlug) ? 'active' : '';

  return `<header class="stitch-topnav">
        <div class="topnav-left">
            <a href="${prefix || './'}" class="stitch-brand" aria-label="Click Speed Lab Home">
                <svg class="brand-logo" width="26" height="26" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <rect width="36" height="36" rx="8" fill="var(--primary)"/>
                    <path d="M18 8L25 22L20 20L18 28L13 18L17 20L18 8Z" fill="#fff"/>
                </svg>
                <span>CLICK SPEED LAB</span>
            </a>

            <nav class="stitch-navlinks" aria-label="Main Navigation">
                <a href="${prefix || './'}" class="stitch-navlink ${activeSlug === '' ? 'active' : ''}">
                    <span class="material-symbols-outlined">dashboard</span>
                    <span>OVERVIEW</span>
                </a>

                <div class="nav-dropdown">
                    <button class="stitch-navlink nav-dropdown-btn ${mouseActive}" type="button">
                        <span class="material-symbols-outlined">mouse</span>
                        <span>MOUSE TESTS</span>
                        <span class="material-symbols-outlined nav-arrow">expand_more</span>
                    </button>
                    <div class="nav-dropdown-menu">
                        <a href="${prefix}cps-test/" class="nav-dropdown-item ${isActive('cps-test')}">
                            <span class="material-symbols-outlined item-icon">speed</span>
                            <div class="item-content">
                                <div class="item-title">Standard CPS Test</div>
                                <div class="item-desc">Clicks per second in 1s, 5s, 10s, 60s</div>
                            </div>
                        </a>
                        <a href="${prefix}kohi-click-test/" class="nav-dropdown-item ${isActive('kohi-click-test')}">
                            <span class="material-symbols-outlined item-icon">swords</span>
                            <div class="item-content">
                                <div class="item-title">Kohi Click Test</div>
                                <div class="item-desc">Classic 10s Minecraft PvP CPS test</div>
                            </div>
                        </a>
                        <a href="${prefix}drag-click-test/" class="nav-dropdown-item ${isActive('drag-click-test')}">
                            <span class="material-symbols-outlined item-icon">swipe_vertical</span>
                            <div class="item-content">
                                <div class="item-title">Drag Click Test</div>
                                <div class="item-desc">Friction burst CPS &amp; debounce check</div>
                            </div>
                        </a>
                        <a href="${prefix}butterfly-click-test/" class="nav-dropdown-item ${isActive('butterfly-click-test')}">
                            <span class="material-symbols-outlined item-icon">touch_app</span>
                            <div class="item-content">
                                <div class="item-title">Butterfly Click Test</div>
                                <div class="item-desc">Alternating two-finger CPS benchmark</div>
                            </div>
                        </a>
                        <a href="${prefix}jitter-click-test/" class="nav-dropdown-item ${isActive('jitter-click-test')}">
                            <span class="material-symbols-outlined item-icon">vibration</span>
                            <div class="item-content">
                                <div class="item-title">Jitter Click Test</div>
                                <div class="item-desc">Forearm tremor burst &amp; stability</div>
                            </div>
                        </a>
                        <a href="${prefix}mouse-polling-rate-test/" class="nav-dropdown-item ${isActive('mouse-polling-rate-test')}">
                            <span class="material-symbols-outlined item-icon">sensors</span>
                            <div class="item-content">
                                <div class="item-title">Mouse Polling Rate</div>
                                <div class="item-desc">Measure 125Hz to 8000Hz sensor rate</div>
                            </div>
                        </a>
                        <a href="${prefix}mouse-scroll-test/" class="nav-dropdown-item ${isActive('mouse-scroll-test')}">
                            <span class="material-symbols-outlined item-icon">swap_vertical_circle</span>
                            <div class="item-content">
                                <div class="item-title">Mouse Scroll Test</div>
                                <div class="item-desc">Wheel speed &amp; encoder fault check</div>
                            </div>
                        </a>
                        <a href="${prefix}double-click-test/" class="nav-dropdown-item ${isActive('double-click-test')}">
                            <span class="material-symbols-outlined item-icon">ads_click</span>
                            <div class="item-content">
                                <div class="item-title">Double-Click Fault Test</div>
                                <div class="item-desc">Detect worn switch bounce &amp; chatter</div>
                            </div>
                        </a>
                        <a href="${prefix}reaction-time-test/" class="nav-dropdown-item ${isActive('reaction-time-test')}">
                            <span class="material-symbols-outlined item-icon">timer</span>
                            <div class="item-content">
                                <div class="item-title">Reaction Time Test</div>
                                <div class="item-desc">Visual reflex latency in milliseconds</div>
                            </div>
                        </a>
                    </div>
                </div>

                <div class="nav-dropdown">
                    <button class="stitch-navlink nav-dropdown-btn ${kbActive}" type="button">
                        <span class="material-symbols-outlined">keyboard</span>
                        <span>KEYBOARD TESTS</span>
                        <span class="material-symbols-outlined nav-arrow">expand_more</span>
                    </button>
                    <div class="nav-dropdown-menu">
                        <a href="${prefix}keyboard-ghosting-test/" class="nav-dropdown-item ${isActive('keyboard-ghosting-test')}">
                            <span class="material-symbols-outlined item-icon">grid_view</span>
                            <div class="item-content">
                                <div class="item-title">Keyboard Matrix &amp; NKRO</div>
                                <div class="item-desc">Simultaneous rollover &amp; ghosting check</div>
                            </div>
                        </a>
                        <a href="${prefix}spacebar-counter/" class="nav-dropdown-item ${isActive('spacebar-counter')}">
                            <span class="material-symbols-outlined item-icon">space_bar</span>
                            <div class="item-content">
                                <div class="item-title">Spacebar Counter</div>
                                <div class="item-desc">Rapid-fire spacebar speed challenge</div>
                            </div>
                        </a>
                        <a href="${prefix}rapid-trigger-test/" class="nav-dropdown-item ${isActive('rapid-trigger-test')}">
                            <span class="material-symbols-outlined item-icon">bolt</span>
                            <div class="item-content">
                                <div class="item-title">Rapid Trigger &amp; SOCD</div>
                                <div class="item-desc">A/D counter-strafe reset &amp; chatter</div>
                            </div>
                        </a>
                    </div>
                </div>

                <div class="nav-dropdown">
                    <button class="stitch-navlink nav-dropdown-btn ${gameActive}" type="button">
                        <span class="material-symbols-outlined">sports_esports</span>
                        <span>GAMES &amp; TOOLS</span>
                        <span class="material-symbols-outlined nav-arrow">expand_more</span>
                    </button>
                    <div class="nav-dropdown-menu">
                        <a href="${prefix}aim-trainer/" class="nav-dropdown-item ${isActive('aim-trainer')}">
                            <span class="material-symbols-outlined item-icon">my_location</span>
                            <div class="item-content">
                                <div class="item-title">Aim Trainer</div>
                                <div class="item-desc">Flick, tracking &amp; precision aim drills</div>
                            </div>
                        </a>
                        <a href="${prefix}mouse-precision-game/" class="nav-dropdown-item ${isActive('mouse-precision-game')}">
                            <span class="material-symbols-outlined item-icon">route</span>
                            <div class="item-content">
                                <div class="item-title">Mouse Precision Game</div>
                                <div class="item-desc">Steady-hand maze navigation test</div>
                            </div>
                        </a>
                        <a href="${prefix}edpi-calculator/" class="nav-dropdown-item ${isActive('edpi-calculator')}">
                            <span class="material-symbols-outlined item-icon">tune</span>
                            <div class="item-content">
                                <div class="item-title">eDPI &amp; Sens Converter</div>
                                <div class="item-desc">Match cm/360 across Valorant, CS2 &amp; more</div>
                            </div>
                        </a>
                        <a href="${prefix}wasd-warrior/" class="nav-dropdown-item ${isActive('wasd-warrior')}">
                            <span class="material-symbols-outlined item-icon">gamepad</span>
                            <div class="item-content">
                                <div class="item-title">WASD Warrior</div>
                                <div class="item-desc">Movement key reflex trainer</div>
                            </div>
                        </a>
                        <a href="${prefix}type-blaster/" class="nav-dropdown-item ${isActive('type-blaster')}">
                            <span class="material-symbols-outlined item-icon">rocket_launch</span>
                            <div class="item-content">
                                <div class="item-title">Type Blaster</div>
                                <div class="item-desc">Arcade typing speed &amp; WPM survival</div>
                            </div>
                        </a>
                        <a href="https://tanks.game.corelumetech.in/" target="_blank" rel="noopener noreferrer" class="nav-dropdown-item">
                            <span class="material-symbols-outlined item-icon">stadia_controller</span>
                            <div class="item-content">
                                <div class="item-title">Tank Battle Arena &nearr;</div>
                                <div class="item-desc">Play CoreLume multiplayer tank combat</div>
                            </div>
                        </a>
                    </div>
                </div>

                <a href="${prefix}guides/" class="stitch-navlink ${activeSlug === 'guides' || activeSlug.startsWith('guides/') ? 'active' : ''}">
                    <span class="material-symbols-outlined">menu_book</span>
                    <span>GUIDES</span>
                </a>
            </nav>
        </div>

        <div class="topnav-right">
            <button class="topnav-icon-btn" id="mode-quick-toggle" type="button" title="Toggle Light / Dark Mode" aria-label="Toggle Light or Dark Mode" style="cursor: pointer;">
                <span class="material-symbols-outlined" style="font-size: 18px;">dark_mode</span>
            </button>
            <button class="topnav-icon-btn" id="theme-toggle" type="button" title="Preferences &amp; Appearance" aria-label="Preferences and Appearance" style="cursor: pointer;">
                <span class="material-symbols-outlined" style="font-size: 18px;">tune</span>
            </button>
        </div>
    </header>`;
}

function buildFooter(prefix) {
  return `<footer class="stitch-footer">
        <div class="footer-left" style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
            <span>&copy; 2024&ndash;2026 CLICK SPEED LAB</span>
            <span style="opacity: 0.3;">|</span>
            <a href="https://corelumetech.in" target="_blank" rel="noopener noreferrer">CORELUMETECH.IN</a>
            <span style="opacity: 0.3;">|</span>
            <a href="${prefix}about/">ABOUT</a>
            <span style="opacity: 0.3;">|</span>
            <a href="${prefix}contact/">CONTACT</a>
            <span style="opacity: 0.3;">|</span>
            <a href="${prefix}privacy/">PRIVACY</a>
            <span style="opacity: 0.3;">|</span>
            <a href="${prefix}terms/">TERMS</a>
        </div>

        <div class="footer-dropup footer-tools-dropup" id="footer-tools-dropup">
            <button class="footer-dropup-btn" id="footer-dropup-trigger" type="button">
                <span class="live-dot"></span>
                <span class="material-symbols-outlined icon">apps</span>
                <span>OTHER TOOLS</span>
                <span class="material-symbols-outlined arrow">expand_less</span>
            </button>
            <div class="footer-dropup-menu">
                <div class="footer-dropup-header">
                    <span class="material-symbols-outlined">apps</span>
                    <span>CORELUME WEB TOOLS SUITE</span>
                </div>
                <div class="footer-tools-grid">
                    <a href="https://calculator.corelumetech.in/" target="_blank" rel="noopener noreferrer" class="footer-tool-item">
                        <span class="material-symbols-outlined tool-icon">calculate</span>
                        <div class="tool-info">
                            <div class="tool-name">Omni-Calculator</div>
                            <div class="tool-desc">All-in-one math, finance &amp; unit converter</div>
                        </div>
                        <span class="material-symbols-outlined ext-icon">arrow_outward</span>
                    </a>
                    <a href="https://text-tools.corelumetech.in/" target="_blank" rel="noopener noreferrer" class="footer-tool-item">
                        <span class="material-symbols-outlined tool-icon">format_shapes</span>
                        <div class="tool-info">
                            <div class="tool-name">Text Utils</div>
                            <div class="tool-desc">Case conversion, formatting &amp; word statistics</div>
                        </div>
                        <span class="material-symbols-outlined ext-icon">arrow_outward</span>
                    </a>
                    <a href="https://password-generator.corelumetech.in/" target="_blank" rel="noopener noreferrer" class="footer-tool-item">
                        <span class="material-symbols-outlined tool-icon">lock</span>
                        <div class="tool-info">
                            <div class="tool-name">Password Generator</div>
                            <div class="tool-desc">High-entropy cryptographic passphrases</div>
                        </div>
                        <span class="material-symbols-outlined ext-icon">arrow_outward</span>
                    </a>
                    <a href="https://dev-tools.corelumetech.in/" target="_blank" rel="noopener noreferrer" class="footer-tool-item">
                        <span class="material-symbols-outlined tool-icon">code</span>
                        <div class="tool-info">
                            <div class="tool-name">Dev Utils</div>
                            <div class="tool-desc">JSON formatters, base64, regex &amp; encoders</div>
                        </div>
                        <span class="material-symbols-outlined ext-icon">arrow_outward</span>
                    </a>
                    <a href="https://qr-generator.corelumetech.in/" target="_blank" rel="noopener noreferrer" class="footer-tool-item">
                        <span class="material-symbols-outlined tool-icon">qr_code_2</span>
                        <div class="tool-info">
                            <div class="tool-name">QR Generator</div>
                            <div class="tool-desc">Vector QR codes with custom styling &amp; logos</div>
                        </div>
                        <span class="material-symbols-outlined ext-icon">arrow_outward</span>
                    </a>
                    <a href="https://color-generator.corelumetech.in/" target="_blank" rel="noopener noreferrer" class="footer-tool-item">
                        <span class="material-symbols-outlined tool-icon">palette</span>
                        <div class="tool-info">
                            <div class="tool-name">Color Master</div>
                            <div class="tool-desc">Color palette generator, contrast &amp; gradients</div>
                        </div>
                        <span class="material-symbols-outlined ext-icon">arrow_outward</span>
                    </a>
                    <a href="https://tanks.game.corelumetech.in/" target="_blank" rel="noopener noreferrer" class="footer-tool-item">
                        <span class="material-symbols-outlined tool-icon">stadia_controller</span>
                        <div class="tool-info">
                            <div class="tool-name">Tank Battle Arena</div>
                            <div class="tool-desc">Play CoreLume multiplayer tank combat</div>
                        </div>
                        <span class="material-symbols-outlined ext-icon">arrow_outward</span>
                    </a>
                </div>
            </div>
        </div>

        <div class="footer-right" style="display: flex; align-items: center; gap: 14px;">
            <a href="mailto:help@clickspeedlab.com" style="display: inline-flex; align-items: center; gap: 4px;">
                <span class="material-symbols-outlined" style="font-size: 14px;">mail</span> help@clickspeedlab.com
            </a>
        </div>
    </footer>`;
}

// Remove balanced <div ... id="customizer-modal">...</div> block safely
function stripCustomizerModal(html) {
  const idIdx = html.indexOf('id="customizer-modal"');
  if (idIdx === -1) return html;
  const startDiv = html.lastIndexOf('<div', idIdx);
  if (startDiv === -1) return html;
  let depth = 0;
  let pos = startDiv;
  while (pos < html.length) {
    const nextOpen = html.indexOf('<div', pos);
    const nextClose = html.indexOf('</div>', pos);
    if (nextClose === -1) break;
    if (nextOpen !== -1 && nextOpen < nextClose) {
      depth++;
      pos = nextOpen + 4;
    } else {
      depth--;
      pos = nextClose + 6;
      if (depth === 0) {
        return html.slice(0, startDiv) + html.slice(pos);
      }
    }
  }
  return html;
}

function findAllPages(dir = '.', rel = '') {
  const out = [];
  if (fs.existsSync(path.join(dir, 'index.html'))) {
    out.push(rel ? `${rel}/index.html` : 'index.html');
  }
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('.') || ['node_modules', 'css', 'js', 'scripts'].includes(entry.name)) continue;
    const subRel = rel ? `${rel}/${entry.name}` : entry.name;
    out.push(...findAllPages(path.join(dir, entry.name), subRel));
  }
  return out;
}

const pages = findAllPages();

for (const page of pages) {
  const isRoot = page === 'index.html';
  const slug = isRoot ? '' : path.dirname(page).replace(/\\/g, '/');
  const depth = isRoot ? 0 : slug.split('/').length;
  const prefix = depth === 0 ? '' : '../'.repeat(depth);
  let html = fs.readFileSync(page, 'utf8');

  // 1. Replace <header class="stitch-topnav">...</header>
  html = html.replace(/<header\s+class="stitch-topnav"[\s\S]*?<\/header>/i, buildHeader(prefix, slug));

  // 2. Replace <footer class="stitch-footer">...</footer>
  html = html.replace(/<footer\s+class="stitch-footer"[\s\S]*?<\/footer>/i, buildFooter(prefix));

  // 3. Remove duplicated #customizer-modal HTML (now runtime singleton in global-ui.min.js)
  html = stripCustomizerModal(html);

  // 4. Ensure global-ui.min.js is included once on every page (replace old inline nav/theme script if any)
  const uiTag = `<script src="${prefix}js/global-ui.min.js"></script>`;
  if (!html.includes('global-ui.min.js')) {
    // Strip legacy inline dropdown/footer scripts in about/contact/privacy/terms/index
    html = html.replace(/<script class="global-ui-script">[\s\S]*?<\/script>/i, '');
    html = html.replace('</body>', `    ${uiTag}\n</body>`);
  }

  // 5. Strip AI slop attributes (data-aos, data-tilt, clip-nick, anim-shimmer)
  html = html
    .replace(/\sdata-aos(?:-[a-z]+)?="[^"]*"/gi, '')
    .replace(/\sdata-tilt(?=="[^"]*")?/gi, '')
    .replace(/\bclip-nick\b/g, '')
    .replace(/\banim-shimmer\b/g, '');

  // 6. On index.html, remove bulky inline button background overrides on cards so CSS controls hover cleanly
  if (isRoot) {
    html = html.replace(
      /(<a href="[^"]+" class="kinetic-btn[^"]*" style="[^"]*?)background:\s*#[0-9a-fA-F]+;\s*color:\s*#[0-9a-fA-F]+;\s*font-weight:\s*800;\s*border-radius:\s*6px;/gi,
      '$1'
    );
  }

  fs.writeFileSync(page, html, 'utf8');
}

console.log(`Synced singleton header, footer, runtime modal, and minimalist cleanup across ${pages.length} pages.`);
