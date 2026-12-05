// Vinod's Galaxy page (Priya 12/5), served at /family. Two tabs: Feed (Priya's Instagram look, family posts only,
// no photos yet) and Ask (instant answers from the pool, else Genie within ~20 minutes).
// Everything it shows comes from Supabase AFTER he signs in with an emailed link; the database's row rules decide
// what each person sees (Vinod: family posts only; never money, health, career, gifts, approvals or her to-dos).
// The URL and the publishable key are filled in from Vercel environment variables at request time: no keys in this repo.

export function familyPage(url, key) {
  const cfg = JSON.stringify({ url, key }).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex">
<title>Galaxy · Family</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&display=swap" rel="stylesheet">
<style>
:root{--bg:#F2F3F7;--surface:#FFFFFF;--ink:#181A2E;--muted:#6A6E86;--line:#E1E3EC;--accent:#2F6FD6;--ok:#1F7A4D;
  --display:"Bricolage Grotesque","Avenir Next","Segoe UI",system-ui,sans-serif;--col:520px}
@media (prefers-color-scheme:dark){:root{--bg:#0D0E18;--surface:#161828;--ink:#ECEDF5;--muted:#9A9DB6;--line:#262941;--accent:#8AA8FF;--ok:#5FC08F}}
*{box-sizing:border-box}[hidden]{display:none!important}
body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;-webkit-text-size-adjust:100%}
main{max-width:var(--col);margin:0 auto;padding:0 0 calc(72px + env(safe-area-inset-bottom))}
.top{position:sticky;top:0;z-index:5;background:color-mix(in oklab,var(--bg) 88%,transparent);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
  display:flex;align-items:center;justify-content:space-between;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;border-bottom:1px solid var(--line)}
.top h1{font-family:var(--display);font-weight:800;font-size:24px;margin:0;letter-spacing:-.02em}
.top .meta{color:var(--muted);font-size:12px;display:flex;align-items:center;gap:6px}
.live{width:8px;height:8px;border-radius:50%;background:var(--muted)}.live.on{background:var(--ok)}
button{font:inherit;cursor:pointer}
.link{background:none;border:0;color:var(--accent);padding:0;font-size:13px;font-weight:600}
.sec{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:18px 16px 8px}
/* the post, as on Priya's feed */
.post{background:var(--surface);border-block:1px solid var(--line);margin:0 0 12px}
@media (min-width:540px){.post{border:1px solid var(--line);border-radius:16px;overflow:hidden;margin:0 10px 14px}}
.phead{display:flex;align-items:center;gap:10px;padding:10px 14px}
.av{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-size:18px;line-height:1;flex:none;
  background:color-mix(in oklab,var(--c) 18%,var(--surface));box-shadow:0 0 0 2px var(--surface),0 0 0 3.5px var(--c)}
.who{font-weight:700;font-size:14px;line-height:1.2}.place{color:var(--muted);font-size:12px}
.tile{position:relative;overflow:hidden;min-height:260px;display:flex;flex-direction:column;justify-content:flex-end;gap:10px;padding:72px 22px 24px;color:#fff;
  background:radial-gradient(circle at 88% 12%,transparent 0 58px,rgba(255,255,255,.16) 59px 60px,transparent 61px),
    radial-gradient(circle at 88% 12%,transparent 0 104px,rgba(255,255,255,.10) 105px 106px,transparent 107px),
    radial-gradient(circle at 88% 12%,rgba(255,255,255,.95) 0 3px,transparent 4px),
    linear-gradient(155deg,color-mix(in oklab,var(--c) 88%,#000) 0%,color-mix(in oklab,var(--c) 52%,#000) 100%)}
.tile .tem{position:absolute;top:20px;left:22px;font-size:32px}
.tile .eb{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;opacity:.85}
.tile .big{font-family:var(--display);font-weight:800;font-size:clamp(28px,8.5vw,42px);line-height:1;letter-spacing:-.02em;text-wrap:balance;overflow-wrap:anywhere}
.tile .sub{font-size:16px;font-weight:500;opacity:.92;text-wrap:balance}
.tile ul{list-style:none;margin:4px 0 0;padding:0;display:flex;flex-direction:column;gap:5px;font-size:14px}
.tile li{display:flex;gap:8px;align-items:baseline}
.tile li::before{content:"";flex:0 0 6px;height:6px;border-radius:50%;background:rgba(255,255,255,.75);transform:translateY(-2px)}
.body{padding:10px 14px 12px}
.cap{font-size:14.5px;overflow-wrap:anywhere}.cap b{margin-right:4px}
.links{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:8px}.links a{color:var(--accent);font-size:14px;font-weight:600;text-decoration:none}
.when{color:var(--muted);font-size:12px;margin-top:6px}
.you-tag{display:inline-block;font-size:11px;font-weight:700;color:var(--accent);background:color-mix(in oklab,var(--accent) 12%,transparent);border-radius:999px;padding:2px 8px;margin-left:6px}
.post.new{box-shadow:0 0 0 2px var(--ok)}
/* Ask */
.card{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:14px;margin:0 10px 12px}
textarea,input{width:100%;padding:12px;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);font:inherit}
textarea{min-height:76px;resize:vertical}
.row{display:flex;gap:10px;align-items:center;margin-top:10px}.row .hint{flex:1;color:var(--muted);font-size:12.5px}
.go{border:0;border-radius:12px;background:var(--accent);color:#fff;font-weight:700;padding:11px 18px}
.q{font-weight:700}.a{margin-top:6px;white-space:pre-wrap}.wait{color:var(--muted);font-style:italic;margin-top:6px}
.empty{color:var(--muted);text-align:center;padding:28px 16px}
/* bottom tabs */
.tabs{position:fixed;left:0;right:0;bottom:0;z-index:6;background:color-mix(in oklab,var(--surface) 92%,transparent);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
  border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom)}
.tabs .in{max-width:var(--col);margin:0 auto;display:flex}
.tab{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:9px 0 8px;font-size:11px;font-weight:600;color:var(--muted);background:none;border:0;position:relative}
.tab svg{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.tab[aria-selected="true"]{color:var(--ink)}
.tab .dot{position:absolute;top:7px;left:calc(50% + 8px);width:9px;height:9px;border-radius:50%;background:#D8453B}
</style></head><body><main>
<div class="top"><h1>Galaxy</h1><div class="meta"><span id="dot" class="live"></span><span id="who"></span><button id="out" class="link" hidden>Sign out</button></div></div>

<section id="signin" hidden>
  <div class="card" style="margin-top:16px">
    <div class="q" style="font-size:17px">Sign in</div>
    <p class="wait" style="font-style:normal">Enter your email and we'll send you a sign-in link. No password.</p>
    <form id="f"><input id="email" type="email" autocomplete="email" placeholder="you@example.com" required>
    <div class="row"><span id="msg" class="hint"></span><button class="go">Send link</button></div></form>
  </div>
</section>

<section id="feedTab" hidden>
  <div id="feed"></div>
</section>

<section id="askTab" hidden>
  <div class="sec">Ask Galaxy</div>
  <div class="card">
    <form id="ask"><textarea id="qtext" placeholder="What's for dinner Thursday? Who has drop-off Friday?" maxlength="1000" required></textarea>
    <div class="row"><span class="hint">If the plan has it, you'll see it right away. Anything else, Galaxy answers within about 20 minutes.</span><button class="go">Ask</button></div></form>
  </div>
  <div id="found" hidden></div>
  <div class="sec" id="qsHead" hidden>Your questions</div>
  <div id="qs"></div>
</section>
</main>
<nav class="tabs" id="tabs" hidden><div class="in">
  <button class="tab" data-tab="feed" aria-selected="true"><svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>Feed</button>
  <button class="tab" data-tab="ask" aria-selected="false"><svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/></svg>Ask<span class="dot" id="askDot" hidden></span></button>
</div></nav>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"></script>
<script>
const CFG = ${cfg};
const AGENTS = {dory:["Dory","🐠","#2F7DE1"], poppins:["Mary Poppins","☂️","#C8434B"], remy:["Remy","🍳","#4E8F4A"], mirabel:["Mirabel","🦋","#B4459B"],
  moana:["Moana","🌊","#1F9A93"], pluto:["Pluto","🐶","#C27A2C"], belle:["Belle","🌹","#B98A22"], genie:["Genie","🧞","#2F6FD6"], sebastian:["Sebastian","🦀","#D5562F"]};
const agentOf = k => AGENTS[k] || [k ? k[0].toUpperCase() + k.slice(1) : "Galaxy", "✨", "#5F78CF"];
const $ = s => document.querySelector(s);
const store = {get(k){try{return localStorage.getItem(k)}catch(e){return null}}, set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
function el(tag, cls, text){ const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function ago(t){ const s = Math.max(0, (Date.now() - new Date(t)) / 1000); return s < 90 ? "just now" : s < 5400 ? Math.round(s/60) + " min ago" : s < 129600 ? Math.round(s/3600) + " h ago" : Math.round(s/86400) + " d ago"; }
function day(d){ return new Date(d + "T12:00").toLocaleDateString(undefined, {weekday:"short", month:"short", day:"numeric"}); }

if (!window.supabase || !CFG.url || !CFG.key){ document.body.textContent = "Galaxy isn't set up here yet."; throw new Error("no config"); }
const db = window.supabase.createClient(CFG.url, CFG.key);
let me = null, fresh = new Set(), chan = null, tab = store.get("tab") || "feed";

function postCard(p){
  const t = p.tile || {}, b = p.body || {}, [name, emo, color] = agentOf(p.agent);
  const c = el("article", "post" + (fresh.has(p.id) ? " new" : "")); c.style.setProperty("--c", color);
  const h = el("div", "phead"), av = el("div", "av", emo), w = el("div");
  const who = el("div", "who", name); if (p.for_vinod) who.append(el("span", "you-tag", "For you"));
  w.append(who, el("div", "place", (b.place || t.eyebrow || "").replace(/^\\S+\\s/, "")));
  h.append(av, w); c.append(h);
  const tile = el("div", "tile"); tile.append(el("div", "tem", emo));
  if (t.eyebrow) tile.append(el("div", "eb", t.eyebrow.replace(/^\\S+\\s/, "")));
  tile.append(el("div", "big", t.big || ""));
  if (t.sub) tile.append(el("div", "sub", t.sub));
  const items = Array.isArray(b.countdown) ? b.countdown.map(x => (x.emoji ? x.emoji + " " : "") + x.label + " · " + day(x.date))
              : Array.isArray(t.list) ? t.list.map(x => typeof x === "string" ? x : (x.text || x.label || "")) : [];
  if (items.length){ const u = el("ul"); items.slice(0, 7).forEach(x => u.append(el("li", null, x))); tile.append(u); }
  c.append(tile);
  const body = el("div", "body");
  if (b.caption || b.text){ const cap = el("div", "cap"); cap.append(el("b", null, name), document.createTextNode(b.caption || b.text)); body.append(cap); }
  const links = (b.links || []).filter(x => /^https:/.test(x.url || "") && !/claude\\.ai|photos\\.apple|icloud\\.com/.test(x.url)).slice(0, 3);   // her chats and photos aren't his to open
  if (links.length){ const l = el("div", "links"); links.forEach(x => { const a = el("a", null, x.label || "Open"); a.href = x.url; a.target = "_blank"; a.rel = "noopener"; l.append(a); }); body.append(l); }
  body.append(el("div", "when", ago(p.posted_at)));
  c.append(body);
  return c;
}

function qCard(q){
  const c = el("div", "card"); c.append(el("div", "q", q.value));
  c.append(q.answer ? el("div", "a", q.answer) : el("div", "wait", "Galaxy is looking into it…"));
  c.append(el("div", "when", "asked " + ago(q.created_at) + (q.action === "question-found" ? " · found in the plan right away" : q.answered_at ? " · answered " + ago(q.answered_at) : "")));
  return c;
}

async function load(){
  const [{data: posts, error}, {data: qs}] = await Promise.all([
    db.from("feed_posts").select("id,agent,kind,topic,posted_at,tile,body,for_vinod").neq("kind", "info").order("posted_at", {ascending:false}).limit(40),
    db.from("feed_responses").select("id,action,value,created_at,answer,answered_at").in("action", ["question", "question-found"]).order("created_at", {ascending:false}).limit(15)]);
  if (error){ $("#feed").replaceChildren(el("div", "empty", "Couldn't load: " + error.message)); return; }
  const seen = new Set(), list = (posts || []).filter(p => !seen.has((p.tile||{}).big) && seen.add((p.tile||{}).big));
  $("#feed").replaceChildren(...(list.length ? list.map(postCard) : [el("div", "empty", "Nothing new this week yet.")]));
  $("#qsHead").hidden = !(qs || []).length;
  $("#qs").replaceChildren(...(qs || []).map(qCard));
  const lastAnswer = Math.max(0, ...(qs || []).filter(q => q.answered_at && q.action === "question").map(q => +new Date(q.answered_at)));
  $("#askDot").hidden = tab === "ask" || !(lastAnswer > +(store.get("askSeen") || 0));   // a new answer from Galaxy
}

function showTab(t){
  tab = t; store.set("tab", t);
  $("#feedTab").hidden = t !== "feed"; $("#askTab").hidden = t !== "ask";
  document.querySelectorAll(".tab").forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === t)));
  if (t === "ask"){ store.set("askSeen", String(Date.now())); $("#askDot").hidden = true; }
  window.scrollTo(0, 0);
}
document.querySelectorAll(".tab").forEach(b => b.addEventListener("click", () => showTab(b.dataset.tab)));

function live(){
  if (chan) db.removeChannel(chan);
  chan = db.channel("family")
    .on("postgres_changes", {event:"*", schema:"public", table:"feed_posts"}, ev => { if (ev.new && ev.new.id && ev.new.kind !== "info") fresh.add(ev.new.id); load(); })
    .on("postgres_changes", {event:"*", schema:"public", table:"feed_responses"}, () => load())
    .subscribe(s => $("#dot").classList.toggle("on", s === "SUBSCRIBED"));
}

async function show(session){
  me = session && session.user;
  $("#signin").hidden = !!me; $("#tabs").hidden = !me; $("#out").hidden = !me;
  $("#who").textContent = me ? me.email.split("@")[0] : "";
  if (me){ showTab(tab); await load(); live(); } else { $("#feedTab").hidden = true; $("#askTab").hidden = true; }
}

$("#f").addEventListener("submit", async e => {
  e.preventDefault();
  $("#msg").textContent = "Sending…";
  const {error} = await db.auth.signInWithOtp({email: $("#email").value.trim(), options: {shouldCreateUser: false, emailRedirectTo: location.origin + location.pathname}});
  $("#msg").textContent = error ? "That email isn't set up for Galaxy." : "Check your email for the link.";
});
async function sendQ(v, action, answer){
  const row = {action, value: v, asked_by: me.email.toLowerCase()};
  if (answer){ row.answer = answer; row.answered_at = new Date().toISOString(); row.answered_by = "instant"; }
  const {error} = await db.from("feed_responses").insert(row);
  if (error){ alert("That didn't send: " + error.message); return false; }
  return true;
}
$("#ask").addEventListener("submit", async e => {
  e.preventDefault();
  const v = $("#qtext").value.trim(); if (!v || !me) return;
  const box = $("#found"); box.hidden = false; box.replaceChildren(el("div", "empty", "Looking…"));
  const {data: hits} = await db.rpc("pool_search", {q: v});
  const good = (hits || []).filter(h => h.every_word);
  const head = el("div", "sec", v);
  if (!good.length){                                   // nothing written down yet: Genie answers
    await sendQ(v, "question");
    const c = el("div", "card"); c.append(el("div", "wait", "Nothing in the plan answers that yet, so Galaxy will answer here, usually within 20 minutes."));
    box.replaceChildren(head, c);
  } else {                                             // show what the plan already says, right away
    const answer = good.map(h => (h.tile || {}).big + ": " + ((h.tile || {}).sub || "")).join(" — ").slice(0, 1900);
    await sendQ(v, "question-found", answer);
    const more = el("button", "link", "That's not it. Ask Galaxy"); more.style.margin = "0 16px 16px";
    more.addEventListener("click", async () => { if (await sendQ(v, "question")){ more.replaceWith(el("div", "wait", "Asked. Galaxy will answer here, usually within 20 minutes.")); load(); } });
    box.replaceChildren(head, ...good.map(postCard), more);
  }
  $("#qtext").value = ""; load();
});
$("#out").addEventListener("click", async () => { await db.auth.signOut(); show(null); });
db.auth.onAuthStateChange((_e, s) => show(s));
</script></body></html>`;
}
