// Dory's feed (Priya 12/17). The look is the approved mock-up (vault outputs/feed-app/dory-feed.html).
// The page only READS Dory's rows in the cards table; the database shows each person their own cards (row rules), so
// Vinod's phone never receives Priya's cards. Uses the publishable key only, never the secret one.

const CSS = String.raw`
:root{--bg:#FAF8F5;--ink:#1B1C24;--muted:#6E6A75;--line:#ECE7E0;--display:"SF Pro Rounded",ui-rounded,system-ui,-apple-system,sans-serif}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.4 system-ui,-apple-system,sans-serif;-webkit-text-size-adjust:100%}
.wrap{max-width:430px;margin:0 auto;padding:calc(env(safe-area-inset-top) + 8px) 0 60px}
.top{display:flex;align-items:center;gap:8px;padding:6px 14px 2px;font:800 13px system-ui;color:var(--muted)}
.top b{font:800 18px var(--display);color:var(--ink)}.top .sp{flex:1}.top button{border:0;background:none;color:var(--muted);font:600 12px system-ui}
.post{background:#fff;margin:0 0 12px;border-bottom:1px solid var(--line);position:relative;padding-bottom:2px}
.hd{display:flex;align-items:center;gap:10px;padding:10px 14px}
.av{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-size:16px;background:#E6EEFB;box-shadow:0 0 0 2px #fff,0 0 0 3.5px #2F7DE1}
.nm{font-weight:700;font-size:14px}.tm{color:var(--muted);font-size:12px}
.lab{position:absolute;top:12px;right:14px;background:#1B1C24;color:#fff;font:700 11px system-ui;padding:4px 9px;border-radius:999px}
.cap{padding:10px 14px 2px;font-size:14.5px}
.why{padding:6px 14px 12px;font-size:11.5px;color:#A29DA8}
.acts{display:flex;gap:8px;flex-wrap:wrap;padding:10px 14px 2px}
.opt{padding:9px 14px;border-radius:12px;border:1.5px solid var(--line);font:600 14px system-ui;background:#fff;cursor:pointer;color:var(--ink);text-decoration:none;display:inline-block}
.opt.on{background:#2F7DE1;border-color:#2F7DE1;color:#fff}
.feedhd{padding:18px 14px 6px;font:800 12px system-ui;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.hide{display:none!important}
/* today, folded */
.fold{margin:10px 14px 12px;border-radius:20px;background:linear-gradient(160deg,#EEF4FD,#E3ECF9);padding:12px 14px;cursor:pointer;box-shadow:0 0 0 1.5px #CFDDF3}
.fold .r1{display:flex;align-items:center;gap:8px;font-size:12.5px;color:#2F7DE1;font-weight:800;letter-spacing:.04em;text-transform:uppercase}
.fold .r1 .dot{width:8px;height:8px;border-radius:50%;background:#E0383E}
.fold .r1 .chev{margin-left:auto;font-size:16px;color:#2F7DE1}
.fold .line1{font-family:var(--display);font-weight:800;font-size:20px;margin-top:6px;line-height:1.2}
.g{color:#1F7A44}.r{color:#B3261E}
.mini{position:relative;height:16px;border-radius:6px;background:rgba(0,0,0,.06);margin:10px 0 6px;overflow:hidden}
.mini i{position:absolute;top:0;bottom:0}
.mini .p{background:#2F7DE1}.mini .w{background:#BDB5A6}.mini .o{background:repeating-linear-gradient(135deg,rgba(46,158,91,.35) 0 5px,rgba(46,158,91,.55) 5px 10px)}
.mini .n{background:#E0383E;width:2px}
.ppl{display:flex;gap:6px;flex-wrap:wrap;font-size:12.5px}.ppl span{background:#fff;border-radius:999px;padding:3px 9px}
/* today, open */
.pinbar{display:flex;align-items:center;gap:8px;padding:10px 14px 0;font:800 12px system-ui;letter-spacing:.06em;text-transform:uppercase;color:#2F7DE1}
.since{margin:8px 14px 10px;padding:10px 12px;border-radius:14px;background:#FFF8E8;font-size:14px}
.since b{display:block;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#9A7A1E;margin-bottom:4px}
.tabs{display:flex;gap:6px;padding:0 14px 10px;overflow-x:auto;scrollbar-width:none}
.tab{flex:0 0 auto;padding:6px 12px;border-radius:999px;background:#F1EEE9;font:700 13px system-ui;color:var(--muted);border:0;cursor:pointer}
.tab.on{background:#1B1C24;color:#fff}
.carw{position:relative}
.car{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:0 14px}.car::-webkit-scrollbar{display:none}
.slide{flex:0 0 88%;scroll-snap-align:center;border-radius:20px;overflow:hidden;padding:18px 18px 16px;display:flex;flex-direction:column}
.who{display:flex;align-items:center;gap:10px}
.face{width:42px;height:42px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:22px}
.wn{font-family:var(--display);font-weight:800;font-size:24px;line-height:1}.ws{font-size:13px;color:var(--muted)}
.me{background:linear-gradient(160deg,#EEF4FD,#E3ECF9)}
.cour{--pc:#3E9B57;background:linear-gradient(160deg,#EEF8F0,#DFF1E4)}
.vin{--pc:#7A5BC7;background:linear-gradient(160deg,#F3EFFB,#E7E0F6)}
.pops{--pc:#C27A2C;background:linear-gradient(160deg,#FFF5E8,#FBE8CF)}
.pri{--pc:#2F7DE1;background:linear-gradient(160deg,#EEF4FD,#E3ECF9)}
.day{position:relative;margin:24px 0 6px 40px;height:300px;border-left:2px solid #C9D6EA}
.hr{position:absolute;left:-42px;width:34px;text-align:right;font-size:11px;color:var(--muted);transform:translateY(-6px)}
.colh{position:absolute;top:-16px;font:800 10.5px system-ui;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.ev{position:absolute;border-radius:7px;padding:2px 7px;font-size:11.5px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ev.p{left:6px;width:calc(50% - 10px);background:#2F7DE1;color:#fff}
.ev.w{left:calc(50% + 2px);right:0;background:#BDB5A6;color:#2F2B24}
.ev.done{opacity:.4}.ev.done::after{content:" ✓"}
.open{position:absolute;left:4px;right:0;border-radius:9px;border:2px dashed #2E9E5B;background:repeating-linear-gradient(135deg,rgba(46,158,91,.10) 0 8px,rgba(46,158,91,.18) 8px 16px);display:grid;place-items:center;font:800 13px system-ui;color:#1F7A44}
.clash{outline:2.5px solid #E0383E;outline-offset:1px}
.nowl{position:absolute;left:-6px;right:0;height:0;border-top:2.5px solid #E0383E;z-index:3}
.nowl span{position:absolute;left:-40px;top:-9px;background:#E0383E;color:#fff;font:800 10px system-ui;padding:2px 5px;border-radius:6px}
.sum{display:grid;gap:6px;margin-top:10px}
.sum div{font-size:14px;padding:7px 10px;border-radius:10px;background:rgba(255,255,255,.7)}
.sum .g,.sum .r{font-weight:700}
.strip{position:relative;height:30px;border-radius:9px;background:rgba(0,0,0,.06);margin:14px 0 4px}
.strip .on{position:absolute;top:0;bottom:0;border-radius:9px;background:var(--pc);opacity:.85}
.strip .pin{position:absolute;top:-5px;bottom:-5px;width:3px;background:#1B1C24;border-radius:2px}
.ticks{display:flex;justify-content:space-between;font-size:10.5px;color:var(--muted);margin-bottom:10px}
.line{display:grid;grid-template-columns:54px 1fr;gap:10px;padding:9px 0;border-top:1px solid rgba(0,0,0,.07);font-size:15px}
.line .t{font:800 14px var(--display)}
.quiet{font-size:13.5px;color:var(--muted);margin-top:auto;padding-top:8px}
/* this week stickers */
.stick{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding:4px 14px 6px;scroll-snap-type:x mandatory}.stick::-webkit-scrollbar{display:none}
.st{flex:0 0 150px;scroll-snap-align:start;border-radius:20px;padding:12px;min-height:178px;display:flex;flex-direction:column;background:var(--b);position:relative}
.st .d{font:800 12px system-ui;letter-spacing:.08em;text-transform:uppercase;opacity:.7}
.st .e{font-size:44px;line-height:1;margin:8px 0}
.st .t{font-family:var(--display);font-weight:800;font-size:17px;line-height:1.1}
.st .s{font-size:12.5px;margin-top:5px;color:#3D4250}
.st.past{opacity:.42}.st.past::after{content:"✓";position:absolute;top:10px;right:12px;font-weight:800}
.st.today{box-shadow:0 0 0 3px #2F7DE1}.st.today .d{color:#2F7DE1;opacity:1}
.hint{padding:0 14px;font-size:12px;color:var(--muted)}
/* what changed */
.chg{margin:4px 14px 0;border-radius:18px;background:#FBFAF7;border:1px solid var(--line);overflow:hidden}
.cr{padding:12px 14px;border-top:1px dashed #E2DCD2}.cr:first-child{border-top:0}
.cr .when{font:800 11.5px system-ui;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.cr .was{text-decoration:line-through;color:#A29DA8;font-size:14px;margin-top:3px}
.cr .nowv{font-weight:700;font-size:15.5px}.cr .nowv::before{content:"→ ";color:#2F7DE1}
.cr .src{font-size:12.5px;color:var(--muted);margin-top:3px}
.chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
.chip{font:700 11.5px system-ui;padding:3px 8px;border-radius:999px;background:#E7F5EC;color:#1F7A44}.chip.no{background:#FDEDEC;color:#B3261E}
/* decision + evening */
.fork{margin:4px 14px 0;display:grid;gap:10px}
.fq{border-radius:18px;padding:14px;background:linear-gradient(160deg,#FFF6E6,#FDEBCB)}
.fq.eve{background:linear-gradient(160deg,#EEF4FD,#E0EAF9);margin:0 14px}
.fq .k{font-size:28px}.fq .q{font-family:var(--display);font-weight:800;font-size:19px;line-height:1.15;margin-top:4px}
.fq .ctx{font-size:14px;margin-top:5px;color:#4A4033}
.fq .acts{padding:10px 0 0}
.fq textarea{width:100%;margin-top:10px;border:1.5px solid var(--line);border-radius:12px;padding:10px;font:15px system-ui}
.sent{margin-top:8px;font-size:13.5px;color:#1F7A44;font-weight:700}
/* who drives */
.drv{margin:4px 14px 0;border-radius:20px;background:#F3F7FD;padding:12px}
.drv table{width:100%;border-collapse:separate;border-spacing:4px;font-size:12.5px}
.drv th{font:800 10.5px system-ui;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);text-align:left}
.drv td{border-radius:9px;padding:7px 6px;background:#fff;font-weight:650}
.drv td.d{background:none;font-weight:800;width:38px}
.drv .w-me{background:#2F7DE1;color:#fff}.drv .w-vin{background:#7A5BC7;color:#fff}.drv .w-co{background:#3E9B57;color:#fff}.drv .w-pops{background:#C27A2C;color:#fff}
.drv .chgd{box-shadow:inset 0 0 0 2px #E0383E}
.drv .past td:not(.d){opacity:.45}
.tally{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;font-size:13px}.tally span{background:#fff;border-radius:999px;padding:4px 10px;font-weight:700}
/* next week */
.nw{margin:4px 14px 0;border-radius:22px;padding:16px 12px 14px;color:#fff}
.brk{background:linear-gradient(165deg,#0F3B5F,#1E6A8C)}.norm{background:linear-gradient(165deg,#2B2F45,#4B4F73)}
.nw .big{font-family:var(--display);font-weight:800;font-size:26px;line-height:1.05;padding:0 4px}
.nw .sub{opacity:.85;font-size:13.5px;margin-top:5px;padding:0 4px}
.grid{display:grid;grid-template-columns:40px repeat(4,1fr);gap:4px;margin-top:12px;font-size:11.5px;line-height:1.2}
.grid .h{font:800 10.5px system-ui;letter-spacing:.05em;text-transform:uppercase;opacity:.75;text-align:center;padding-bottom:2px}
.grid .dd{font-weight:800;font-size:12px;padding-top:7px}
.grid .c{border-radius:8px;padding:6px 5px;background:rgba(255,255,255,.10);min-height:40px}
.c.home{background:#F7C548;color:#3A2A00;font-weight:700}.c.kids{background:#FFB37A;color:#3D1E00;font-weight:700}
.c.drive{background:#9CC3FF;color:#0D2A55;font-weight:700}.c.off{background:rgba(255,255,255,.05);opacity:.55}
.c.alert{box-shadow:inset 0 0 0 2px #FF8A80}.c.party{background:#F49AC1;color:#4A0E2A;font-weight:700}
.q{opacity:.75;font-weight:800}
.bday{grid-column:2 / 6;border-radius:8px;padding:6px 8px;background:#F49AC1;color:#4A0E2A;font:800 13px system-ui;text-align:center}
.key{display:flex;gap:10px;flex-wrap:wrap;font-size:11.5px;margin-top:10px;opacity:.9;padding:0 4px}
.key i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px;vertical-align:-1px}
.nw .note{margin-top:10px;font-size:13px;background:rgba(255,255,255,.12);border-radius:12px;padding:9px 11px}
/* countdowns */
.cds{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding:4px 14px 6px}.cds::-webkit-scrollbar{display:none}
.cd{flex:0 0 132px;border-radius:20px;padding:12px;min-height:150px;display:flex;flex-direction:column;background:var(--b)}
.cd .n{font:800 46px/1 var(--display)}.cd .u{font:800 11px system-ui;letter-spacing:.08em;text-transform:uppercase;opacity:.65;margin-top:2px}
.cd .e{font-size:26px;margin-top:auto}.cd .t{font-weight:750;font-size:14px;line-height:1.15;margin-top:4px}.cd .s{font-size:12px;color:#4A4550}
/* sign in */
.signin{max-width:360px;margin:18vh auto 0;padding:0 20px;text-align:center}
.signin h1{font:800 30px var(--display);margin:8px 0}.signin p{color:var(--muted)}
.signin input{width:100%;padding:13px;border-radius:12px;border:1.5px solid var(--line);font:16px system-ui;margin-top:12px}
.signin button{width:100%;padding:13px;border-radius:12px;border:0;background:#2F7DE1;color:#fff;font:700 16px system-ui;margin-top:10px}
.empty{padding:40px 20px;text-align:center;color:var(--muted)}
`;

// Client code. Plain strings and + joins only (no template literals), so it can sit inside this file safely.
const CLIENT = String.raw`
var db = window.supabase.createClient(CFG.url, CFG.key);
var me = null, role = null;
function $(s){ return document.querySelector(s); }
function h(tag, cls, text){ var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function add(p){ for (var i = 1; i < arguments.length; i++){ var c = arguments[i]; if (c == null || c === false) continue; if (Array.isArray(c)) c.forEach(function(x){ if (x) p.append(x); }); else p.append(c); } return p; }
function mins(t){ var a = String(t).split(":"); return (+a[0]) * 60 + (+(a[1] || 0)); }
var D0 = 7 * 60, D1 = 19 * 60;                       // the day runs 7am to 7pm on every timeline
function pct(t){ return Math.max(0, Math.min(100, (mins(t) - D0) / (D1 - D0) * 100)); }
function px(t){ return (mins(t) - D0) * 300 / (D1 - D0); }
function nowHM(){ var d = new Date(); return d.getHours() + ":" + ("0" + d.getMinutes()).slice(-2); }
function clock(t){ var m = mins(t), hh = Math.floor(m / 60), mm = m % 60; return ((hh + 11) % 12 + 1) + (mm ? ":" + ("0" + mm).slice(-2) : "") + (hh < 12 ? "am" : "pm"); }
function toned(parts){ var s = h("span"); (parts || []).forEach(function(p, i){ if (i) s.append(" · "); s.append(h("span", p.tone || "", p.text)); }); return s; }
function head(tm, lab){ var a = h("article", "post"); if (lab) a.append(h("div", "lab", lab));
  a.append(add(h("div", "hd"), h("div", "av", "🐠"), add(h("div"), h("div", "nm", "Dory"), h("div", "tm", tm || "")))); return a; }
function foot(a, d){ if (d.caption){ var c = h("div", "cap"); c.append(h("b", null, "Dory "), d.caption); a.append(c); } if (d.why) a.append(h("div", "why", "Dory · " + d.why)); return a; }
function smsHref(o){ return "sms:" + (o.to || "") + "&body=" + encodeURIComponent(o.body || ""); }

var V = {};
V.today = function(d){
  var out = h("div");
  var fold = h("div", "fold"), full = h("div", "hide");
  var mini = h("div", "mini");
  (d.mini || []).forEach(function(b){ var i = h("i", b.kind); i.style.left = pct(b.from) + "%"; i.style.width = (pct(b.to) - pct(b.from)) + "%"; mini.append(i); });
  var n = h("i", "n"); n.style.left = pct(nowHM()) + "%"; mini.append(n);
  add(fold, add(h("div", "r1"), "📌 🐠 Today · " + (d.day || "") + " · updated " + (d.updated || ""), d.alert ? h("span", "dot") : null, h("span", "chev", "⌄")),
    add(h("div", "line1"), toned(d.headline)), mini,
    add(h("div", "ppl"), (d.chips || []).map(function(c){ return h("span", null, c); })));
  fold.onclick = function(){ full.classList.toggle("hide"); fold.querySelector(".chev").textContent = full.classList.contains("hide") ? "⌄" : "⌃"; };
  var a = h("article", "post");
  a.append(h("div", "pinbar", "📌 Pinned post · Today"));
  a.append(add(h("div", "hd"), h("div", "av", "🐠"), add(h("div"), h("div", "nm", "Dory"), h("div", "tm", (d.day_long || d.day || "") + " · updated " + (d.updated || "")))));
  if (d.since) a.append(add(h("div", "since"), h("b", null, "Since you last looked (" + d.since.at + ")"), d.since.text));
  var tabs = h("div", "tabs"), car = h("div", "car");
  (d.people || []).forEach(function(p, idx){
    var t = h("button", "tab" + (idx ? "" : " on"), p.name); tabs.append(t);
    var s = h("div", "slide " + (p.style || "me"));
    s.append(add(h("div", "who"), h("div", "face", p.face || "🙂"), add(h("div"), h("div", "wn", p.name), h("div", "ws", p.sub || ""))));
    if (p.calendar){
      var day = h("div", "day");
      day.append(h("div", "colh", "Personal")); var wc = h("div", "colh", "Work"); wc.style.left = "calc(50% + 2px)"; day.append(wc);
      day.firstChild.style.left = "6px";
      for (var hr = 7; hr <= 19; hr += 2){ var l = h("div", "hr", clock(hr + ":00").replace(":00", "")); l.style.top = px(hr + ":00") + "px"; day.append(l); }
      p.calendar.forEach(function(e){
        var el;
        if (e.col === "open"){ el = h("div", "open", e.label); }
        else { el = h("div", "ev " + e.col + (e.done ? " done" : "") + (e.clash ? " clash" : ""), e.label); }
        el.style.top = px(e.from) + "px"; el.style.height = Math.max(18, px(e.to) - px(e.from) - 2) + "px"; day.append(el);
      });
      var nl = h("div", "nowl"); nl.append(h("span", null, "Now " + clock(nowHM()))); var nt = px(nowHM()); if (nt >= 0 && nt <= 300){ nl.style.top = nt + "px"; day.append(nl); }
      s.append(day);
    } else if (p.windows){
      var st = h("div", "strip");
      p.windows.forEach(function(w){ var o = h("div", "on"); o.style.left = pct(w.from) + "%"; o.style.width = (pct(w.to) - pct(w.from)) + "%"; st.append(o); });
      var pin = h("div", "pin"); pin.style.left = pct(nowHM()) + "%"; st.append(pin);
      s.append(st, add(h("div", "ticks"), ["7am", "10", "1pm", "4", "7pm"].map(function(x){ return h("span", null, x); })));
    }
    (p.lines || []).forEach(function(l){ s.append(add(h("div", "line"), h("div", "t", l.t), h("div", null, l.text))); });
    if (p.summary) s.append(add(h("div", "sum"), p.summary.map(function(x){ return h("div", x.tone || "", x.text); })));
    if (p.quiet) s.append(h("div", "quiet", p.quiet));
    car.append(s);
  });
  var cw = add(h("div", "carw"), car);
  a.append(tabs, cw);
  var W = function(){ return car.children[0] ? car.children[0].offsetWidth + 10 : 300; };
  Array.prototype.forEach.call(tabs.children, function(t, i){ t.onclick = function(){ car.scrollTo({left: i * W(), behavior: "smooth"}); }; });
  car.addEventListener("scroll", function(){ var i = Math.round(car.scrollLeft / W()); Array.prototype.forEach.call(tabs.children, function(t, j){ t.classList.toggle("on", i === j); }); });
  foot(a, d); full.append(a);
  return add(out, fold, full);
};
V.decision = function(d){
  var a = head(d.tm, d.label || "Tomorrow"), f = h("div", "fork");
  (d.questions || [d]).forEach(function(q){
    var box = add(h("div", "fq"), h("div", "k", q.emoji || "❓"), h("div", "q", q.question), q.context ? h("div", "ctx", q.context) : null);
    var acts = h("div", "acts");
    (q.options || []).forEach(function(o){
      var b = o.sms ? h("a", "opt", o.label + " 💬") : h("button", "opt", o.label);
      if (o.sms){ b.href = smsHref(o.sms); }
      b.addEventListener("click", function(){ Array.prototype.forEach.call(acts.children, function(x){ x.classList.toggle("on", x === b); }); record("dory-decision", q.question + " → " + o.label); });
      acts.append(b);
    });
    box.append(acts); f.append(box);
  });
  a.append(f); return foot(a, d);
};
V.changes = function(d){
  var a = head(d.tm, "What changed"), box = h("div", "chg");
  (d.rows || []).forEach(function(r){
    box.append(add(h("div", "cr"), h("div", "when", r.when), r.was ? h("div", "was", r.was) : null, h("div", "nowv", r.now),
      r.src ? h("div", "src", r.src) : null,
      (r.chips || []).length ? add(h("div", "chips"), r.chips.map(function(c){ return h("span", "chip" + (c.ok === false ? " no" : ""), (c.ok === false ? "? " : "✓ ") + c.text); })) : null));
  });
  if (!(d.rows || []).length) box.append(add(h("div", "cr"), h("div", "nowv", "Nothing has changed from the plan.")));
  a.append(box); return foot(a, d);
};
V.drives = function(d){
  var a = head(d.tm, "Who drives"), t = h("table"), tr = h("tr");
  tr.append(h("th")); (d.cols || []).forEach(function(c){ tr.append(h("th", null, c)); }); t.append(tr);
  (d.rows || []).forEach(function(r){
    var row = h("tr", r.past ? "past" : ""); row.append(h("td", "d", r.day));
    (r.cells || []).forEach(function(c){ row.append(h("td", (c.who ? "w-" + c.who : "") + (c.changed ? " chgd" : ""), c.text + (c.changed ? " 🔄" : ""))); });
    t.append(row);
  });
  a.append(add(h("div", "drv"), t, add(h("div", "tally"), (d.tally || []).map(function(x){ return h("span", null, x); }))));
  return foot(a, d);
};
V.week = function(d){
  var a = head(d.tm, "This week"), s = h("div", "stick");
  (d.stickers || []).forEach(function(x){
    var st = h("div", "st " + (x.state || "")); st.style.setProperty("--b", x.bg || "#EEF1F6");
    add(st, h("div", "d", x.state === "today" ? "Today" : x.day), h("div", "e", x.emoji || "📅"), h("div", "t", x.title), x.sub ? h("div", "s", x.sub) : null);
    s.append(st);
  });
  a.append(s, h("div", "hint", "‹ swipe for the rest of the week ›"));
  setTimeout(function(){ var t = s.querySelector(".today"); if (t) s.scrollLeft = t.offsetLeft - s.offsetLeft - 160; }, 50);
  return foot(a, d);
};
V.nextweek = function(d){
  var a = head(d.tm, "Next week"), nw = h("div", "nw " + (d.theme || "norm"));
  nw.append(h("div", "big", d.title), d.sub ? h("div", "sub", d.sub) : "");
  var g = h("div", "grid"); g.append(h("div")); (d.cols || []).forEach(function(c){ g.append(h("div", "h", c)); });
  (d.rows || []).forEach(function(r){
    var dd = h("div", "dd", r.day); g.append(dd);
    if (r.banner){ dd.style.gridRow = "span 2"; g.append(h("div", "bday", r.banner)); }
    (r.cells || []).forEach(function(c){ var e = h("div", "c " + (c.cls || "")); e.append(c.text + " "); e.append(h("span", "q", c.mark || "?")); g.append(e); });
  });
  nw.append(g, add(h("div", "key"), add(h("span"), h("i"), "girls home"), add(h("span"), h("i"), "with the girls"), add(h("span"), h("i"), "not settled"), h("span", null, "✓ on a calendar · ? assumed")));
  var ks = nw.querySelectorAll(".key i"); ks[0].style.background = "#F7C548"; ks[1].style.background = "#FFB37A"; ks[2].style.background = "#FF8A80";
  if (d.note) nw.append(h("div", "note", d.note));
  a.append(nw); return foot(a, d);
};
V.countdowns = function(d){
  var a = head(d.tm, "Coming up"), s = h("div", "cds"), today = new Date(); today.setHours(0, 0, 0, 0);
  (d.items || []).forEach(function(x){
    var days = Math.round((new Date(x.date + "T00:00") - today) / 86400000); if (days < 0) return;
    s.append(add(h("div", "cd"), h("div", "n", days === 0 ? "🎉" : String(days)), h("div", "u", days === 0 ? "today" : days === 1 ? "day" : "days"),
      h("div", "e", x.emoji || "📅"), h("div", "t", x.label), x.sub ? h("div", "s", x.sub) : null));
    s.lastChild.style.setProperty("--b", x.bg || "#EEF1F6");
  });
  a.append(s); return foot(a, d);
};
V.evening = function(d){
  var a = head(d.tm || "8:00pm"), box = h("div", "fq eve");
  add(box, h("div", "k", "🌙"), h("div", "q", d.question || "Did any plans change today?"), h("div", "ctx", d.context || "Anything decided in person that I wouldn't have seen."));
  var acts = h("div", "acts"), no = h("button", "opt", "No, all as planned"), yes = h("button", "opt", "Yes…");
  var ta = h("textarea", "hide"); ta.rows = 2; ta.placeholder = d.placeholder || "e.g. Pops took both girls this morning";
  var send = h("button", "opt hide", "Send to Dory"), done = h("div", "sent hide");
  no.onclick = async function(){ if (await record("dory-evening", "No changes today")){ done.textContent = "Thanks, noted: all as planned."; done.classList.remove("hide"); acts.classList.add("hide"); } };
  yes.onclick = function(){ ta.classList.remove("hide"); send.classList.remove("hide"); ta.focus(); };
  send.onclick = async function(){ var v = ta.value.trim(); if (!v) return; if (await record("dory-evening", v)){ done.textContent = "Got it. Dory sorts it into the plan and the drives log."; done.classList.remove("hide"); acts.classList.add("hide"); ta.classList.add("hide"); send.classList.add("hide"); } };
  add(acts, no, yes); add(box, acts, ta, send, done); a.append(box);
  return foot(a, d);
};

async function record(action, value){
  var r = await db.from("feed_responses").insert({action: action, value: value, asked_by: me.email.toLowerCase()});
  if (r.error){ alert("That didn't save: " + r.error.message); return false; } return true;
}

async function load(){
  var r = await db.from("cards").select("id,view,pinned,data,changed_at").eq("agent", "dory").order("pinned", {ascending: false}).order("changed_at", {ascending: false});
  var feed = $("#feed");
  if (r.error){ feed.replaceChildren(h("div", "empty", "Couldn't load: " + r.error.message)); return; }
  var rows = r.data || [], out = [];
  if (!rows.length){ feed.replaceChildren(h("div", "empty", "Nothing from Dory yet.")); return; }
  var headDone = false;
  rows.forEach(function(c){
    var kind = String(c.view || "").split("·")[0];
    var fn = V[kind]; if (!fn) return;              // a view the page doesn't know is never drawn
    if (!c.pinned && !headDone){ out.push(h("div", "feedhd", "Dory's posts · newest change first")); headDone = true; }
    try { out.push(fn(c.data || {})); } catch (e) { out.push(h("div", "empty", "A card couldn't be drawn.")); }
  });
  feed.replaceChildren.apply(feed, out);
}

async function show(session){
  me = session && session.user;
  $("#signin").classList.toggle("hide", !!me); $("#app").classList.toggle("hide", !me);
  if (me){ $("#who").textContent = me.email.split("@")[0]; await load();
    db.channel("dory").on("postgres_changes", {event: "*", schema: "public", table: "cards", filter: "agent=eq.dory"}, function(){ load(); }).subscribe(); }
}
$("#f").addEventListener("submit", async function(e){
  e.preventDefault(); $("#msg").textContent = "Sending…";
  var r = await db.auth.signInWithOtp({email: $("#email").value.trim(), options: {shouldCreateUser: false, emailRedirectTo: location.origin + location.pathname}});
  $("#msg").textContent = r.error ? "That email isn't set up for Galaxy." : "Check your email for the link.";
});
$("#out").addEventListener("click", async function(){ await db.auth.signOut(); show(null); });
document.addEventListener("visibilitychange", function(){ if (!document.hidden && me) load(); });
db.auth.onAuthStateChange(function(_e, s){ show(s); });
`;

export function doryPage(url, key) {
  const cfg = JSON.stringify({ url, key }).replace(/</g, '\\u003c');
  return '<!doctype html><html lang="en"><head><meta charset="utf-8">'
    + '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
    + '<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">'
    + '<meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="apple-mobile-web-app-title" content="Dory">'
    + '<meta name="theme-color" content="#FAF8F5"><link rel="manifest" href="/dory.webmanifest">'
    + '<title>Dory</title><style>' + CSS + '</style></head><body>'
    + '<div id="signin" class="signin hide"><div style="font-size:54px">🐠</div><h1>Dory</h1><p>Your day and your week.</p>'
    + '<form id="f"><input id="email" type="email" autocomplete="email" placeholder="Your email" required><button>Email me a sign-in link</button></form><p id="msg"></p></div>'
    + '<div id="app" class="wrap hide"><div class="top"><b>🐠 Dory</b><span class="sp"></span><span id="who"></span><button id="out">Sign out</button></div><div id="feed"></div></div>'
    + '<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"></script>'
    + '<script>var CFG = ' + cfg + ';\n' + CLIENT + '</script></body></html>';
}

export const doryManifest = JSON.stringify({
  name: 'Dory', short_name: 'Dory', start_url: '/dory', scope: '/dory', display: 'standalone',
  background_color: '#FAF8F5', theme_color: '#FAF8F5',
});
