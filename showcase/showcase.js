/* Sigaint Design System v3.0 — DaisyUI v5 + Primer Living Showcase Interactivity */
(() => {
  const html = document.documentElement;
  const navLogo = document.getElementById('nav-logo');
  const footerMark = document.getElementById('footer-mark');
  const subbrandMark = document.getElementById('subbrand-mark');
  const bentoMark = document.getElementById('bento-mark');
  const toastWrap = document.getElementById('sc-toast-wrap');
  const toastMsg = document.getElementById('sc-toast-msg');

  let currentTheme = 'dark';
  let currentPattern = 'grid';
  let toastTimer = null;

  const DAISY_THEME_MAP = {
    light: 'sigaint-light',
    dark: 'sigaint-dark',
    light_high_contrast: 'sigaint-light-hc',
    dark_high_contrast: 'sigaint-dark-hc'
  };

  function showToast(msg) {
    toastMsg.textContent = msg;
    toastWrap.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastWrap.classList.add('hidden'), 2200);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied: ${text}`);
    } catch {
      showToast(text);
    }
  }

  function parseColorToRgb(str) {
    if (!str) return null;
    const s = str.trim();
    if (s.startsWith('#')) {
      const hex = s.slice(1);
      const full = hex.length === 3 ? hex.split('').map((c) => c + c).join('') : hex;
      return [
        parseInt(full.slice(0, 2), 16),
        parseInt(full.slice(2, 4), 16),
        parseInt(full.slice(4, 6), 16)
      ];
    }
    const m = s.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (m) return [+m[1], +m[2], +m[3]];
    return null;
  }

  function rgbToHex([r, g, b]) {
    return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
  }

  function relLum([r, g, b]) {
    const ch = [r, g, b].map((v) => {
      const n = v / 255;
      return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  }

  function contrastRatio(c1, c2) {
    if (!c1 || !c2) return null;
    const l1 = relLum(c1);
    const l2 = relLum(c2);
    const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
    return ((hi + 0.05) / (lo + 0.05)).toFixed(2);
  }

  function readCssColor(varName) {
    const probe = document.createElement('span');
    probe.style.color = `var(${varName})`;
    probe.style.display = 'none';
    document.body.appendChild(probe);
    const computed = getComputedStyle(probe).color;
    probe.remove();
    return parseColorToRgb(computed);
  }

  const SEMANTIC_SWATCHES = [
    { name: 'Page Canvas (base-200)', daisy: 'bg-base-200', cssVar: '--color-base-200', compareBg: null },
    { name: 'Card Surface (base-100)', daisy: 'bg-base-100', cssVar: '--color-base-100', compareBg: null },
    { name: 'Hairline (base-300)', daisy: 'border-base-300', cssVar: '--color-base-300', compareBg: null },
    { name: 'Terminal (neutral)', daisy: 'bg-neutral', cssVar: '--color-neutral', compareBg: null },
    { name: 'Primary Ink', daisy: 'text-base-content', cssVar: '--color-base-content', compareBg: '--color-base-100' },
    { name: 'Muted Ink', daisy: 'text-base-content/70', cssVar: '--fgColor-muted', compareBg: '--color-base-100' },
    { name: 'Arctic Primary', daisy: 'btn-primary', cssVar: '--color-primary', compareBg: '#FFFFFF' },
    { name: 'Arctic Info / Link', daisy: 'text-info', cssVar: '--color-info', compareBg: '--color-base-100' },
    { name: 'Ice Cyan Accent', daisy: 'badge-accent', cssVar: '--color-accent', compareBg: '--color-base-100' },
    { name: 'Emerald Success', daisy: 'badge-success', cssVar: '--color-success', compareBg: '--color-base-100' },
    { name: 'Amber Warning', daisy: 'badge-warning', cssVar: '--color-warning', compareBg: '--color-base-100' },
    { name: 'Crimson Error', daisy: 'badge-error', cssVar: '--color-error', compareBg: '--color-base-100' }
  ];

  function renderSwatches() {
    const container = document.getElementById('semantic-swatches');
    container.innerHTML = '';
    for (const item of SEMANTIC_SWATCHES) {
      const rgb = readCssColor(item.cssVar);
      const hex = rgb ? rgbToHex(rgb) : '—';
      let badgeHtml = '';
      if (item.compareBg && rgb) {
        const bgRgb = item.compareBg.startsWith('#')
          ? parseColorToRgb(item.compareBg)
          : readCssColor(item.compareBg);
        const ratio = contrastRatio(rgb, bgRgb);
        if (ratio) {
          const grade = +ratio >= 7 ? 'AAA' : +ratio >= 4.5 ? 'AA' : 'LG';
          badgeHtml = `<span class="badge badge-soft badge-success badge-xs font-mono">${ratio}:1 ${grade}</span>`;
        }
      }
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'flex items-center gap-3 p-2.5 bg-base-100 border border-base-300 hover:border-primary rounded-box cursor-pointer text-left transition-colors';
      btn.innerHTML = `
        <span class="w-10 h-10 rounded-field border border-base-300 shrink-0" style="background:var(${item.cssVar});"></span>
        <span class="min-w-0 flex-1">
          <div class="text-xs font-semibold truncate">${item.name}</div>
          <div class="font-mono text-[11px] text-base-content/65 truncate">${item.daisy}</div>
          <div class="flex items-center gap-1.5 mt-1 font-mono text-[11px]">
            <span>${hex}</span>
            ${badgeHtml}
          </div>
        </span>`;
      btn.addEventListener('click', () => copyText(`${item.daisy} (${item.cssVar})`));
      container.appendChild(btn);
    }
  }

  const RAMPS = ['obsidian', 'arctic', 'signal', 'emerald', 'amber', 'crimson', 'violet'];
  function renderRamps() {
    const host = document.getElementById('primitive-ramps');
    host.innerHTML = '';
    for (const ramp of RAMPS) {
      const row = document.createElement('div');
      row.className = 'grid grid-cols-[64px_repeat(5,1fr)] md:grid-cols-[88px_repeat(10,1fr)] gap-1 items-center';
      const label = document.createElement('div');
      label.className = 'font-mono text-xs text-base-content/65';
      label.textContent = ramp;
      row.appendChild(label);

      for (let i = 0; i <= 9; i++) {
        const v = `--base-color-${ramp}-${i}`;
        const rgb = readCssColor(v);
        const hex = rgb ? rgbToHex(rgb) : '';
        const ink = rgb && relLum(rgb) > 0.38 ? '#0D131A' : '#FFFFFF';
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'h-8 rounded border border-base-300 cursor-pointer grid place-items-center text-[10px] font-semibold font-mono';
        cell.style.background = `var(${v})`;
        cell.style.color = ink;
        cell.title = `${v}: ${hex}`;
        cell.textContent = String(i);
        cell.addEventListener('click', () => copyText(`${hex} (${v})`));
        row.appendChild(cell);
      }
      host.appendChild(row);
    }
  }

  function updatePatternStage() {
    const isDark = currentTheme.startsWith('dark');
    const variant = isDark ? 'dark' : 'light';
    const layer = document.getElementById('pattern-layer');
    const slider = document.getElementById('pattern-opacity');
    const valEl = document.getElementById('pattern-opacity-val');
    const fileMap = {
      grid: `../assets/patterns/svg/sigaint-pattern-grid-${variant}.svg`,
      blueprint: `../assets/patterns/svg/sigaint-pattern-blueprint-${variant}.svg`,
      'signal-arcs': `../assets/patterns/svg/sigaint-pattern-signal-arcs-${variant}.svg`
    };
    const sizeMap = {
      grid: '96px 96px',
      blueprint: '128px 128px',
      'signal-arcs': '480px 480px'
    };
    layer.style.backgroundImage = `url("${fileMap[currentPattern]}")`;
    layer.style.backgroundSize = sizeMap[currentPattern];
    layer.style.backgroundPosition = currentPattern === 'signal-arcs' ? 'center' : 'top left';
    layer.style.backgroundRepeat = currentPattern === 'signal-arcs' ? 'no-repeat' : 'repeat';
    layer.style.opacity = String(Number(slider.value) / 100);
    valEl.textContent = `${slider.value}%`;
  }

  function setButtonActive(selector, matchAttr, activeVal) {
    document.querySelectorAll(selector).forEach((b) => {
      const active = b.dataset[matchAttr] === activeVal;
      b.classList.toggle('btn-primary', active);
      b.classList.toggle('btn-ghost', !active);
    });
  }

  function applyTheme(theme) {
    currentTheme = theme;
    const isDark = theme.startsWith('dark');
    html.setAttribute('data-theme', DAISY_THEME_MAP[theme] || 'sigaint-dark');
    html.setAttribute('data-color-mode', isDark ? 'dark' : 'light');
    if (isDark) html.setAttribute('data-dark-theme', theme);
    else html.setAttribute('data-light-theme', theme);

    const suffix = isDark ? 'dark' : 'light';
    navLogo.src = `../assets/logos/svg/sigaint-horizontal-${suffix}.svg`;
    footerMark.src = `../assets/logos/svg/sigaint-mark-${suffix}.svg`;
    subbrandMark.src = `../assets/logos/svg/sigaint-mark-${suffix}.svg`;
    if (bentoMark) bentoMark.src = `../assets/logos/svg/sigaint-mark-${suffix}.svg`;

    setButtonActive('.sc-theme-btn', 'setTheme', theme);
    renderSwatches();
    updatePatternStage();
  }

  function applyDensity(density) {
    const compact = density === 'compact';
    html.setAttribute('data-density', density);
    setButtonActive('.sc-density-btn', 'setDensity', density);

    document.querySelectorAll('[data-density-btn]').forEach((el) => {
      el.classList.toggle('btn-sm', compact);
      el.classList.toggle('btn-md', !compact);
    });
    document.querySelectorAll('[data-density-input]').forEach((el) => {
      el.classList.toggle('input-sm', compact);
      el.classList.toggle('input-md', !compact);
    });
    document.querySelectorAll('[data-density-select]').forEach((el) => {
      el.classList.toggle('select-sm', compact);
      el.classList.toggle('select-md', !compact);
    });
    document.querySelectorAll('[data-density-table]').forEach((el) => {
      el.classList.toggle('table-sm', compact);
      el.classList.toggle('table-md', !compact);
    });
    document.querySelectorAll('[data-density-card]').forEach((el) => {
      el.classList.toggle('card-sm', compact);
      el.classList.toggle('card-md', !compact);
    });
    document.querySelectorAll('[data-density-badge]').forEach((el) => {
      el.classList.toggle('badge-sm', compact);
      el.classList.toggle('badge-md', !compact);
    });
  }

  // Wire Theme & Density Controls
  document.querySelectorAll('.sc-theme-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.setTheme));
  });
  document.querySelectorAll('.sc-density-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyDensity(btn.dataset.setDensity));
  });

  // Clearspace toggle
  document.getElementById('clearspace-toggle').addEventListener('change', (e) => {
    document.getElementById('brand').classList.toggle('show-clearspace', e.target.checked);
  });

  // Sub-brand builder
  const sbNameIn = document.getElementById('subbrand-name-input');
  const sbBadgeIn = document.getElementById('subbrand-badge-input');
  const sbNameOut = document.getElementById('subbrand-name-out');
  const sbBadgeOut = document.getElementById('subbrand-badge-out');
  sbNameIn.addEventListener('input', () => {
    sbNameOut.textContent = sbNameIn.value.trim() || 'Product';
  });
  sbBadgeIn.addEventListener('input', () => {
    const v = sbBadgeIn.value.trim();
    sbBadgeOut.textContent = v;
    sbBadgeOut.style.display = v ? 'inline-flex' : 'none';
  });

  // Pattern playground
  document.querySelectorAll('.sc-pat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentPattern = btn.dataset.pattern;
      setButtonActive('.sc-pat-btn', 'pattern', currentPattern);
      updatePatternStage();
    });
  });
  document.getElementById('pattern-opacity').addEventListener('input', updatePatternStage);
  document.getElementById('copy-pattern-css').addEventListener('click', () => {
    const v = currentTheme.startsWith('dark') ? 'dark' : 'light';
    const op = (Number(document.getElementById('pattern-opacity').value) / 100).toFixed(2);
    copyText(`background-image: url("assets/patterns/svg/sigaint-pattern-${currentPattern}-${v}.svg"); opacity: ${op};`);
  });

  // Quick action dropdown toast demo (closes native popover)
  const actionsPop = document.getElementById('node-actions-pop');
  document.querySelectorAll('.sc-action-item').forEach((el) => {
    el.addEventListener('click', () => {
      showToast(el.dataset.toast || 'Action triggered');
      if (actionsPop && actionsPop.matches(':popover-open')) actionsPop.hidePopover();
    });
  });

  // Native DaisyUI modals (AI quick-start + Primer destructive confirmation)
  const modal = document.getElementById('ai-modal');
  document.getElementById('open-modal-btn').addEventListener('click', () => modal.showModal());

  const revokeModal = document.getElementById('revoke-modal');
  ['open-revoke-modal-btn', 'open-revoke-modal-btn-2'].forEach((id) => {
    const el = document.getElementById(id);
    if (el && revokeModal) el.addEventListener('click', () => revokeModal.showModal());
  });

  // Keyboard shortcut Shift+T to cycle Light / Dark
  document.addEventListener('keydown', (e) => {
    if (e.shiftKey && e.key === 'T' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
      showToast(`Switched theme -> ${DAISY_THEME_MAP[currentTheme]}`);
    }
  });

  // Live tabular-nums ticker
  const rpsEl = document.getElementById('live-rps');
  const p99El = document.getElementById('live-p99');
  setInterval(() => {
    const rps = 14600 + Math.floor(Math.random() * 480);
    const p99 = (3.85 + Math.random() * 0.75).toFixed(2);
    rpsEl.textContent = rps.toLocaleString();
    p99El.textContent = `${p99}ms`;
  }, 1800);

  // Initial render
  renderRamps();
  applyDensity('compact');
  applyTheme('dark');
})();
