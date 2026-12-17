// Dory's feed (Priya 12/17). The look is the approved mock-up (vault outputs/feed-app/dory-feed.html).
// The page only READS Dory's rows in the cards table; the database shows each person their own cards (row rules), so
// Vinod's phone never receives Priya's cards. Uses the publishable key only, never the secret one.

const CSS = String.raw`
/* ---- Styles (Priya 12/17: "more elegant, more modern… style buttons so users can customize their look").
   Every colour, font and size lives in a style; the rules below only use the names. ---- */
:root,[data-theme=linen]{
 --bg:#F6F3EE;--card:#FFFFFF;--ink:#23211E;--muted:#85807A;--faint:#B1ABA3;--line:#E9E4DC;--accent:#3E6B63;--accent-ink:#fff;
 --display:"New York",ui-serif,Georgia,serif;--wd:600;--track:-.01em;--body:-apple-system,system-ui,sans-serif;
 --post-m:0 12px 14px;--radius:22px;--shadow:0 1px 2px rgba(35,33,30,.04),0 6px 24px rgba(35,33,30,.05);--post-border:1px solid #EFEBE4;
 --label-bg:transparent;--label-ink:#85807A;--label-ring:1px solid #E4DED4;
 --fold-bg:#FFFFFF;--fold-ring:#E4DED4;--since-bg:#F4EFE6;--since-ink:#8C7656;
 --tab-bg:#F0EBE3;--tab-ink:#85807A;--tab-on:#23211E;--tab-on-ink:#fff;
 --s-me:#EEF1F4;--s-co:#EDF2EE;--s-vin:#F0EEF4;--s-pops:#F5EFE7;--pc-me:#5E7C9B;--pc-co:#6F927A;--pc-vin:#85779F;--pc-pops:#A8865E;
 --ev-p:#5E7C9B;--ev-p-ink:#fff;--ev-w:#E2DCD2;--ev-w-ink:#3A352E;--day-line:#DDD6CC;
 --open:#7FA08A;--open-fill:rgba(127,160,138,.12);--open-ink:#4E6F59;--alarm:#C4685E;--good:#4E7A5C;--bad:#A9554B;
 --chip-ok:#EAF1EC;--chip-no:#F6E7E4;--panel:#FAF8F4;--cell:#FFFFFF;--fq:#F6EFE4;--eve:#EEF1F4;
 --nw:#2E3A38;--nw-ink:#F3F0EA;--nw-cell:rgba(255,255,255,.07);--home:#E8DCC2;--home-ink:#3A3020;--kids:#E9D3C3;--kids-ink:#3E2A1E;--party:#E6CDD4;--party-ink:#4A2A33;--nw-alert:#E29A90;
 --t0:#F3ECE1;--t1:#E9EFEA;--t2:#EDEAF2;--t3:#F5E9E6;--t4:#E8EEF3;--e-big:28px;--e-mid:20px;--e-face:18px;--av-bg:#F0EBE3}
[data-theme=slate]{
 --bg:#121417;--card:#1B1E23;--ink:#ECE9E4;--muted:#9B9AA0;--faint:#6E6D73;--line:#2A2E35;--accent:#A9C3DE;--accent-ink:#121417;
 --display:"New York",ui-serif,Georgia,serif;--wd:600;
 --shadow:none;--post-border:1px solid #23272E;--label-ink:#9B9AA0;--label-ring:1px solid #2C313A;
 --fold-bg:#1B1E23;--fold-ring:#2C313A;--since-bg:#24221E;--since-ink:#CBB892;
 --tab-bg:#23272E;--tab-ink:#9B9AA0;--tab-on:#ECE9E4;--tab-on-ink:#121417;
 --s-me:#1E2430;--s-co:#1C2621;--s-vin:#231F2C;--s-pops:#2A2420;--pc-me:#7E9DC0;--pc-co:#86B097;--pc-vin:#A595C4;--pc-pops:#C9A57A;
 --ev-p:#4E6C8E;--ev-p-ink:#fff;--ev-w:#353A42;--ev-w-ink:#D9D6D0;--day-line:#353A42;
 --open:#86B097;--open-fill:rgba(134,176,151,.12);--open-ink:#A9CDB6;--alarm:#D9786C;--good:#8DBE9D;--bad:#E39488;
 --chip-ok:rgba(134,176,151,.16);--chip-no:rgba(217,120,108,.16);--panel:#1F232A;--cell:#262A31;--fq:#26221C;--eve:#1E2430;
 --nw:#1F2A2E;--nw-ink:#ECE9E4;--home:#C9B68A;--home-ink:#1F1A10;--kids:#C99C80;--kids-ink:#20140C;--party:#C08C9C;--party-ink:#22101A;--nw-alert:#D9786C;
 --t0:#24282F;--t1:#212A26;--t2:#26232D;--t3:#2A2523;--t4:#222A31;--av-bg:#23272E}
[data-theme=mist]{
 --bg:#F3F5F8;--card:#FFFFFF;--ink:#1D232B;--muted:#7B8694;--faint:#A9B2BD;--line:#E3E8EE;--accent:#44617D;
 --display:-apple-system,system-ui,sans-serif;--wd:650;--track:-.02em;
 --shadow:0 1px 2px rgba(29,35,43,.04),0 8px 24px rgba(29,35,43,.05);--post-border:1px solid #E9EDF2;--label-ink:#7B8694;--label-ring:1px solid #DDE3EA;
 --fold-bg:#FFFFFF;--fold-ring:#DDE3EA;--since-bg:#EEF2F6;--since-ink:#5C7088;
 --tab-bg:#EBEFF3;--tab-ink:#7B8694;--tab-on:#1D232B;--tab-on-ink:#fff;
 --s-me:#EDF2F7;--s-co:#EDF4F1;--s-vin:#F0EFF6;--s-pops:#F6F1EB;--pc-me:#4F739A;--pc-co:#5E8F77;--pc-vin:#7C72A3;--pc-pops:#A47E55;
 --ev-p:#4F739A;--ev-w:#DCE2E9;--ev-w-ink:#2E3946;--day-line:#D5DCE4;
 --open:#5E8F77;--open-fill:rgba(94,143,119,.10);--open-ink:#3F6E57;--alarm:#C25B55;--good:#3F7A5C;--bad:#B04A44;
 --chip-ok:#E8F2EC;--chip-no:#F7E8E7;--panel:#F7F9FB;--fq:#F1F4F8;--eve:#EDF2F7;
 --nw:#26313D;--home:#E6DDC6;--home-ink:#332B19;--kids:#E6D2C4;--kids-ink:#3A281D;--party:#E3CED8;--party-ink:#40232F;--nw-alert:#E39A93;
 --t0:#EAF0F6;--t1:#E9F2EE;--t2:#EEEDF5;--t3:#F5EEE9;--t4:#F2F2EC;--av-bg:#EBEFF3}
[data-theme=playful]{
 --bg:#FAF8F5;--card:#fff;--ink:#1B1C24;--muted:#6E6A75;--faint:#A29DA8;--line:#ECE7E0;--accent:#2F7DE1;
 --display:"SF Pro Rounded",ui-rounded,system-ui,sans-serif;--wd:800;--track:0;
 --post-m:0 0 12px;--radius:0;--shadow:0 1px 0 #ECE7E0;--post-border:0;--label-bg:#1B1C24;--label-ink:#fff;--label-ring:0;
 --fold-bg:linear-gradient(160deg,#EEF4FD,#E3ECF9);--fold-ring:#CFDDF3;--since-bg:#FFF8E8;--since-ink:#9A7A1E;
 --tab-bg:#F1EEE9;--tab-ink:#6E6A75;--tab-on:#1B1C24;--tab-on-ink:#fff;
 --s-me:linear-gradient(160deg,#EEF4FD,#E3ECF9);--s-co:linear-gradient(160deg,#EEF8F0,#DFF1E4);--s-vin:linear-gradient(160deg,#F3EFFB,#E7E0F6);--s-pops:linear-gradient(160deg,#FFF5E8,#FBE8CF);
 --pc-me:#2F7DE1;--pc-co:#3E9B57;--pc-vin:#7A5BC7;--pc-pops:#C27A2C;--ev-p:#2F7DE1;--ev-w:#BDB5A6;--ev-w-ink:#2F2B24;--day-line:#C9D6EA;
 --open:#2E9E5B;--open-fill:rgba(46,158,91,.14);--open-ink:#1F7A44;--alarm:#E0383E;--good:#1F7A44;--bad:#B3261E;
 --chip-ok:#E7F5EC;--chip-no:#FDEDEC;--panel:#F3F7FD;--fq:linear-gradient(160deg,#FFF6E6,#FDEBCB);--eve:linear-gradient(160deg,#EEF4FD,#E0EAF9);
 --nw:linear-gradient(165deg,#0F3B5F,#1E6A8C);--nw-ink:#fff;--nw-cell:rgba(255,255,255,.10);--home:#F7C548;--home-ink:#3A2A00;--kids:#FFB37A;--kids-ink:#3D1E00;--party:#F49AC1;--party-ink:#4A0E2A;--nw-alert:#FF8A80;
 --e-big:44px;--e-mid:28px;--e-face:22px;--av-bg:#E6EEFB}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.45 var(--body);-webkit-text-size-adjust:100%;-webkit-font-smoothing:antialiased;transition:background .25s}
.wrap{max-width:440px;margin:0 auto;padding:calc(env(safe-area-inset-top) + 8px) 0 60px}
.top{display:flex;align-items:center;gap:10px;padding:8px 18px 10px;font:500 13px var(--body);color:var(--muted)}
.top b{font:var(--wd) 22px var(--display);letter-spacing:var(--track);color:var(--ink)}.top .sp{flex:1}
.top button{border:0;background:none;color:var(--muted);font:500 13px var(--body);padding:4px 2px;cursor:pointer}
.top .aa{font:600 15px var(--display);color:var(--ink);width:32px;height:32px;border-radius:50%;background:var(--card);box-shadow:inset 0 0 0 1px var(--line)}
.themes{display:flex;gap:8px;padding:0 14px 14px;overflow-x:auto;scrollbar-width:none}.themes::-webkit-scrollbar{display:none}
.th{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:6px 12px 6px 6px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:500 13px var(--body);cursor:pointer}
.th.on{box-shadow:0 0 0 2px var(--accent)}
.th i{width:22px;height:22px;border-radius:50%;display:block;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.post{background:var(--card);margin:var(--post-m);border-radius:var(--radius);border:var(--post-border);box-shadow:var(--shadow);position:relative;padding-bottom:4px;overflow:hidden}
.hd{display:flex;align-items:center;gap:10px;padding:14px 16px 10px}
.av{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:15px;background:var(--av-bg)}
.nm{font-weight:600;font-size:14px}.tm{color:var(--muted);font-size:12px}
.lab{position:absolute;top:16px;right:16px;background:var(--label-bg);color:var(--label-ink);box-shadow:inset 0 0 0 1px transparent;border:var(--label-ring);font:600 10.5px var(--body);letter-spacing:.08em;text-transform:uppercase;padding:4px 10px;border-radius:999px}
.cap{padding:12px 16px 2px;font-size:14.5px;color:var(--ink)}.cap b{font-weight:600}
.why{padding:6px 16px 14px;font-size:11.5px;color:var(--faint)}
.acts{display:flex;gap:8px;flex-wrap:wrap;padding:10px 16px 2px}
.opt{padding:9px 15px;border-radius:12px;border:1px solid var(--line);font:500 14px var(--body);background:var(--card);cursor:pointer;color:var(--ink);text-decoration:none;display:inline-block}
.opt.on{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}
.feedhd{padding:18px 18px 8px;font:600 11px var(--body);letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.hide{display:none!important}
.g{color:var(--good)}.r{color:var(--bad)}
/* today, folded */
.fold{margin:4px 12px 14px;border-radius:var(--radius);background:var(--fold-bg);padding:14px 16px;cursor:pointer;box-shadow:0 0 0 1px var(--fold-ring),var(--shadow)}
.fold .r1{display:flex;align-items:center;gap:8px;font:600 11px var(--body);color:var(--accent);letter-spacing:.08em;text-transform:uppercase}
.fold .r1 .dot{width:7px;height:7px;border-radius:50%;background:var(--alarm)}
.fold .r1 .chev{margin-left:auto;font-size:15px}
.fold .line1{font-family:var(--display);font-weight:var(--wd);letter-spacing:var(--track);font-size:21px;margin-top:8px;line-height:1.22}
.mini{position:relative;height:8px;border-radius:999px;background:var(--line);margin:14px 0 10px;overflow:hidden}
.mini i{position:absolute;top:0;bottom:0}
.mini .p{background:var(--ev-p)}.mini .w{background:var(--ev-w)}.mini .o{background:var(--open);opacity:.55}
.mini .n{background:var(--alarm);width:2px}
.ppl{display:flex;gap:6px;flex-wrap:wrap;font-size:12.5px;color:var(--muted)}.ppl span{background:var(--panel);border-radius:999px;padding:4px 10px}
/* today, open */
.pinbar{padding:14px 16px 0;font:600 11px var(--body);letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.since{margin:6px 16px 12px;padding:11px 13px;border-radius:14px;background:var(--since-bg);font-size:14px}
.since b{display:block;font:600 10.5px var(--body);letter-spacing:.08em;text-transform:uppercase;color:var(--since-ink);margin-bottom:4px}
.tabs{display:flex;gap:6px;padding:0 16px 12px;overflow-x:auto;scrollbar-width:none}
.tab{flex:0 0 auto;padding:6px 13px;border-radius:999px;background:var(--tab-bg);font:500 13px var(--body);color:var(--tab-ink);border:0;cursor:pointer}
.tab.on{background:var(--tab-on);color:var(--tab-on-ink)}
.carw{position:relative}
.car{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:0 16px}.car::-webkit-scrollbar{display:none}
.slide{flex:0 0 88%;scroll-snap-align:center;border-radius:18px;overflow:hidden;padding:18px;display:flex;flex-direction:column}
.who{display:flex;align-items:center;gap:10px}
.face{width:38px;height:38px;border-radius:50%;background:var(--card);display:grid;place-items:center;font-size:var(--e-face)}
.wn{font-family:var(--display);font-weight:var(--wd);letter-spacing:var(--track);font-size:22px;line-height:1.05}.ws{font-size:13px;color:var(--muted)}
.me{background:var(--s-me);--pc:var(--pc-me)}.cour{background:var(--s-co);--pc:var(--pc-co)}.vin{background:var(--s-vin);--pc:var(--pc-vin)}.pops{background:var(--s-pops);--pc:var(--pc-pops)}.pri{background:var(--s-me);--pc:var(--pc-me)}
.day{position:relative;margin:26px 0 6px 40px;height:300px;border-left:1px solid var(--day-line)}
.hr{position:absolute;left:-42px;width:34px;text-align:right;font-size:10.5px;color:var(--muted);transform:translateY(-6px)}
.colh{position:absolute;top:-17px;font:600 9.5px var(--body);letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.ev{position:absolute;border-radius:7px;padding:2px 7px;font-size:11.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ev.p{left:6px;width:calc(50% - 10px);background:var(--ev-p);color:var(--ev-p-ink,#fff)}
.ev.w{left:calc(50% + 2px);right:0;background:var(--ev-w);color:var(--ev-w-ink)}
.ev.done{opacity:.4}.ev.done::after{content:" ✓"}
.open{position:absolute;left:4px;right:0;border-radius:9px;border:1.5px dashed var(--open);background:var(--open-fill);display:grid;place-items:center;font:600 12.5px var(--body);color:var(--open-ink)}
.clash{box-shadow:0 0 0 2px var(--alarm)}
.nowl{position:absolute;left:-6px;right:0;height:0;border-top:1.5px solid var(--alarm);z-index:3}
.nowl span{position:absolute;left:-40px;top:-9px;background:var(--alarm);color:#fff;font:600 9.5px var(--body);padding:2px 5px;border-radius:6px}
.sum{display:grid;gap:6px;margin-top:12px}
.sum div{font-size:14px;padding:8px 11px;border-radius:11px;background:var(--card)}
.sum .g,.sum .r{font-weight:500}
.strip{position:relative;height:10px;border-radius:999px;background:var(--line);margin:18px 0 6px}
.strip .on{position:absolute;top:0;bottom:0;border-radius:999px;background:var(--pc)}
.strip .pin{position:absolute;top:-5px;bottom:-5px;width:2px;background:var(--ink);border-radius:2px}
.ticks{display:flex;justify-content:space-between;font-size:10.5px;color:var(--muted);margin-bottom:10px}
.line{display:grid;grid-template-columns:54px 1fr;gap:10px;padding:10px 0;border-top:1px solid var(--line);font-size:15px}
.line .t{font:var(--wd) 14px var(--display);color:var(--pc)}
.quiet{font-size:13.5px;color:var(--muted);margin-top:auto;padding-top:8px}
/* this week stickers + countdowns: playful uses each card's own colour, the other styles their own palette */
.stick,.cds{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding:2px 16px 8px;scroll-snap-type:x mandatory}.stick::-webkit-scrollbar,.cds::-webkit-scrollbar{display:none}
.st,.cd{flex:0 0 148px;scroll-snap-align:start;border-radius:18px;padding:14px;min-height:170px;display:flex;flex-direction:column;background:var(--tint);position:relative}
[data-theme=playful] .st,[data-theme=playful] .cd{background:var(--b)}
.st .d{font:600 10.5px var(--body);letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.st .e{font-size:var(--e-big);line-height:1;margin:10px 0 8px}
.st .t{font-family:var(--display);font-weight:var(--wd);letter-spacing:var(--track);font-size:16.5px;line-height:1.15}
.st .s{font-size:12.5px;margin-top:6px;color:var(--muted)}
.st.past{opacity:.45}.st.past::after{content:"✓";position:absolute;top:12px;right:14px;font-weight:600;color:var(--muted)}
.st.today{box-shadow:0 0 0 1.5px var(--accent)}.st.today .d{color:var(--accent)}
.hint{padding:0 16px;font-size:12px;color:var(--faint)}
.cd{flex-basis:128px;min-height:150px}
.cd .n{font:var(--wd) 46px/1 var(--display);letter-spacing:-.02em}.cd .u{font:600 10px var(--body);letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-top:4px}
.cd .e{font-size:var(--e-mid);margin-top:auto}.cd .t{font-weight:600;font-size:13.5px;line-height:1.2;margin-top:4px}.cd .s{font-size:12px;color:var(--muted)}
/* what changed */
.chg{margin:2px 16px 0;border-radius:16px;background:var(--panel);overflow:hidden}
.cr{padding:13px 14px;border-top:1px solid var(--line)}.cr:first-child{border-top:0}
.cr .when{font:600 10.5px var(--body);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.cr .was{text-decoration:line-through;color:var(--faint);font-size:13.5px;margin-top:4px}
.cr .nowv{font-weight:600;font-size:15px}.cr .nowv::before{content:"→ ";color:var(--accent)}
.cr .src{font-size:12.5px;color:var(--muted);margin-top:3px}
.chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:7px}
.chip{font:500 11.5px var(--body);padding:3px 9px;border-radius:999px;background:var(--chip-ok);color:var(--good)}.chip.no{background:var(--chip-no);color:var(--bad)}
/* decision + evening */
.fork{margin:2px 16px 0;display:grid;gap:10px}
.fq{border-radius:16px;padding:16px;background:var(--fq)}
.fq.eve{background:var(--eve);margin:0 16px}
.fq .k{font-size:var(--e-mid)}.fq .q{font-family:var(--display);font-weight:var(--wd);letter-spacing:var(--track);font-size:19px;line-height:1.2;margin-top:6px}
.fq .ctx{font-size:14px;margin-top:6px;color:var(--muted)}
.fq .acts{padding:12px 0 0}
.fq textarea{width:100%;margin-top:10px;border:1px solid var(--line);border-radius:12px;padding:10px;font:15px var(--body);background:var(--card);color:var(--ink)}
.sent{margin-top:8px;font-size:13.5px;color:var(--good);font-weight:500}
/* who drives */
.drv{margin:2px 16px 0;border-radius:16px;background:var(--panel);padding:10px}
.drv table{width:100%;border-collapse:separate;border-spacing:4px;font-size:12.5px}
.drv th{font:600 9.5px var(--body);letter-spacing:.08em;text-transform:uppercase;color:var(--muted);text-align:left;padding:2px 4px}
.drv td{border-radius:9px;padding:7px 7px;background:var(--cell,#fff);font-weight:500}
.drv td.d{background:none;font-weight:600;width:36px;color:var(--muted)}
.drv .w-me{background:var(--pc-me);color:#fff}.drv .w-vin{background:var(--pc-vin);color:#fff}.drv .w-co{background:var(--pc-co);color:#fff}.drv .w-pops{background:var(--pc-pops);color:#fff}
.drv .chgd{box-shadow:0 0 0 2px var(--alarm)}
.drv .past td:not(.d){opacity:.4}
.tally{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;font-size:12.5px}.tally span{background:var(--card);border-radius:999px;padding:4px 10px;font-weight:500}
/* next week */
.nw{margin:2px 16px 0;border-radius:18px;padding:18px 12px 14px;color:var(--nw-ink);background:var(--nw)}
.nw .big{font-family:var(--display);font-weight:var(--wd);letter-spacing:var(--track);font-size:24px;line-height:1.1;padding:0 4px}
.nw .sub{opacity:.75;font-size:13.5px;margin-top:6px;padding:0 4px}
.grid{display:grid;grid-template-columns:40px repeat(4,1fr);gap:4px;margin-top:14px;font-size:11.5px;line-height:1.25}
.grid .h{font:600 9.5px var(--body);letter-spacing:.08em;text-transform:uppercase;opacity:.65;text-align:center;padding-bottom:2px}
.grid .dd{font-weight:600;font-size:12px;padding-top:7px;opacity:.85}
.grid .c{border-radius:8px;padding:6px 5px;background:var(--nw-cell);min-height:40px}
.c.home{background:var(--home);color:var(--home-ink);font-weight:500}.c.kids{background:var(--kids);color:var(--kids-ink);font-weight:500}
.c.off{opacity:.5}.c.alert{box-shadow:inset 0 0 0 1.5px var(--nw-alert)}.c.party{background:var(--party);color:var(--party-ink);font-weight:500}
.q{opacity:.65;font-weight:600}
.bday{grid-column:2 / 6;border-radius:8px;padding:6px 8px;background:var(--party);color:var(--party-ink);font:600 12.5px var(--body);text-align:center}
.key{display:flex;gap:10px;flex-wrap:wrap;font-size:11px;margin-top:12px;opacity:.8;padding:0 4px}
.key i{display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:4px;vertical-align:-1px}
.nw .note{margin-top:12px;font-size:13px;background:var(--nw-cell);border-radius:12px;padding:10px 12px}
/* sign in */
.signin{max-width:360px;margin:18vh auto 0;padding:0 24px;text-align:center}
.signin h1{font:var(--wd) 32px var(--display);margin:8px 0}.signin p{color:var(--muted)}
.signin input{width:100%;padding:13px;border-radius:12px;border:1px solid var(--line);font:16px var(--body);margin-top:12px;background:var(--card);color:var(--ink)}
.signin button{width:100%;padding:13px;border-radius:12px;border:0;background:var(--accent);color:var(--accent-ink);font:600 16px var(--body);margin-top:10px}
.empty{padding:40px 20px;text-align:center;color:var(--muted)}
`;

// Client code. Plain strings and + joins only (no template literals), so it can sit inside this file safely.
const CLIENT = String.raw`
var THEMES = [["linen","Linen","#F6F3EE","#3E6B63"],["mist","Mist","#F3F5F8","#44617D"],["slate","Slate","#1B1E23","#A9C3DE"],["playful","Playful","#EEF4FD","#2F7DE1"]];
function setTheme(t){ document.documentElement.dataset.theme = t; try { localStorage.setItem("dory-theme", t); } catch (e) {}
  var bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim(); var m = document.querySelector('meta[name=theme-color]'); if (m && bg) m.content = bg;
  Array.prototype.forEach.call(document.querySelectorAll(".th"), function(b){ b.classList.toggle("on", b.dataset.t === t); }); }
(function(){ var bar = document.getElementById("themes");
  THEMES.forEach(function(t){ var b = document.createElement("button"); b.className = "th"; b.dataset.t = t[0];
    var i = document.createElement("i"); i.style.background = "linear-gradient(135deg," + t[2] + " 50%," + t[3] + " 50%)"; b.append(i, t[1]);
    b.onclick = function(){ setTheme(t[0]); }; bar.append(b); });
  var saved = "linen"; try { saved = localStorage.getItem("dory-theme") || (new URLSearchParams(location.search).get("style")) || "linen"; } catch (e) {}
  setTheme(saved);
  document.getElementById("aa").onclick = function(){ bar.classList.toggle("hide"); };
})();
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
  (d.stickers || []).forEach(function(x, i){
    var st = h("div", "st " + (x.state || "")); st.style.setProperty("--b", x.bg || "#EEF1F6"); st.style.setProperty("--tint", "var(--t" + (i % 5) + ")");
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
  var ks = nw.querySelectorAll(".key i"); ks[0].style.background = "var(--home)"; ks[1].style.background = "var(--kids)"; ks[2].style.boxShadow = "inset 0 0 0 1.5px var(--nw-alert)";
  if (d.note) nw.append(h("div", "note", d.note));
  a.append(nw); return foot(a, d);
};
V.countdowns = function(d){
  var a = head(d.tm, "Coming up"), s = h("div", "cds"), today = new Date(); today.setHours(0, 0, 0, 0);
  var ci = 0;
  (d.items || []).forEach(function(x){
    var days = Math.round((new Date(x.date + "T00:00") - today) / 86400000); if (days < 0) return;
    s.append(add(h("div", "cd"), h("div", "n", days === 0 ? "🎉" : String(days)), h("div", "u", days === 0 ? "today" : days === 1 ? "day" : "days"),
      h("div", "e", x.emoji || "📅"), h("div", "t", x.label), x.sub ? h("div", "s", x.sub) : null));
    s.lastChild.style.setProperty("--b", x.bg || "#EEF1F6"); s.lastChild.style.setProperty("--tint", "var(--t" + (ci++ % 5) + ")");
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
    + '<title>Dory</title><script>try{document.documentElement.dataset.theme=localStorage.getItem("dory-theme")||"linen"}catch(e){}</script><style>' + CSS + '</style></head><body>'
    + '<div id="signin" class="signin hide"><div style="font-size:54px">🐠</div><h1>Dory</h1><p>Your day and your week.</p>'
    + '<form id="f"><input id="email" type="email" autocomplete="email" placeholder="Your email" required><button>Email me a sign-in link</button></form><p id="msg"></p></div>'
    + '<div id="app" class="wrap hide"><div class="top"><b>🐠 Dory</b><span class="sp"></span><span id="who"></span><button id="out">Sign out</button><button id="aa" class="aa" title="Style">Aa</button></div><div id="themes" class="themes hide"></div><div id="feed"></div></div>'
    + '<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"></script>'
    + '<script>var CFG = ' + cfg + ';\n' + CLIENT + '</script></body></html>';
}

export const doryManifest = JSON.stringify({
  name: 'Dory', short_name: 'Dory', start_url: '/dory', scope: '/dory', display: 'standalone',
  background_color: '#FAF8F5', theme_color: '#FAF8F5',
});
