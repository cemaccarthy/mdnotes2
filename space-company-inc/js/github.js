/* ==========================================================================
   SPACE COMPANY INC. — GitHub save
   Like Synapse Inc. and mdnotes, the game's data lives in a GitHub repository
   you link: one JSON file (space-company-inc/save.json by default) committed
   with the Contents API. A working copy is kept on the device so the game
   opens instantly and survives a lost connection; whichever copy is newer
   wins when you return. The access key is stored only on this device.
   ========================================================================== */
"use strict";

const GH_CFG_KEY = "spacecompanyinc.github", LOCAL_META = "spacecompanyinc.savemeta";
const GH_DEF_PATH = "space-company-inc/save.json";
const GH = { cfg: loadGhCfg(), sha: null, syncing: false, lastSync: 0, error: "", online: true, dirty: false, remoteSavedAt: 0 };

function loadGhCfg() {
  const def = { token: "", owner: "", repo: "", branch: "", path: GH_DEF_PATH, every: 120 };
  try { return Object.assign(def, JSON.parse(localStorage.getItem(GH_CFG_KEY) || "{}")); }
  catch (e) { return def; }
}
function saveGhCfg() { try { localStorage.setItem(GH_CFG_KEY, JSON.stringify(GH.cfg)); } catch (e) {} }
const ghLinked = () => !!(GH.cfg.token && GH.cfg.owner && GH.cfg.repo);
const ghRepoPath = () => `/repos/${encodeURIComponent(GH.cfg.owner)}/${encodeURIComponent(GH.cfg.repo)}`;
const ghFilePath = () => String(GH.cfg.path || GH_DEF_PATH).replace(/^\/+/, "").split("/").map(encodeURIComponent).join("/");

class GhError extends Error { constructor(m, status, net) { super(m); this.status = status; this.net = net; } }
async function ghApi(method, path, body, opts) {
  let r;
  try {
    r = await fetch("https://api.github.com" + path, Object.assign({
      method, cache: "no-store",
      headers: { "Accept": "application/vnd.github+json", "Authorization": "Bearer " + GH.cfg.token, "X-GitHub-Api-Version": "2022-11-28",
        ...(body ? { "Content-Type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined
    }, opts || {}));
  } catch (e) { throw new GhError("You're offline", 0, true); }
  if (!r.ok) {
    let msg = ""; try { msg = (await r.json()).message || ""; } catch (_) {}
    if (r.status === 401) msg = "GitHub rejected the access key (it may have expired)";
    else if (r.status === 403 && /not accessible|permission/i.test(msg)) msg = "The access key can't change this repository: give it Contents: Read and write";
    throw new GhError(msg || ("GitHub error " + r.status), r.status, false);
  }
  return r.status === 204 ? null : r.json();
}
/* UTF-8 safe base64 */
function toB64(str) { const u8 = new TextEncoder().encode(str); let s = ""; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); }
function fromB64(b) { const bin = atob(String(b).replace(/\s/g, "")); return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))); }

/* check a repository and key; fills in the default branch */
async function ghTest() {
  const info = await ghApi("GET", ghRepoPath());
  if (!GH.cfg.branch) GH.cfg.branch = info.default_branch || "main";
  if (info.permissions && info.permissions.push === false) throw new GhError("This key can read the repository but not write to it", 403, false);
  return info;
}
/* the save file in the repository, or null if there isn't one yet */
async function ghLoad() {
  try {
    const q = GH.cfg.branch ? "?ref=" + encodeURIComponent(GH.cfg.branch) : "";
    const f = await ghApi("GET", `${ghRepoPath()}/contents/${ghFilePath()}${q}`);
    GH.sha = f.sha;
    let text = f.content ? fromB64(f.content) : "";
    if (!text && f.git_url) { const b = await ghApi("GET", `${ghRepoPath()}/git/blobs/${f.sha}`); text = fromB64(b.content); }
    const data = JSON.parse(text);
    GH.remoteSavedAt = data.savedAt || 0;
    return data;
  } catch (e) {
    if (e.status === 404 || (e.status === 409 && /empty/i.test(e.message))) { GH.sha = null; return null; }
    throw e;
  }
}

/* ---------- the save envelope ---------- */
function deviceName() {
  const ua = navigator.userAgent;
  return /iPad/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) ? "iPad" : /iPhone/.test(ua) ? "iPhone" : /Android/.test(ua) ? "Android" : /Mac/.test(ua) ? "Mac" : /Windows/.test(ua) ? "Windows" : "Browser";
}
function fmtPlayed(sec) {
  sec = Math.floor(sec || 0);
  const d = Math.floor(sec / 86400), h = Math.floor(sec % 86400 / 3600), m = Math.floor(sec % 3600 / 60);
  return d ? `${d}d ${h}h` : h ? `${h}h ${m}m` : `${m}m`;
}
/* facts about a save, read straight from its JSON (no need to load the game) */
function saveFacts(state) {
  if (!state) return null;
  const st = (state.statistics && state.statistics.entries) || {};
  const v = id => (st[id] && st[id].va) || 0;
  return {
    company: (state.companyName || "Space") + " Company",
    played: v("timePlayed"),
    tech: v("techResearched"),
    tabs: v("tabsUnlocked") || 1,
    resources: v("resourcesUnlocked") || 3,
    wonders: v("wondersBuilt"),
    rebirths: v("rebirthCount"),
    rocket: !!state.rocketLaunched
  };
}
function saveSummary(state) {
  const f = saveFacts(state); if (!f) return "";
  return `${f.company} · ${fmtPlayed(f.played)} played · ${f.resources} resources · ${f.tech} technologies${f.rebirths ? " · " + f.rebirths + " rebirths" : ""}`;
}
/* the game's own save (written by Game.save) */
function localState() { try { return JSON.parse(localStorage.getItem(Game.SAVE_KEY) || "null"); } catch (e) { return null; } }
function localMeta() { try { return JSON.parse(localStorage.getItem(LOCAL_META) || "{}"); } catch (e) { return {}; } }
function setLocalMeta(m) { try { localStorage.setItem(LOCAL_META, JSON.stringify(m)); } catch (e) {} }
function envelope(state, savedAt) {
  return { app: "space-company-inc", format: 1, savedAt: savedAt || Date.now(), device: deviceName(), summary: saveSummary(state), state };
}

/* commit the save to GitHub. keepalive: used when the app is being left */
async function ghSave(reason, keepalive) {
  if (!ghLinked() || !Game.started) return false;
  if (GH.syncing && !keepalive) { GH.again = true; return false; }
  GH.syncing = true; updateSyncChip();
  const state = Game.save(true);
  const env = envelope(state);
  const text = JSON.stringify(env);
  const f = saveFacts(state);
  const body = { message: `Space Company Inc. save: ${reason || "autosave"} (${f.company}, ${fmtPlayed(f.played)} played)`, content: toB64(text) };
  if (GH.cfg.branch) body.branch = GH.cfg.branch;
  if (GH.sha) body.sha = GH.sha;
  const ka = keepalive && text.length < 45000 ? { keepalive: true } : undefined;
  try {
    let r;
    try { r = await ghApi("PUT", `${ghRepoPath()}/contents/${ghFilePath()}`, body, ka); }
    catch (e) {
      /* the file changed elsewhere (another device): this device is the one being played, so it wins */
      if (e.status === 409 || e.status === 422) {
        try { await ghLoad(); } catch (_) {}
        if (GH.sha) body.sha = GH.sha; else delete body.sha;
        r = await ghApi("PUT", `${ghRepoPath()}/contents/${ghFilePath()}`, body, ka);
      } else throw e;
    }
    GH.sha = r && r.content ? r.content.sha : GH.sha;
    GH.lastSync = Date.now(); GH.error = ""; GH.online = true; GH.dirty = false; GH.remoteSavedAt = env.savedAt;
    setLocalMeta({ savedAt: env.savedAt, pushed: true });
    return true;
  } catch (e) {
    GH.online = !e.net; GH.error = e.net ? "" : e.message; GH.dirty = true;
    setLocalMeta({ savedAt: env.savedAt, pushed: false });
    return false;
  } finally {
    GH.syncing = false; updateSyncChip();
    if (GH.again && !keepalive) { GH.again = false; setTimeout(() => ghSave("autosave"), 1500); }
  }
}
function syncLabel() {
  if (!ghLinked()) return { t: "device only", c: "warn" };
  if (GH.syncing) return { t: "saving…", c: "busy" };
  if (GH.error) return { t: "GitHub error", c: "error" };
  if (!GH.online) return { t: "offline · saved on device", c: "warn" };
  if (GH.dirty) return { t: "unsaved changes", c: "warn" };
  return { t: GH.lastSync ? "saved " + new Date(GH.lastSync).toTimeString().slice(0, 5) : "linked", c: "ok" };
}
let updateSyncChip = () => {};
