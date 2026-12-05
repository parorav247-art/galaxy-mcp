// Vinod's Galaxy page (Priya 12/5: "asking it Qs, getting updates"), served at /family.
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
<style>
:root{--bg:#f7f5f0;--card:#fff;--ink:#1d1b18;--soft:#6b665e;--line:#e6e1d8;--accent:#2f5bd3;--ok:#1f7a4d;--you:#eef3ff}
@media (prefers-color-scheme:dark){:root{--bg:#15161a;--card:#1f2026;--ink:#ecebe7;--soft:#a3a09a;--line:#30313a;--accent:#8aa8ff;--ok:#5fc08f;--you:#232a3d}}
*{box-sizing:border-box}[hidden]{display:none!important}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
main{max-width:560px;margin:0 auto;padding:16px 16px 48px}
header{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:6px 0 14px}
h1{font-size:22px;margin:0}h2{font-size:15px;color:var(--soft);font-weight:600;margin:22px 0 8px;text-transform:uppercase;letter-spacing:.04em}
.meta{color:var(--soft);font-size:13px}.live{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--soft);margin-right:6px}.live.on{background:var(--ok)}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px;margin:0 0 10px}
.card.you{background:var(--you)}
.eyebrow{color:var(--soft);font-size:13px}.big{font-size:17px;font-weight:650;margin:3px 0}.sub{color:var(--soft)}
ul{margin:8px 0 0;padding-left:18px}li{margin:2px 0}
.links a{color:var(--accent);margin-right:12px;font-size:14px}.links{margin-top:8px}
.foot{color:var(--soft);font-size:12px;margin-top:8px}
input,textarea{width:100%;padding:11px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);font:inherit}
textarea{min-height:70px;resize:vertical}
button{padding:11px 16px;border:0;border-radius:10px;background:var(--accent);color:#fff;font:inherit;font-weight:600;cursor:pointer}
button.link{background:none;color:var(--accent);padding:0;font-weight:500;font-size:14px}
.row{display:flex;gap:8px;margin-top:8px;align-items:center}.row .meta{flex:1}
.q{font-weight:600}.a{margin-top:6px}.wait{color:var(--soft);font-style:italic;margin-top:6px}
.new{outline:2px solid var(--ok)}.empty{color:var(--soft);padding:8px 0}
</style></head><body><main>
<header><h1>Galaxy</h1><div class="meta"><span id="dot" class="live"></span><span id="who"></span> <button id="out" class="link" hidden>Sign out</button></div></header>

<section id="signin" hidden>
  <div class="card">
    <div class="big">Sign in</div>
    <p class="sub">Enter your email and we'll send you a sign-in link. No password.</p>
    <form id="f"><input id="email" type="email" autocomplete="email" placeholder="you@example.com" required>
    <div class="row"><span id="msg" class="meta"></span><button>Send link</button></div></form>
  </div>
</section>

<section id="app" hidden>
  <h2>Ask Galaxy</h2>
  <div class="card">
    <form id="ask"><textarea id="qtext" placeholder="What's for dinner Thursday? Who has pickup Friday?" maxlength="1000" required></textarea>
    <div class="row"><span class="meta">If the plan has it, you'll see it right away. Anything else, Galaxy answers within about 20 minutes.</span><button>Ask</button></div></form>
  </div>
  <div id="found" hidden></div>
  <div id="qs"></div>
  <div id="foryou-wrap"><h2>For you</h2><div id="foryou"></div></div>
  <h2>This week</h2>
  <div id="feed"></div>
</section>
</main>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"></script>
<script>
const CFG = ${cfg};
const $ = s => document.querySelector(s);
function el(tag, cls, text){ const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function ago(t){ const s = Math.max(0, (Date.now() - new Date(t)) / 1000); return s < 90 ? "just now" : s < 5400 ? Math.round(s/60) + " min ago" : s < 129600 ? Math.round(s/3600) + " h ago" : Math.round(s/86400) + " d ago"; }
function day(d){ return new Date(d + "T12:00").toLocaleDateString(undefined, {weekday:"short", month:"short", day:"numeric"}); }

if (!window.supabase || !CFG.url || !CFG.key){ document.body.textContent = "Galaxy isn't set up here yet."; throw new Error("no config"); }
const db = window.supabase.createClient(CFG.url, CFG.key);
let me = null, fresh = new Set(), chan = null;

function postCard(p){
  const t = p.tile || {}, b = p.body || {};
  const c = el("article", "card" + (p.for_vinod ? " you" : "") + (fresh.has(p.id) ? " new" : ""));
  if (t.eyebrow) c.append(el("div", "eyebrow", t.eyebrow));
  c.append(el("div", "big", t.big || ""));
  if (t.sub) c.append(el("div", "sub", t.sub));
  const items = Array.isArray(b.countdown) ? b.countdown.map(x => (x.emoji ? x.emoji + " " : "") + x.label + " · " + day(x.date))
              : Array.isArray(t.list) ? t.list.map(x => typeof x === "string" ? x : (x.text || x.label || "")) : [];
  if (items.length){ const u = el("ul"); items.slice(0, 8).forEach(x => u.append(el("li", null, x))); c.append(u); }
  if (b.caption) c.append(el("div", "sub", b.caption));
  const links = (b.links || []).filter(x => /^https:/.test(x.url || "") && !/claude\\.ai|photos\\.apple|icloud\\.com/.test(x.url)).slice(0, 3);   // Priya's chats and photos aren't his to open
  if (links.length){ const l = el("div", "links"); links.forEach(x => { const a = el("a", null, x.label || "Open"); a.href = x.url; a.target = "_blank"; a.rel = "noopener"; l.append(a); }); c.append(l); }
  c.append(el("div", "foot", ago(p.posted_at)));
  return c;
}

async function load(){
  const [{data: posts, error}, {data: qs}] = await Promise.all([
    db.from("feed_posts").select("id,agent,kind,topic,posted_at,tile,body,for_vinod").neq("kind", "info").order("posted_at", {ascending:false}).limit(40),
    db.from("feed_responses").select("id,action,value,created_at,answer,answered_at").in("action", ["question", "question-found"]).order("created_at", {ascending:false}).limit(10)]);
  if (error){ $("#feed").replaceChildren(el("div", "empty", "Couldn't load: " + error.message)); return; }
  const seen = new Set(), list = (posts || []).filter(p => !seen.has((p.tile||{}).big) && seen.add((p.tile||{}).big));
  const you = list.filter(p => p.for_vinod);
  $("#foryou-wrap").hidden = !you.length;
  $("#foryou").replaceChildren(...you.map(postCard));
  const rest = list.filter(p => !p.for_vinod);
  $("#feed").replaceChildren(...(rest.length ? rest.map(postCard) : [el("div", "empty", "Nothing new this week yet.")]));
  $("#qs").replaceChildren(...(qs || []).map(q => {
    const c = el("div", "card"); c.append(el("div", "q", q.value));
    c.append(q.answer ? el("div", "a", q.answer) : el("div", "wait", "Galaxy is looking into it…"));
    c.append(el("div", "foot", "asked " + ago(q.created_at) + (q.action === "question-found" ? " · found in the plan right away" : q.answered_at ? " · answered " + ago(q.answered_at) : "")));
    return c;
  }));
}

function live(){
  if (chan) db.removeChannel(chan);
  chan = db.channel("family")
    .on("postgres_changes", {event:"*", schema:"public", table:"feed_posts"}, ev => { if (ev.new && ev.new.id) fresh.add(ev.new.id); load(); })
    .on("postgres_changes", {event:"*", schema:"public", table:"feed_responses"}, () => load())
    .subscribe(s => $("#dot").classList.toggle("on", s === "SUBSCRIBED"));
}

async function show(session){
  me = session && session.user;
  $("#signin").hidden = !!me; $("#app").hidden = !me; $("#out").hidden = !me;
  $("#who").textContent = me ? me.email : "";
  if (me){ await load(); live(); }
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
  const box = $("#found"); box.hidden = false; box.replaceChildren(el("div", "wait", "Looking…"));
  const {data: hits} = await db.rpc("pool_search", {q: v});
  const good = (hits || []).filter(h => h.every_word);
  if (!good.length){                                   // nothing written down yet: Genie answers
    await sendQ(v, "question");
    box.replaceChildren(el("div", "wait", "Nothing in the plan answers that yet, so Galaxy will answer here, usually within 20 minutes."));
  } else {                                             // show what the plan already says, right away
    const answer = good.map(h => (h.tile || {}).big + ": " + ((h.tile || {}).sub || "")).join(" — ").slice(0, 1900);
    await sendQ(v, "question-found", answer);
    box.replaceChildren(el("div", "eyebrow", "From the plan, right now"), ...good.map(postCard));
    const more = el("button", "link", "That's not it. Ask Galaxy");
    more.addEventListener("click", async () => { if (await sendQ(v, "question")){ more.replaceWith(el("div", "wait", "Asked. Galaxy will answer here, usually within 20 minutes.")); load(); } });
    box.append(more);
  }
  $("#qtext").value = ""; load();
});
$("#out").addEventListener("click", async () => { await db.auth.signOut(); show(null); });
db.auth.onAuthStateChange((_e, s) => show(s));
db.auth.getSession().then(({data}) => show(data.session));
</script></body></html>`;
}
