/* ==========================================================================
   SPACE COMPANY INC. — shell
   Everything around the game that comes from Synapse Inc.: the start menu,
   themes and display preferences, sound effects on every action, toasts,
   GitHub saving, and pausing whenever you leave.

   The start menu appears every time the app is opened or returned to, even
   after leaving for a second. While it's up (or while the app is in the
   background) the game is paused: nothing is simulated while you're away.
   ========================================================================== */
"use strict";

const $id = id => document.getElementById(id);
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const GUEST_KEY = "spacecompanyinc.guest", RESET_KEY = "spacecompanyinc.reset", AUTOPLAY_KEY = "spacecompanyinc.autoplay";

/* ---------- preferences (this device) ---------- */
const PREF_KEY = "spacecompanyinc.prefs";
const PREF_DEF = { theme: "midnight", crt: true, font: "plex", scale: 1, reduce: false, grid: true, corners: true,
  sound: true, vol: 0.8, mix: true, clickSounds: true };
let PREFS = (() => { try { return Object.assign({}, PREF_DEF, JSON.parse(localStorage.getItem(PREF_KEY) || "{}")); } catch (e) { return { ...PREF_DEF }; } })();
function savePrefs() { try { localStorage.setItem(PREF_KEY, JSON.stringify(PREFS)); } catch (e) {} }
function applyPrefs() {
  const h = document.documentElement;
  if (!THEMES.some(t => t.id === PREFS.theme)) PREFS.theme = "midnight";
  const th = THEMES.find(t => t.id === PREFS.theme);
  h.dataset.theme = PREFS.theme;
  h.classList.toggle("light", th.group === "light");
  h.classList.toggle("no-crt", !PREFS.crt);
  h.classList.toggle("reduce", !!PREFS.reduce);
  h.classList.toggle("no-grid", !PREFS.grid);
  h.classList.toggle("plain", !PREFS.corners);
  h.classList.remove("font-system", "font-grotesk", "font-mono");
  if (PREFS.font !== "plex") h.classList.add("font-" + PREFS.font);
  h.style.setProperty("--scale", PREFS.scale);
  AUDIO.on = !!PREFS.sound; AUDIO.mix = !!PREFS.mix; setVolume(PREFS.vol); setAudioSession();
  const bg = getComputedStyle(h).getPropertyValue("--bg").trim();
  const m = $id("metaTheme"); if (m && bg) m.setAttribute("content", bg);
}

/* ---------- icons ---------- */
const I = (d) => `<svg class="sci-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICON = {
  resources: I('<path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l8 4.6 8-4.6M12 12v9.2"/>'),
  research: I('<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)"/>'),
  solar: I('<circle cx="12" cy="12" r="4.5"/><ellipse cx="12" cy="12" rx="10" ry="3.6" transform="rotate(-20 12 12)"/>'),
  wonder: I('<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/>'),
  sol: I('<circle cx="12" cy="12" r="4"/><path d="M12 1.8v2.6M12 19.6v2.6M1.8 12h2.6M19.6 12h2.6M4.8 4.8l1.8 1.8M17.4 17.4l1.8 1.8M4.8 19.2l1.8-1.8M17.4 6.6l1.8-1.8"/>'),
  machine: I('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  interstellar: I('<path d="M12 12m-1.4 0a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0-2.8 0"/><path d="M12 3.5c4.7 0 8.5 2.2 8.5 5 0 2.4-2.7 4.3-6.5 4.9M12 20.5c-4.7 0-8.5-2.2-8.5-5 0-2.4 2.7-4.3 6.5-4.9"/>'),
  stargaze: I('<path d="M3 20l5-5M6.5 13.5l7-7 4 4-7 7z"/><path d="M13.5 6.5l2-2 4 4-2 2"/><path d="M19 15.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z"/>'),
  help: I('<circle cx="12" cy="12" r="9.5"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 .9c0 1.8-2.5 2.3-2.5 3.9M12 17.5h.01"/>'),
  more: I('<path d="M4 6h16M4 12h16M4 18h10"/>'),
  play: I('<path d="M7 4.5v15l12-7.5z"/>'),
  cloud: I('<path d="M7 18h10.5a4 4 0 0 0 .5-8 6 6 0 0 0-11.6 1.6A3.3 3.3 0 0 0 7 18z"/>'),
  rocket: I('<path d="M12 2.5c2.6 2.1 3.4 5.6 3.1 10.5H8.9C8.6 8.1 9.4 4.6 12 2.5z"/><path d="M8.9 10.5L6.5 13v3l2.6-1.6M15.1 10.5l2.4 2.5v3l-2.6-1.6"/><circle cx="12" cy="8" r="1.4"/><path d="M10.8 16.5c.3 1.8.7 2.8 1.2 4 .5-1.2.9-2.2 1.2-4"/>')
};
/* tab → icon */
const TAB_ICON = { resources: "resources", research: "research", solarSystem: "solar", wonder: "wonder", solCenterPage: "sol", machineTab: "machine",
  help: "help", more: "more", interstellarTab_pane: "interstellar", stargazeTab_pane: "stargaze" };

/* the app's logo: a basic rocket ship in the theme's colours */
const LOGO = (cls) => `<svg class="${cls || "logo"}" viewBox="0 0 512 512" aria-hidden="true">
  <defs><linearGradient id="lgR${cls || ""}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--cyan)"/><stop offset=".55" stop-color="var(--accent)"/><stop offset="1" stop-color="var(--accent2)"/></linearGradient></defs>
  <g class="stars" fill="var(--text)"><circle cx="96" cy="120" r="7"/><circle cx="418" cy="96" r="6"/><circle cx="430" cy="300" r="7"/><circle cx="82" cy="330" r="6"/><circle cx="388" cy="190" r="5"/></g>
  <g fill="none" stroke="url(#lgR${cls || ""})" stroke-linecap="round" stroke-linejoin="round">
    <path stroke-width="22" d="M256 62C318 112 336 196 330 330H182C176 196 194 112 256 62Z"/>
    <path stroke-width="20" d="M186 252L132 312V372L184 336"/><path stroke-width="20" d="M326 252L380 312V372L328 336"/>
    <path stroke-width="16" d="M256 300V372"/><path stroke-width="14" d="M212 126H300"/>
    <circle stroke-width="20" cx="256" cy="200" r="34"/><path stroke-width="20" d="M214 330V356H298V330"/></g>
  <path class="flame" d="M226 368C232 410 244 432 256 458C268 432 280 410 286 368Z" fill="var(--orange)"/>
  <circle cx="256" cy="200" r="15" fill="var(--text)"/></svg>`;

/* ---------- toasts and notifications ---------- */
function toast(title, text, kind, ms) {
  const box = $id("toasts"); if (!box) return null;
  const t = document.createElement("div"); t.className = "toast " + (kind || "");
  t.innerHTML = `<b>${esc(title)}</b>${esc(text)}`;
  box.prepend(t);
  while (box.children.length > 4) box.lastChild.remove();
  const handle = { state: "open", remove() { if (handle.state === "closed") return; handle.state = "closed"; t.classList.add("out"); setTimeout(() => t.remove(), 260); }, get() { return $(t); } };
  t.addEventListener("click", () => handle.remove());
  setTimeout(() => handle.remove(), ms || 4200);
  return handle;
}
/* what each of the game's notifications sounds like */
function notifySfx(title, kind) {
  const t = String(title || "");
  if (/^Achievement/i.test(t)) return "achieve";
  if (/^New Tab/i.test(t)) return "approve";
  if (/Storage Full/i.test(t)) return "alert";
  if (/Game Saved/i.test(t)) return "save";
  if (/Failed|Fail/i.test(t)) return "fail";
  if (/Successful/i.test(t)) return "approve";
  if (/Dark Matter/i.test(t)) return "shift";
  if (/Conversion/i.test(t)) return "coin";
  return kind === "success" ? "research" : "tick";
}
const SCI = {
  notify(title, text, kind) {
    sfx(notifySfx(title, kind));
    return toast(title, text, kind === "warning" ? "warn" : kind) || { state: "closed", remove() {}, get() { return $(); } };
  },
  linked: () => ghLinked(),
  onSaved() { GH.dirty = true; setLocalMeta({ savedAt: Date.now(), pushed: false }); updateSyncChip(); },
  /* Hard Reset: the page reloads into a new game, so nothing may be saved on the way out */
  onHardReset() { SCI.resetting = true; RUNNING = false; Game.paused = true; try { localStorage.setItem(RESET_KEY, "1"); localStorage.removeItem(LOCAL_META); } catch (e) {} },
  resetting: false,
  onGameReady: null
};
window.SCI = SCI;

/* ---------- modal ---------- */
let MODAL_CB = null;
function openModal(html, wide, onClose) {
  const m = $id("sciModal"); m.innerHTML = `<div class="mbox ${wide ? "wide" : ""}" role="dialog" aria-modal="true">${html}</div>`; m.hidden = false; MODAL_CB = onClose || null;
  sfx("open");
}
function closeModal() { const m = $id("sciModal"); if (m.hidden) return; m.hidden = true; m.innerHTML = ""; const cb = MODAL_CB; MODAL_CB = null; if (cb) cb(); }
function confirmBox(title, text, ok, danger) {
  return new Promise(res => {
    openModal(`<div class="mcode">Confirm</div><h2>${esc(title)}</h2><p class="desc" style="margin:8px 0 16px">${text}</p>
      <div class="row end"><button class="btn" data-sci="modal-no">Cancel</button><button class="btn ${danger ? "dng" : "pri"}" data-sci="modal-yes">${esc(ok || "OK")}</button></div>`, false, () => res(false));
    ACT["modal-yes"] = () => { MODAL_CB = null; closeModal(); res(true); };
    ACT["modal-no"] = () => closeModal();
  });
}

/* ---------- small renderers ---------- */
function sw(attrs, on) { return `<label class="switch"><input type="checkbox" ${attrs} ${on ? "checked" : ""}><i></i></label>`; }
function seg(name, opts, cur) { return `<div class="seg" role="tablist">${opts.map(o => `<button type="button" role="tab" class="${String(o[0]) === String(cur) ? "on" : ""}" data-sci="${name}" data-arg="${o[0]}">${o[1]}</button>`).join("")}</div>`; }
function sect(t) { return `<div class="sect"><h2>${t}</h2></div>`; }
const setRow = (label, sub, ctl) => `<div class="setrow"><span class="sl">${label}${sub ? `<small>${sub}</small>` : ""}</span>${ctl}</div>`;
const prefSw = k => sw(`data-sci="pref" data-arg="${k}"`, PREFS[k]);
function pageHead(code, title, sub) { return `<div class="page-h"><div><div class="code">${code}</div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}</div></div>`; }
function themeGrid() {
  const grp = (g, title) => `${sect(title)}<div class="theme-grid">${THEMES.filter(t => t.group === g).map(t => `<button class="theme-card ${PREFS.theme === t.id ? "on" : ""}" data-sci="theme" data-arg="${t.id}"><span class="dots">${t.dots.map(c => `<i style="background:${c}"></i>`).join("")}</span><span class="tn">${t.name}</span></button>`).join("")}</div>`;
  return grp("dark", `Dark themes · ${THEMES.filter(t => t.group === "dark").length}`) + grp("crt", "Terminal (CRT) themes") + grp("light", `Light themes · ${THEMES.filter(t => t.group === "light").length}`);
}

/* ---------- settings pages (More…) ---------- */
function renderAppearance() {
  const el = $id("sciAppearance"); if (!el) return;
  el.innerHTML = pageHead("SYS · Appearance", "Appearance", "Themes and display settings for this device.") + themeGrid() + sect("Display") + `<div class="panel">
    ${setRow("CRT effects", "Scanlines and phosphor glow on the terminal themes.", prefSw("crt"))}
    ${setRow("Star-grid background", "", prefSw("grid"))}
    ${setRow("Instrument corner marks", "Bracket marks on panel corners.", prefSw("corners"))}
    ${setRow("Reduce motion", "", prefSw("reduce"))}
    ${setRow("Interface font", "", `<select class="sel" data-sci-chg="font">${[["plex", "IBM Plex (default)"], ["system", "System"], ["grotesk", "Space Grotesk"], ["mono", "All monospace"]].map(o => `<option value="${o[0]}" ${PREFS.font === o[0] ? "selected" : ""}>${o[1]}</option>`).join("")}</select>`)}
    ${setRow("Interface size", "", seg("scale", [[0.9, "S"], [1, "M"], [1.1, "L"], [1.2, "XL"]], PREFS.scale))}</div>`;
}
function renderSound() {
  const el = $id("sciSound"); if (!el) return;
  el.innerHTML = pageHead("SYS · Sound", "Sound", "") + `<div class="panel">
    ${setRow("Sound effects", "Real-object sounds: glass vials, lab timers, rubber stamps, service bells, a centrifuge spinning up.", prefSw("sound"))}
    ${setRow("Play alongside other audio", "Keeps a video or music that's already playing going, with the game's sounds on top. On iPhone and iPad this follows the ring/silent switch.", prefSw("mix"))}
    ${setRow("Button and switch sounds", "", prefSw("clickSounds"))}
    ${setRow("Volume", "", `<input type="range" min="0" max="1" step="0.05" value="${PREFS.vol}" data-sci-chg="vol" style="width:160px">`)}
    ${setRow("Test", "", `<div class="row">${["pipette", "buy", "research", "approve", "alert", "shift"].map(k => `<button class="btn sm" data-sci="testsfx" data-arg="${k}">${k}</button>`).join("")}</div>`)}</div>`;
}
function renderGithub() {
  const el = $id("sciGithub"); if (!el) return;
  el.innerHTML = pageHead("SYS · Storage", "GitHub", "") + githubForm(false);
}
function githubForm(inMenu) {
  const c = GH.cfg;
  return `<div class="panel help">
    ${ghLinked() ? `<div class="row" style="margin-bottom:10px"><span class="led ${syncLabel().c}"></span><b class="mono">${esc(c.owner)}/${esc(c.repo)}</b><span class="muted mono small">${esc(c.branch || "")} · ${esc(c.path)}</span></div>` : `<p style="margin-top:0">Space Company Inc. saves your game to a GitHub repository you own, as <code>${esc(c.path)}</code>. Every save is a commit, so you can play on several devices and keep the full history.</p>`}
    <div class="grid" style="gap:10px;margin-top:8px">
      <label class="small muted">Repository (owner/name or URL)<input class="inp" id="ghRepo" value="${esc(c.owner && c.repo ? c.owner + "/" + c.repo : "")}" placeholder="your-name/space-company-saves" autocapitalize="off" autocorrect="off" spellcheck="false"></label>
      <label class="small muted">Access key (fine-grained token)<input class="inp" id="ghToken" type="password" placeholder="${c.token ? "leave empty to keep the saved key" : "github_pat_…"}" autocomplete="off"></label>
      <div class="grid g2" style="gap:10px"><label class="small muted">Branch (optional)<input class="inp" id="ghBranch" value="${esc(c.branch)}" placeholder="default branch"></label>
      <label class="small muted">Save file<input class="inp" id="ghPath" value="${esc(c.path)}"></label></div>
      <div class="row"><button class="btn pri" data-sci="ghlink" data-arg="${inMenu ? "menu" : ""}">${ghLinked() ? "Update link" : "Link repository"}</button>
        ${ghLinked() && !inMenu ? `<button class="btn" data-sci="ghsave">${ICON.cloud} Save now</button><button class="btn ghost dng" data-sci="ghunlink">Unlink</button>` : ""}
        <span class="small" id="ghMsg"></span></div>
    </div>
    ${!inMenu ? `<div class="hr"></div><div class="setrow"><span class="sl">Save to GitHub every<small>Also saves whenever you leave the game. A copy is always kept on this device (see Saving for the on-device autosave).</small></span>${seg("ghevery", [[60, "1 min"], [120, "2 min"], [300, "5 min"], [900, "15 min"]], c.every)}</div>
      <div class="kv"><span>Last saved to GitHub</span><span>${GH.lastSync ? new Date(GH.lastSync).toLocaleString() : "—"}</span></div>` : ""}
    <details style="margin-top:12px"><summary class="small acc" style="cursor:pointer">How to set it up (2 minutes)</summary><ol>
      <li>On github.com, create a <b>private</b> repository for your saves, e.g. <code>space-company-saves</code>. Use a separate repository from the game's code, so saves don't rebuild the website.</li>
      <li>Open <b>Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token</b>.</li>
      <li>Under <b>Repository access</b> choose <b>Only select repositories</b> and pick your saves repository.</li>
      <li>Under <b>Permissions → Repository permissions</b> set <b>Contents</b> to <b>Read and write</b>.</li>
      <li>Generate it, copy the key (it starts with <code>github_pat_</code>) and paste it above.</li></ol>
      <p>The key is stored only on this device and can only reach the repository you chose. You can revoke it on GitHub at any time.</p></details></div>`;
}
function renderSettingsPages() { renderAppearance(); renderSound(); renderGithub(); }

/* ---------- the start menu ---------- */
let RUNNING = false, LEFT = false, ACC_GH = 0;
const MENU = { busy: false, msg: "", err: "" };
const isGuest = () => localStorage.getItem(GUEST_KEY) === "1";

function showMenu() {
  RUNNING = false;
  Game.paused = true;
  closeModal();
  renderMenu();
  $id("menu").hidden = false;
  $id("game").setAttribute("aria-hidden", "true");
}
function renderMenu() {
  const state = localState(), linked = ghLinked(), have = !!state, reset = localStorage.getItem(RESET_KEY) === "1";
  const f = have ? saveFacts(state) : null, lm = localMeta();
  const when = lm.savedAt ? new Date(lm.savedAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "";
  let card = "";
  if (have) card = `<div class="menu-card"><div class="ph"><span class="led ${linked ? (GH.error ? "error" : "") : "warn"}"></span><span class="lbl">${linked ? "Linked: " + esc(GH.cfg.owner + "/" + GH.cfg.repo) : "Saved on this device only"}</span></div>
      <div class="kv"><span>Company</span><span>${esc(f.company)}</span></div>
      <div class="kv"><span>Time played</span><span>${fmtPlayed(f.played)}</span></div>
      <div class="kv"><span>Resources unlocked</span><span>${f.resources}</span></div>
      <div class="kv"><span>Technologies</span><span>${f.tech}</span></div>
      ${f.wonders ? `<div class="kv"><span>Wonders built</span><span>${f.wonders}</span></div>` : ""}
      ${f.rebirths ? `<div class="kv"><span>Rebirths</span><span>${f.rebirths}</span></div>` : ""}
      ${when ? `<div class="kv"><span>Last saved</span><span>${when}</span></div>` : ""}</div>`;
  else if (linked) card = `<div class="menu-card"><div class="ph"><span class="led"></span><span class="lbl">Linked: ${esc(GH.cfg.owner + "/" + GH.cfg.repo)}</span></div><p class="desc small">${reset ? "Starting over: the next save replaces the one in your repository." : "Continue to load your save from GitHub, or start a new company if there isn't one yet."}</p></div>`;
  let btns;
  if (MENU.busy) btns = `<div class="row" style="justify-content:center"><div class="spin"></div><span class="small muted">${esc(MENU.msg || "Syncing with GitHub…")}</span></div>`;
  else if (linked || isGuest() || have) btns = `<button class="btn pri lg" data-sci="menu-continue">${ICON.play} ${have || linked ? "Continue" : "Found Space Company Inc."}</button>
      ${!linked ? `<button class="btn lg" data-sci="menu-link">${ICON.cloud} Link GitHub repository</button>` : ""}`;
  else btns = `<button class="btn pri lg" data-sci="menu-link">${ICON.cloud} Link GitHub repository</button>
      <button class="btn ghost" data-sci="menu-guest">Try it first without GitHub</button>`;
  $id("menu").innerHTML = `<div class="menu-in">
    ${LOGO("menu-logo")}
    <div><div class="menu-title glowtxt">SPACE COMPANY INC.</div></div>
    <div class="menu-sub">Mission Control Console</div>
    ${card}
    <div class="menu-btns">${btns}
      <div class="row" style="justify-content:center"><button class="btn sm ghost" data-sci="menu-themes">Themes</button><button class="btn sm ghost" data-sci="menu-help">How to play</button>${linked ? `<button class="btn sm ghost" data-sci="menu-link">GitHub</button>` : ""}</div></div>
    ${MENU.err ? `<p class="small bad">${esc(MENU.err)}</p>` : ""}
    <div class="menu-foot"><span id="splashText">${esc(typeof splashText !== "undefined" ? splashText : "")}</span><br>PAUSED · time only passes while you play<br>Sound mixes with other audio · ${AUDIO.mix ? "on" : "off"}</div></div>`;
}
async function continueGame() {
  ensureAudio();
  MENU.err = "";
  const reset = localStorage.getItem(RESET_KEY) === "1";
  let reload = false;
  if (ghLinked() && !reset) {
    MENU.busy = true; MENU.msg = "Checking GitHub for a newer save…"; renderMenu();
    try {
      const remote = await ghLoad(), lm = localMeta(), local = localState();
      if (remote && remote.state && (!local || (remote.savedAt || 0) > (lm.savedAt || 0) + 500)) {
        localStorage.setItem(Game.SAVE_KEY, JSON.stringify(remote.state));
        setLocalMeta({ savedAt: remote.savedAt || Date.now(), pushed: true });
        GH.dirty = false;
        /* a game that's already running has to restart to load another save */
        if (Game.started) reload = true;
        else if (lm.savedAt) toast("Loaded from GitHub", `Newer save from ${remote.device || "another device"}.`);
      } else if (lm.savedAt && !lm.pushed) GH.dirty = true;
      GH.error = ""; GH.online = true;
    } catch (e) { GH.online = !e.net; GH.error = e.net ? "" : e.message; if (!e.net) MENU.err = e.message; }
  }
  if (reload) {
    try { sessionStorage.setItem(AUTOPLAY_KEY, "1"); } catch (e) {}
    MENU.msg = "Loading the newer save…"; renderMenu();
    location.reload();
    return;
  }
  if (!Game.started) {
    MENU.busy = true; MENU.msg = "Launching…"; renderMenu();
    SCI.onGameReady = () => { SCI.onGameReady = null; afterGameReady(reset); };
    Game.start();
    return;
  }
  MENU.busy = false;
  if (ghLinked() && GH.dirty) ghSave("sync from " + deviceName());
  startPlaying();
}
function afterGameReady(reset) {
  MENU.busy = false;
  decorate();
  renderSettingsPages();
  if (reset) {
    try { localStorage.removeItem(RESET_KEY); } catch (e) {}
    if (ghLinked()) ghSave("new company");
  } else if (!localState()) {
    Game.save(true);
    if (ghLinked()) ghSave("new company");
  } else if (ghLinked() && GH.dirty) ghSave("sync from " + deviceName());
  startPlaying();
}
function startPlaying() {
  $id("menu").hidden = true; $id("game").removeAttribute("aria-hidden");
  LEFT = false;
  ACC_GH = 0;
  Game.lastFixedUpdate = new Date().getTime();
  Game.paused = false;
  RUNNING = true;
  updateSyncChip();
  sfx("centrifuge");
}
/* leaving the app (even for a second): stop the clock, save, and show the start menu for the return */
function leave(reason) {
  if (LEFT) return;
  LEFT = true;
  const was = RUNNING;
  RUNNING = false;
  Game.paused = true;
  if (Game.started && was && !SCI.resetting) {
    Game.save(true);
    if (ghLinked()) ghSave("left the game", true);
  }
  showMenu();
}

/* GitHub autosave while playing, and the sync chip */
setInterval(() => {
  if (!RUNNING || document.hidden) return;
  ACC_GH += 1;
  if (ghLinked() && ACC_GH >= (GH.cfg.every || 120)) { ACC_GH = 0; ghSave("autosave"); }
}, 1000);
updateSyncChip = () => {
  const s = syncLabel(), led = $id("syncLed"), tx = $id("syncText");
  if (led) led.className = "led " + s.c;
  if (tx && tx.textContent !== s.t) tx.textContent = s.t;
};
setInterval(updateSyncChip, 2000);

/* ---------- decorations: logo, nav icons ---------- */
function decorate() {
  tintIcons();
  const b = $id("brandLogo"); if (b && !b.firstChild) b.innerHTML = LOGO("logo");
  document.querySelectorAll("#tabList > li > a").forEach(a => {
    if (a.querySelector(".sci-ic")) return;
    const key = (a.getAttribute("href") || "").replace("#", "");
    const ic = ICON[TAB_ICON[key]] || ICON.rocket;
    a.insertAdjacentHTML("afterbegin", ic);
    /* wrap the label text so it can be styled */
    [...a.childNodes].forEach(n => { if (n.nodeType === 3 && n.textContent.trim()) { const s = document.createElement("span"); s.className = "lbl"; s.textContent = n.textContent.trim(); n.replaceWith(s); } });
  });
}
new MutationObserver(() => decorate()).observe($id("tabList"), { childList: true, subtree: false });

/* the game's grey line-art icons, drawn in theme colours (a CSS mask of the same picture) */
const ICON_COLOR = { energy: "yellow", plasma: "purple", uranium: "green", lava: "red", oil: "orange", metal: "blue", gem: "accent2",
  charcoal: "muted", wood: "orange", silicon: "cyan", lunarite: "text", methane: "cyan", titanium: "blue", gold: "yellow", silver: "text",
  hydrogen: "cyan", helium: "accent2", ice: "cyan", meteorite: "orange", science: "accent", rocketFuel: "red", rocket: "accent" };
function tintIcons() {
  document.querySelectorAll('#game img[src^="Icons/"]:not(.tint), .modal img[src^="Icons/"]:not(.tint)').forEach(img => {
    const src = img.getAttribute("src");
    if (/achievementStar/.test(src)) return;   /* the gold stars keep their colour */
    const k = (src.match(/Icons\/(\w+?)Icon/) || [])[1];
    img.style.setProperty("--m", `url("${new URL(src, location.href).href}")`);
    img.style.setProperty("--ic", `var(--${ICON_COLOR[k] || "accent"})`);
    img.classList.add("tint");
  });
}
setInterval(tintIcons, 1500);

/* ---------- sounds for the game's own buttons ---------- */
const RES_IDS = Object.values(RESOURCE).concat(["darkMatter"]);
function snapshot() { const o = {}; for (const r of RES_IDS) { const v = window[r]; o[r] = typeof v === "number" ? v : 0; } return o; }
let CLICK = null;
function clickContext(el) {
  const btn = el.closest("button,.btn,[onclick],[onmousedown],input[type=checkbox],input[type=radio],label.btn,a[data-toggle],tr[data-toggle]");
  if (!btn || !btn.closest("#game")) return null;
  const on = (btn.getAttribute("onclick") || "") + " " + (btn.getAttribute("onmousedown") || "");
  const pane = btn.closest("#tabContent > .tab-pane");
  return { btn, on, pane: pane ? pane.id : "" };
}
document.addEventListener("click", ev => {
  ensureAudio();
  if (!RUNNING) { CLICK = null; return; }
  const c = clickContext(ev.target);
  CLICK = c ? Object.assign(c, { before: snapshot(), t: performance.now() }) : null;
}, true);
window.addEventListener("click", ev => {
  const c = CLICK; CLICK = null;
  if (!c || !RUNNING) return;
  const after = snapshot();
  let spent = false, gained = false;
  for (const r of RES_IDS) { const d = after[r] - c.before[r]; if (d < -1e-9) spent = true; else if (d > 1e-9) gained = true; }
  const on = c.on, b = c.btn;
  let k = null;
  if (b.closest("#tabList")) k = "page";
  else if (b.matches("tr[data-toggle]") || /active\w*Tab|navClicked/.test(on)) k = "tick";
  else if (b.matches("input[type=checkbox],input[type=radio],label.btn") || /toggle/i.test(on)) k = "toggle";
  else if (/gainResource/.test(on)) k = gained ? "pipette" : "error";
  else if (/destroy/i.test(on)) k = "close";
  else if (/Game\.(save|load)\b/.test(on)) k = "save";
  else if (/deleteSave/.test(on)) k = null;
  else if (/convert/i.test(on)) k = spent || gained ? "coin" : "error";
  else if (spent) {
    if (/^\s*unlock|purchaseTech/.test(on)) k = "research";
    else if (/Storage/.test(on)) k = "bottle";
    else if (/launch|explore|exploreSystem|invade|spy|absorb|rebuild|buildRocket/i.test(on)) k = "centrifuge";
    else if (/activate|achieve|Wonder|Portal|buildRing|buildSwarm|buildSphere|buildDyson|stargaze/i.test(on)) k = "approve";
    else if (c.pane === "research" || /unlock\w*Research|purchaseTech|research/i.test(on)) k = "research";
    else k = "buy";
  } else if (/^\s*(get|upgrade|build|buy|purchase|activate|achieve|launch|explore|unlock|rebuild|Game\.)/.test(on.trim()) || b.closest("#research .tab-content")) k = "error";
  if (k) sfx(k);
  else if (PREFS.clickSounds && SFX_LAST < c.t) sfx("tap");
});

/* ---------- shell actions ---------- */
function openMoreTab(sub) {
  const a = document.querySelector('#tabList a[href="#more"]'); if (a) $(a).tab("show");
  const r = document.querySelector(`#more tr[href="#${sub}"]`); if (r) $(r).tab("show");
}
const ACT = {
  "modal-close"() { closeModal(); },
  "menu-continue"() { continueGame(); },
  "menu-guest"() { ensureAudio(); localStorage.setItem(GUEST_KEY, "1"); continueGame(); },
  "menu-link"() { ensureAudio(); openModal(`<div class="mcode">Storage</div><h2>Link a GitHub repository</h2>${githubForm(true)}<div class="row end" style="margin-top:10px"><button class="btn ghost" data-sci="modal-close">Close</button></div>`, true); },
  "menu-themes"() { ensureAudio(); openModal(`<div class="mcode">Appearance</div><h2>Themes</h2>${themeGrid()}<div class="row end" style="margin-top:14px"><button class="btn pri" data-sci="modal-close">Done</button></div>`, true); },
  "menu-help"() { ensureAudio(); openModal(helpHTML(), true); },
  help() { const a = document.querySelector('#tabList a[href="#help"]'); if (a) { $(a).tab("show"); sfx("page"); } },
  github() { openMoreTab("sciGithubTab"); sfx("page"); },
  pause() { leave("pause"); LEFT = false; sfx("close"); },
  theme(el, a) { PREFS.theme = a; savePrefs(); applyPrefs(); sfx("tick"); document.querySelectorAll(".theme-card").forEach(c => c.classList.toggle("on", c.dataset.arg === a)); },
  pref(el, a) { PREFS[a] = el.checked; savePrefs(); applyPrefs(); if (a === "sound" && el.checked) ensureAudio(); sfx("toggle"); },
  scale(el, a) { PREFS.scale = +a; savePrefs(); applyPrefs(); renderAppearance(); },
  testsfx(el, a) { ensureAudio(); sfx(a); },
  ghevery(el, a) { GH.cfg.every = +a; saveGhCfg(); renderGithub(); },
  async ghlink(el, a) { await linkRepo(a === "menu"); },
  async ghsave() { const ok = await ghSave("manual save"); toast(ok ? "Saved to GitHub" : "Save failed", ok ? `${GH.cfg.owner}/${GH.cfg.repo}` : GH.error || "Offline: kept on this device."); sfx(ok ? "save" : "error"); renderGithub(); },
  async ghunlink() {
    if (!(await confirmBox("Unlink GitHub?", "The access key is removed from this device. Your saves stay in the repository, and the game keeps playing from this device's copy.", "Unlink", true))) return;
    GH.cfg.token = ""; saveGhCfg(); renderGithub(); updateSyncChip();
  }
};
async function linkRepo(inMenu) {
  const msg = t => { const m = $id("ghMsg"); if (m) m.textContent = t; };
  const raw = ($id("ghRepo").value || "").trim().replace(/\.git$/, "").replace(/^https?:\/\/github\.com\//i, "").replace(/^\/+|\/+$/g, "");
  const [owner, repo] = raw.split("/");
  if (!owner || !repo) { msg("Enter the repository as owner/name."); sfx("error"); return; }
  const token = ($id("ghToken").value || "").trim() || GH.cfg.token;
  if (!token) { msg("Paste an access key."); sfx("error"); return; }
  const old = { ...GH.cfg };
  GH.cfg = { ...GH.cfg, owner, repo, token, branch: ($id("ghBranch").value || "").trim(), path: ($id("ghPath").value || "").trim() || GH_DEF_PATH };
  GH.sha = null;
  msg("Checking…");
  try {
    await ghTest();
    const remote = await ghLoad();
    saveGhCfg(); localStorage.removeItem(GUEST_KEY);
    const local = localState();
    if (remote && remote.state) {
      const f = saveFacts(local), mine = f && f.played > 20;
      let load = true;
      if (mine) load = await confirmBox("A save already exists there", `The repository has a save from ${remote.savedAt ? new Date(remote.savedAt).toLocaleString() : "earlier"}${remote.device ? " (" + esc(remote.device) + ")" : ""}: ${esc(remote.summary || "")}. Load it? Choose Cancel to keep this device's game and overwrite it.`, "Load the GitHub save");
      if (load) {
        localStorage.setItem(Game.SAVE_KEY, JSON.stringify(remote.state));
        setLocalMeta({ savedAt: remote.savedAt || Date.now(), pushed: true }); GH.dirty = false;
        if (Game.started) { try { sessionStorage.setItem(AUTOPLAY_KEY, "1"); } catch (e) {} location.reload(); return; }
      } else if (Game.started) await ghSave("replaced from " + deviceName());
      else GH.dirty = true;
    } else if (Game.started) await ghSave("first save");
    else if (local) GH.dirty = true;
    GH.error = ""; toast("GitHub linked", `${owner}/${repo}`); sfx("approve");
    if (inMenu) { closeModal(); renderMenu(); } else { renderGithub(); }
    updateSyncChip();
  } catch (e) {
    GH.cfg = old; saveGhCfg(); msg(e.message || "Couldn't reach GitHub"); sfx("error");
  }
}
function helpHTML() {
  return `<div class="mcode">Briefing</div><h2>How to run Space Company Inc.</h2><div class="help">
    <p>You start from humble beginnings on Earth and work your way up to travelling between star systems, building Dyson Spheres and colonising the galaxy.</p>
    <ol><li><b>Resources</b>: gather Metal, Gems and Wood by hand, then build machines that produce them for you. Upgrade storage as it fills up.</li>
    <li><b>Research</b>: spend Science on technologies that unlock new resources, machines and tabs.</li>
    <li><b>Solar System</b>: launch a rocket and explore the planets for new resources.</li>
    <li><b>Wonders</b> and the <b>Sol Center</b>: build wonders, convert energy and plasma, and build a Dyson Swarm, Ring and Sphere.</li>
    <li><b>Interstellar</b> and <b>Stargaze</b>: travel to other stars, then rebirth for Dark Matter.</li></ol>
    <p>Time only passes while the game is open on screen: leaving takes you back to the start menu, and nothing runs while you're away. The full guide is in <b>Help / FAQ</b>.</p>
    <div class="row end" style="margin-top:12px"><button class="btn pri" data-sci="modal-close">Got it</button></div></div>`;
}

/* ---------- input ---------- */
document.addEventListener("click", ev => {
  const el = ev.target.closest("[data-sci]");
  const t = performance.now();
  if (el && el.tagName !== "INPUT") {
    const fn = ACT[el.dataset.sci];
    if (fn) { try { fn(el, el.dataset.arg, ev); } catch (e) { console.error(e); } }
    if (el.dataset.sci === "scale" || el.dataset.sci === "ghevery") sfx("tick");
  }
  if (ev.target.id === "sciModal") closeModal();
  /* every shell button, row and switch makes a sound: if its own action played none, a soft tap does */
  const any = ev.target.closest('#menu button,#sciModal button,#topbar button,#topbar .pill,.sci-page button,.sci-page summary,#sciModal summary');
  if (any && PREFS.clickSounds) setTimeout(() => { if (SFX_LAST < t) sfx("tap"); }, 0);
});
document.addEventListener("change", ev => {
  const el = ev.target;
  if (el.matches("input[type=checkbox][data-sci]")) { const fn = ACT[el.dataset.sci]; if (fn) fn(el, el.dataset.arg, ev); return; }
  const k = el.dataset.sciChg; if (!k) return;
  if (k === "font") { PREFS.font = el.value; savePrefs(); applyPrefs(); sfx("tick"); }
  else if (k === "vol") { PREFS.vol = +el.value; savePrefs(); applyPrefs(); sfx("tick"); }
});
document.addEventListener("input", ev => {
  const el = ev.target;
  if (el.dataset.sciChg === "vol") { PREFS.vol = +el.value; setVolume(PREFS.vol); }
});
document.addEventListener("keydown", ev => {
  if (ev.key === "Escape") { if (!$id("sciModal").hidden) closeModal(); }
  if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "s") { ev.preventDefault(); if (RUNNING && ghLinked()) ACT.ghsave(); else if (RUNNING) Game.save(); }
});
/* the game's own Bootstrap dialogs and tab changes */
$(document).on("shown.bs.modal", () => sfx("open"));
$(document).on("hidden.bs.modal", () => sfx("close"));
/* side-list rows (Bootstrap tabs on table rows) get a selected state */
$(document).on("shown.bs.tab", "tr[data-toggle]", ev => { $(ev.target).addClass("sci-on").siblings().removeClass("sci-on"); });

/* leaving, even briefly: pause and come back to the start menu */
document.addEventListener("visibilitychange", () => { if (document.hidden) leave("hidden"); });
window.addEventListener("pagehide", () => leave("pagehide"));
window.addEventListener("pageshow", e => { if (e.persisted) { LEFT = false; showMenu(); } });

/* ---------- boot ---------- */
(function boot() {
  applyPrefs();
  decorate();
  GH.dirty = !(localMeta().pushed);
  let auto = false;
  try { auto = sessionStorage.getItem(AUTOPLAY_KEY) === "1"; sessionStorage.removeItem(AUTOPLAY_KEY); } catch (e) {}
  if (auto && !document.hidden) {
    /* reloaded to load a newer save the player just chose: carry on straight into the game */
    $id("menu").hidden = false; MENU.busy = true; MENU.msg = "Launching…"; renderMenu();
    SCI.onGameReady = () => { SCI.onGameReady = null; afterGameReady(false); toast("Loaded from GitHub", "The newer save is ready."); };
    Game.start();
  } else showMenu();
  if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) navigator.serviceWorker.getRegistrations().then(rs => rs.forEach(r => r.unregister())).catch(() => {});
})();
