import { createHash } from 'crypto';
// Dory's feed (Priya 12/17). The look is the approved mock-up (vault outputs/feed-app/dory-feed.html).
// The page only READS Dory's rows in the cards table; the database shows each person their own cards (row rules), so
// Vinod's phone never receives Priya's cards. Uses the publishable key only, never the secret one.

const CSS = String.raw`
/* ---- Styles (Priya 12/17: "more elegant, more modern… style buttons so users can customize their look").
   Every colour, font and size lives in a style; the rules below only use the names. ---- */
:root{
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
[data-mode=dark]:not([data-look=playful]){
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
[data-look=modern][data-mode=light]{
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
[data-look=playful]{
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
.th .aa-s{font-size:17px;line-height:1;padding:2px 4px}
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
.arya{background:var(--t1);--pc:#D77A97}.raya{background:var(--t3);--pc:#5E9BD6}.me{background:var(--s-me);--pc:var(--pc-me)}.cour{background:var(--s-co);--pc:var(--pc-co)}.vin{background:var(--s-vin);--pc:var(--pc-vin)}.pops{background:var(--s-pops);--pc:var(--pc-pops)}.pri{background:var(--s-me);--pc:var(--pc-me)}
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
[data-look=playful] .st,[data-look=playful] .cd{background:var(--b)}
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
.qm{opacity:.65;font-weight:600}
.bday{grid-column:2 / 6;border-radius:8px;padding:6px 8px;background:var(--party);color:var(--party-ink);font:600 12.5px var(--body);text-align:center}
.key{display:flex;gap:10px;flex-wrap:wrap;font-size:11px;margin-top:12px;opacity:.8;padding:0 4px}
.key i{display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:4px;vertical-align:-1px}
.nw .note{margin-top:12px;font-size:13px;background:var(--nw-cell);border-radius:12px;padding:10px 12px}

/* ===== LOOKS (Priya 12/17: "font and a more modern look… not just colors"). Each look changes type, layout, shapes and icons. ===== */
.sec,.mast,.fi{display:none}
html:not([data-look=playful]) .hd,html:not([data-look=playful]) .lab,html:not([data-look=playful]) .pinbar,html:not([data-look=playful]) .feedhd,
html:not([data-look=playful]) .fe,html:not([data-look=playful]) .st .e,html:not([data-look=playful]) .cd .e,html:not([data-look=playful]) .fq .k{display:none}
html:not([data-look=playful]) .sec,html:not([data-look=playful]) .mast{display:flex}
html:not([data-look=playful]) .fi{display:block}
html:not([data-look=playful]) .opt[href]::after{content:" ↗";opacity:.6}
.mast{flex-direction:column}
.sec svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex:none}
.fi{font:600 15px var(--body)}
body{font-variant-numeric:tabular-nums}

/* --- Editorial: a calm magazine. Serif headlines, hairline rules, no boxes, no emoji. --- */
[data-look=studio]{--display:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;--body:-apple-system,"SF Pro Text",system-ui,"Inter Variable",sans-serif;--wd:400;--track:-.01em}
[data-look=studio][data-mode=light]{--bg:#FBF9F5;--card:#FBF9F5;--ink:#141414;--muted:#77716A;--faint:#ABA59C;--line:#E6E0D6;--accent:#B4532A;--accent-ink:#fff;
 --panel:#F4F0E9;--cell:#FFFFFF;--since-bg:#F4F0E9;--since-ink:#8C5A3C;--tab-on:#141414;--s-me:#F1F0EE;--s-co:#F0F2EE;--s-vin:#F2F0F3;--s-pops:#F5F0EA;
 --pc-me:#44607E;--pc-co:#5E806A;--pc-vin:#74668F;--pc-pops:#9A7650;--ev-p:#44607E;--ev-w:#E3DDD3;--alarm:#B4532A;--good:#4F6F57;--bad:#A4452E;
 --t0:#F4F0E9;--t1:#F4F0E9;--t2:#F4F0E9;--t3:#F4F0E9;--t4:#F4F0E9}
[data-look=studio][data-mode=dark]{--accent:#E39A6F;--alarm:#E39A6F;--bg:#121212;--card:#121212}
[data-look=studio]{--nw:transparent;--nw-ink:var(--ink);--nw-cell:var(--panel)}
[data-look=studio] .wrap{max-width:460px}
[data-look=studio] .top{padding:10px 22px 4px}
[data-look=studio] .top b{font:600 11px var(--body);letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}

[data-look=studio] .mast{padding:6px 22px 22px}
[data-look=studio] .mast .d1{font:400 52px/0.95 var(--display);letter-spacing:-.01em}
[data-look=studio] .mast .d1 em{color:var(--accent)}
[data-look=studio] .mast .d2{font:500 11px var(--body);letter-spacing:.18em;text-transform:uppercase;color:var(--muted);margin-top:10px}
[data-look=studio] .post{background:transparent;margin:0 22px;border:0;border-top:1px solid var(--ink);border-radius:0;box-shadow:none;padding:0 0 26px;overflow:visible}
[data-look=studio] .sec{align-items:baseline;gap:12px;padding:11px 0 16px;font:600 10.5px var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--ink)}
[data-look=studio] .sec svg{display:none}[data-look=studio] .sec .no{color:var(--accent)}
[data-look=studio] .sec .st2{margin-left:auto;font-weight:400;letter-spacing:.02em;text-transform:none;color:var(--muted)}
[data-look=studio] .chg,[data-look=studio] .drv,[data-look=studio] .nw,[data-look=studio] .fork,[data-look=studio] .fq.eve,[data-look=studio] .since,
[data-look=studio] .tabs,[data-look=studio] .cap,[data-look=studio] .why,[data-look=studio] .acts,[data-look=studio] .hint{margin-left:0;margin-right:0;padding-left:0;padding-right:0}
[data-look=studio] .car,[data-look=studio] .stick,[data-look=studio] .cds{padding-left:0;padding-right:0}
[data-look=studio] .fold{background:transparent;box-shadow:none;border-radius:0;margin:0 22px 26px;padding:0}
[data-look=studio] .fold .r1{color:var(--accent);letter-spacing:.16em;font-size:10.5px}
[data-look=studio] .fold .line1{font-size:36px;line-height:1.05;margin-top:10px}
[data-look=studio] .mini{height:3px;margin:18px 0 12px}
[data-look=studio] .ppl span{background:none;padding:0;margin-right:10px}
[data-look=studio] .since{background:none;border-left:2px solid var(--accent);border-radius:0;padding:2px 0 2px 14px;margin-bottom:18px}
[data-look=studio] .tab{background:none;border-radius:0;padding:6px 0;margin-right:18px;color:var(--muted)}
[data-look=studio] .tab.on{background:none;color:var(--ink);box-shadow:inset 0 -1.5px 0 var(--ink)}
[data-look=studio] .slide{border-radius:4px;flex-basis:92%}
[data-look=studio] .wn{font-size:30px}
[data-look=studio] .face{background:none;width:auto;height:auto;display:none}
[data-look=studio] .st,[data-look=studio] .cd{background:transparent!important;border-radius:0;border-left:1px solid var(--line);padding:2px 16px 4px;min-height:0;box-shadow:none}
[data-look=studio] .stick>:first-child,[data-look=studio] .cds>:first-child{border-left:0;padding-left:0}
[data-look=studio] .st .t{font-size:23px;line-height:1.05}
[data-look=studio] .st.today{box-shadow:none}[data-look=studio] .st.today .t{color:var(--accent)}
[data-look=studio] .cd .n{font-size:68px;font-weight:400}
[data-look=studio] .chg{background:none;border-radius:0}[data-look=studio] .cr{padding:14px 0}
[data-look=studio] .cr .nowv{font:400 22px/1.15 var(--display)}[data-look=studio] .cr .nowv::before{content:""}
[data-look=studio] .chip{background:none;padding:0;margin-right:8px}
[data-look=studio] .drv{background:none;padding:0}[data-look=studio] .drv table{border-spacing:0 6px}
[data-look=studio] .fq{background:none;border-left:2px solid var(--accent);border-radius:0;padding:2px 0 2px 16px}
[data-look=studio] .fq .q{font-size:30px;line-height:1.05}
[data-look=studio] .opt{border:1px solid var(--ink);border-radius:999px;background:transparent}
[data-look=studio] .opt.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
[data-look=studio] .nw{padding:0}[data-look=studio] .nw .big{font-size:34px;padding:0}[data-look=studio] .nw .sub{opacity:1;color:var(--muted);padding:0}
[data-look=studio] .grid .c{background:var(--panel)}
[data-look=studio] .cap{font:400 21px/1.25 var(--display);padding-top:16px}[data-look=studio] .cap b{display:none}


/* --- Studio (Priya 12/17: like Chris Dally's KitUp, "nice and professional"): black + ivory, one serif, spaced capitals, no emoji, no colour blocks. --- */
[data-look=studio][data-mode=dark]{--wd:400;--sc:#141417;--sc-line:rgba(244,239,230,.10);--nw:transparent;--nw-ink:var(--ink);--nw-cell:var(--panel);--display:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;--bg:#0B0B0D;--card:#0B0B0D;--ink:#F4EFE6;--muted:#A29D93;--faint:#6F6A62;--line:rgba(244,239,230,.12);--accent:#C8643C;--accent-ink:#0B0B0D;
 --panel:#1C1C20;--cell:#1C1C20;--since-bg:transparent;--since-ink:#C8643C;--tab-on:#F4EFE6;
 --s-me:#1C1C20;--s-co:#1C1C20;--s-vin:#1C1C20;--s-pops:#1C1C20;--pc-me:#F4EFE6;--pc-co:#A9B9A6;--pc-vin:#B7AACB;--pc-pops:#D9A577;
 --ev-p:#F4EFE6;--ev-p-ink:#0B0B0D;--ev-w:#26262B;--ev-w-ink:#D9D3C8;--day-line:rgba(244,239,230,.16);--open:#A9B9A6;--open-fill:rgba(169,185,166,.08);--open-ink:#C9D6C6;
 --alarm:#C8643C;--good:#C9D6C6;--bad:#E08A63;--home:rgba(244,239,230,.13);--home-ink:#F4EFE6;--kids:rgba(217,165,119,.22);--kids-ink:#F4EFE6;--party:rgba(200,100,60,.34);--party-ink:#F4EFE6;--nw-alert:#C8643C}
[data-look=studio][data-mode=light]{--wd:400;--sc:#FBF8F2;--sc-line:rgba(11,11,13,.08);--nw:transparent;--nw-ink:var(--ink);--nw-cell:var(--panel);--bg:#F4EFE6;--card:#F4EFE6;--ink:#0B0B0D;--muted:#6F6A62;--faint:#A29D93;--line:rgba(11,11,13,.12);--accent:#B4532A;--accent-ink:#F4EFE6;
 --panel:#F1ECE2;--cell:#F1ECE2;--since-bg:transparent;--since-ink:#B4532A;--tab-on:#0B0B0D;
 --s-me:#F1ECE2;--s-co:#F1ECE2;--s-vin:#F1ECE2;--s-pops:#F1ECE2;--pc-me:#0B0B0D;--pc-co:#5E7A62;--pc-vin:#6E6290;--pc-pops:#A0703F;
 --ev-p:#0B0B0D;--ev-p-ink:#F4EFE6;--ev-w:#DDD6C9;--ev-w-ink:#2A2620;--day-line:rgba(11,11,13,.16);--open:#5E7A62;--open-fill:rgba(94,122,98,.08);--open-ink:#4A644E;
 --alarm:#B4532A;--good:#4A644E;--bad:#B4532A;--home:rgba(11,11,13,.07);--home-ink:#0B0B0D;--kids:rgba(160,112,63,.18);--kids-ink:#0B0B0D;--party:rgba(180,83,42,.22);--party-ink:#0B0B0D;--nw-alert:#B4532A}
[data-look=studio] .top{padding:14px 22px 6px}
[data-look=studio] .top b{font:300 24px/1 -apple-system,system-ui,sans-serif;letter-spacing:.08em;text-transform:lowercase;color:var(--ink)}
[data-look=studio] .top b::after{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--accent);margin-left:3px;vertical-align:14px}
[data-look=studio] .top #who,[data-look=studio] .top button{font:500 11px var(--body);letter-spacing:.14em;text-transform:uppercase}
[data-look=studio] .top .aa{font:400 16px var(--display);letter-spacing:0;text-transform:none;border-radius:6px;background:transparent;box-shadow:inset 0 0 0 1px var(--line)}
[data-look=studio] .th{border-radius:6px;font:500 11px var(--body);letter-spacing:.12em;text-transform:uppercase;background:transparent}
[data-look=studio] .th.on{background:var(--ink);color:var(--bg);box-shadow:none}
[data-look=studio] .mast .d1{font:400 46px/1.02 var(--display)}
[data-look=studio] .mast .d1 em{font-style:italic;color:var(--ink)}
[data-look=studio] .mast .d2{letter-spacing:.2em}
[data-look=studio] .post,[data-look=studio] .fold{background:var(--sc);border:1px solid var(--sc-line);border-radius:12px;margin:0 14px 16px;padding:0 18px 20px;box-shadow:0 1px 0 rgba(255,255,255,.03) inset,0 14px 34px rgba(0,0,0,.18)}
[data-look=studio][data-mode=light] .post,[data-look=studio][data-mode=light] .fold{box-shadow:0 1px 2px rgba(11,11,13,.04),0 10px 28px rgba(11,11,13,.06)}
[data-look=studio] .fold{padding:20px 18px 18px;margin-bottom:22px;border-top:2px solid var(--accent)}
[data-look=studio] .sec{border-bottom:1px solid var(--line);margin:0 -18px 16px;padding:14px 18px 13px}
[data-look=studio] .sec{color:var(--muted);letter-spacing:.2em;font-size:10.5px;padding:14px 0 18px}
[data-look=studio] .fold .line1{font-size:34px;line-height:1.08}
[data-look=studio] .line1 .r,[data-look=studio] .cr .nowv em{font-style:italic;color:var(--accent)}
[data-look=studio] .fold .r1{color:var(--muted);letter-spacing:.2em}
[data-look=studio] .ppl{font:500 10.5px var(--body);letter-spacing:.14em;text-transform:uppercase}
[data-look=studio] .mini{background:var(--line)}
[data-look=studio] .since{border-left:1px solid var(--accent);font-size:15px}
[data-look=studio] .since b{letter-spacing:.2em}
[data-look=studio] .tab{font:500 10.5px var(--body);letter-spacing:.16em;text-transform:uppercase;margin-right:20px}
[data-look=studio] .slide{border-radius:6px;box-shadow:inset 0 0 0 1px var(--line)}
[data-look=studio] .wn{font-size:32px}[data-look=studio] .ws{letter-spacing:.02em}
[data-look=studio] .ev{border-radius:3px;font-weight:500}
[data-look=studio] .line{font-size:15.5px}[data-look=studio] .line .t{font:400 16px var(--display);font-style:italic;color:var(--muted)}
[data-look=studio] .sum div{background:transparent;padding:6px 0;border-top:1px solid var(--line);border-radius:0}
[data-look=studio] .st .d,[data-look=studio] .cd .u,[data-look=studio] .cr .when,[data-look=studio] .drv th,[data-look=studio] .grid .h{letter-spacing:.2em}
[data-look=studio] .st .t{font-size:24px}[data-look=studio] .st.today .t{font-style:italic;color:var(--ink)}[data-look=studio] .st.today .d{color:var(--accent)}
[data-look=studio] .cd .n{font-size:72px;line-height:.9}
[data-look=studio] .cd .t{font:400 17px/1.15 var(--display)}
[data-look=studio] .cr .nowv{font-size:24px}
[data-look=studio] .chip{font:500 10px var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--muted)!important}
[data-look=studio] .chip.no{color:var(--accent)!important}
[data-look=studio] .drv td{background:transparent;box-shadow:inset 0 -1px 0 var(--line);border-radius:0;padding:9px 4px;font-weight:400;color:var(--ink)}
[data-look=studio] .drv td.d{font:400 16px var(--display);font-style:italic;color:var(--muted);box-shadow:none}
[data-look=studio] .drv .w-me,[data-look=studio] .drv .w-vin,[data-look=studio] .drv .w-co,[data-look=studio] .drv .w-pops{background:transparent;color:var(--ink)}
[data-look=studio] .drv [class*=w-]::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;margin-right:7px;vertical-align:1px;background:var(--pc-me)}
[data-look=studio] .drv .w-vin::before{background:var(--pc-vin)}[data-look=studio] .drv .w-co::before{background:var(--pc-co)}[data-look=studio] .drv .w-pops::before{background:var(--pc-pops)}
[data-look=studio] .drv .chgd{box-shadow:inset 0 -1px 0 var(--accent);color:var(--accent)!important;font-style:italic}
[data-look=studio] .tally span{background:transparent;padding:0;margin-right:14px;font:500 10.5px var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
[data-look=studio] .fq{border-left:1px solid var(--accent)}
[data-look=studio] .fq .q{font-size:32px}
[data-look=studio] .opt{border-radius:6px;border:1px solid var(--line);padding:13px 16px;font:600 11.5px var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--ink)}
[data-look=studio] .opt.on,[data-look=studio] .fq .opt:first-child{background:var(--ink);color:var(--bg);border-color:var(--ink)}
[data-look=studio] .fq .opt:first-child:not(.on){background:transparent;color:var(--ink);border-color:var(--ink)}
[data-look=studio] .fq .acts{flex-direction:column}[data-look=studio] .fq .acts .opt{text-align:center}
[data-look=studio] .nw .big{font-size:36px}
[data-look=studio] .grid .c{border-radius:3px;background:var(--panel)}
[data-look=studio] .bday{border-radius:3px;font:400 15px var(--display);font-style:italic;letter-spacing:0}
[data-look=studio] .key{letter-spacing:.12em;text-transform:uppercase;font-size:9.5px}
[data-look=studio] .cap{font-size:19px;color:var(--ink)}
[data-look=studio] .why{letter-spacing:.02em}
[data-look=studio] .signin h1{font:300 40px -apple-system,system-ui,sans-serif;letter-spacing:.08em;text-transform:lowercase}
[data-look=studio] .signin button{border-radius:6px;background:var(--ink);color:var(--bg);font:600 12px var(--body);letter-spacing:.16em;text-transform:uppercase;padding:16px}
[data-look=studio] .signin input{border-radius:6px}


[data-look=studio] .post>.sec{padding:14px 18px 13px;margin:0 -18px 18px}
[data-look=studio] .cds,[data-look=studio] .stick{margin-right:-18px;padding-right:18px}
/* swipe decks (Priya 12/17: long cards -> summary up front + side-scrolling slides) */
.dsum{padding:0 16px 10px;font-size:13.5px;color:var(--muted)}.dsum b{color:var(--alarm);font-weight:600}
.dsl{background:var(--panel);padding:16px}
.tab.flag::after{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--alarm);margin-left:6px;vertical-align:2px}
.dsl.cr{border-top:0}.deck .car{align-items:flex-start;overflow-y:hidden;transition:height .25s ease}
.nw .sub{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.nw .deck{margin:12px -12px 0}.nw .dsum{color:inherit;opacity:.85}.nw .dsl{background:var(--nw-cell);color:var(--nw-ink)}
.nwd .bday{margin:0 0 8px}
.nr{display:grid;grid-template-columns:52px 1fr;gap:8px;align-items:center;padding:4px 0}
.nn{font:600 10px var(--body);letter-spacing:.08em;text-transform:uppercase;opacity:.65}
.nr .c{border-radius:8px;padding:7px 9px;background:var(--cell);font-size:13px}
.more{margin-top:6px;border:0;background:none;color:var(--muted);font:500 12px var(--body);cursor:pointer;padding:4px 2px}
tr.hide{display:none}
.tally{margin:0 0 6px}
.cap.clamp{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;cursor:pointer}
.why{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
[data-look=studio] .dsum,[data-look=studio] .nw .deck{padding-left:0;margin-left:0;margin-right:0}
[data-look=studio] .dsl{border-radius:6px;box-shadow:inset 0 0 0 1px var(--line);background:var(--panel)}
[data-look=studio] .dsl .nowv{font-size:22px}
[data-look=studio] .fq .acts{flex-direction:row}[data-look=studio] .fq .acts .opt{flex:1 1 40%}
[data-look=studio] .nr .c{border-radius:3px}
[data-look=studio] .nw .big{font-size:30px}[data-look=studio] .stick .st .t{font-size:19px;line-height:1.15}[data-look=studio] .stick .st{min-height:0}
[data-look=spa] .dsum{text-align:center;padding:0 24px 12px}[data-look=spa] .dsl{border-radius:22px}[data-look=spa] .deck .tabs{padding:0 18px 12px}
[data-look=spa] .fq .acts .opt{flex:1 1 40%}
[data-look=modern] .dsl{border-radius:18px;background:var(--tile);box-shadow:inset 0 0 0 1px var(--line)}

/* likes + comments */
.rxw{border-top:1px solid var(--line);margin-top:6px}
.rx{display:flex;gap:4px;padding:6px 10px}
.rxb{border:0;background:none;font:500 13px var(--body);color:var(--muted);padding:7px 10px;border-radius:999px;cursor:pointer}
.rxb.on{color:var(--alarm);font-weight:600}
.rxc{padding:0 16px 12px}.rxc textarea{width:100%;box-sizing:border-box;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:15px var(--body);padding:10px}
.rxc .opt{margin-top:8px}
.rxn{padding:0 16px 12px;font-size:13px;color:var(--muted);font-style:italic}
[data-look=studio] .rx,[data-look=studio] .rxc,[data-look=studio] .rxn{padding-left:0;padding-right:0}
[data-look=studio] .rxb{font:600 10.5px var(--body);letter-spacing:.16em;text-transform:uppercase;padding:10px 12px 4px 0}
[data-look=studio] .rxb.on{color:var(--accent)}
[data-look=spa] .rx{justify-content:center}[data-look=spa] .rxb{letter-spacing:.12em;text-transform:uppercase;font-size:11px;font-weight:400}

/* ask */
.askf{display:flex;gap:8px;margin:0 16px 14px}
.askf input{flex:1;min-width:0;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:15px var(--body);padding:11px 16px}
.askf button{border:0;border-radius:999px;background:var(--accent);color:var(--accent-ink);font:600 14px var(--body);padding:0 18px;cursor:pointer}
.post.ask{padding:14px 16px}
.askq{font-weight:600;font-size:15px}.askh{font:600 10.5px var(--body);letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:10px 0 4px}
.aska{font-size:14.5px;padding:8px 0;border-top:1px solid var(--line)}.askh+.aska{border-top:0}
.askw{font-size:13.5px;color:var(--muted);margin-top:6px}
.post.ask .acts{padding:10px 0 0}
[data-look=studio] .askf{margin:0 14px 18px}[data-look=studio] .askf input{border-radius:6px}[data-look=studio] .askf button{border-radius:6px;background:var(--ink);color:var(--bg);letter-spacing:.14em;text-transform:uppercase;font-size:11px}
[data-look=studio] .post.ask{padding:16px 18px}[data-look=studio] .askq{font:400 21px var(--display)}
[data-look=spa] .askf{margin:0 18px 18px}[data-look=spa] .post.ask{text-align:center}

/* what's different this week */
.diff{margin:0 16px 12px;padding:12px 14px;border-radius:16px;background:var(--since-bg)}
.dfh{font:600 10.5px var(--body);letter-spacing:.08em;text-transform:uppercase;color:var(--since-ink);margin-bottom:4px}
.dfr{display:grid;grid-template-columns:40px 1fr;gap:8px;padding:5px 0;font-size:14px;border-top:1px solid var(--line)}.dfh+.dfr{border-top:0}
.dfd{font-weight:600;color:var(--muted)}
[data-look=studio] .diff{margin:0 0 14px;border-radius:6px;background:transparent;box-shadow:inset 0 0 0 1px var(--line)}[data-look=studio] .dfh{letter-spacing:.2em;color:var(--accent)}
[data-look=studio] .dfr{font:400 17px/1.3 var(--display)}[data-look=studio] .dfd{font:italic 400 15px var(--display)}
[data-look=spa] .diff{margin:0 18px 14px;border-radius:22px}

.decst{margin-top:12px;padding:10px 12px;border-radius:12px;background:var(--since-bg);font-size:13.5px}.decst b{display:block;color:var(--since-ink);font-weight:600;margin-bottom:2px}
[data-look=studio] .decst{border-radius:4px;background:transparent;box-shadow:inset 0 0 0 1px var(--line)}

#cf{margin-top:10px}
/* --- Galaxy tabs (Priya 12/17: more individual tabs, less in one view) --- */
.dots{justify-content:center;gap:5px;padding:8px 0 2px;overflow:visible}
.dots .tab{width:6px;height:6px;min-width:0;padding:0;border-radius:50%;background:var(--line);box-shadow:none}
.dots .tab.on{background:var(--accent);box-shadow:none}.dots .tab.flag{background:var(--alarm)}.dots .tab.flag::after{display:none}
.cnt{position:absolute;top:8px;right:24px;z-index:2;font:600 11px var(--body);color:#fff;background:rgba(0,0,0,.45);padding:3px 8px;border-radius:999px;pointer-events:none}
.tabbar{position:fixed;left:0;right:0;bottom:0;z-index:20;display:flex;justify-content:center;gap:2px;padding:6px 6px calc(env(safe-area-inset-bottom) + 6px);background:var(--card,#fff);border-top:1px solid var(--line);box-shadow:0 -4px 16px rgba(0,0,0,.05)}
.tb{flex:1;max-width:88px;border:0;background:none;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px;border-radius:12px;color:var(--muted);font:500 10.5px var(--body);cursor:pointer}
.tb .ti{font-size:20px;line-height:1;filter:grayscale(1);opacity:.6}
.tb.on{color:var(--ink);background:var(--since-bg)}.tb.on .ti{filter:none;opacity:1}
.tb.on .tl{font-weight:700}
.rxw{border-top:0;margin-top:0}.rx{justify-content:flex-start;padding:0 8px 6px}.rx .rxb:nth-child(2){order:3;margin-left:auto}
.rxb{font-size:16px;padding:6px 9px;min-width:36px}.rxb:not(.on){filter:grayscale(1);opacity:.55}
.why{display:none}.cap:not(.clamp)+.why{display:block}
.askf.hide{display:none}

/* --- Spa (Priya 12/17): calm and airy. Light serif, soft sage + stone, rounded cards, lots of air, no emoji. --- */
[data-look=spa]{--display:"Cormorant Garamond","Iowan Old Style",Georgia,serif;--body:"Avenir Next","Avenir",-apple-system,system-ui,sans-serif;--wd:300;--track:0;
 --radius:30px;--post-m:0 16px 18px}
[data-look=spa][data-mode]{--wd:300;--bg:#F3F0EA;--m1:#E4EADF;--m2:#F1E6DC;--card:rgba(255,255,255,.72);--ink:#3A3F38;--muted:#8B8F86;--faint:#B5B7AE;--line:rgba(58,63,56,.08);
 --accent:#7F947A;--accent-ink:#fff;--panel:#F1EEE7;--cell:#FAF8F4;--since-bg:#EEF1EA;--since-ink:#6E8369;
 --tab-bg:transparent;--tab-ink:#8B8F86;--tab-on:#EEF1EA;--tab-on-ink:#3A3F38;
 --s-me:#EEF1EA;--s-co:#EEF1EA;--s-vin:#F2EEEC;--s-pops:#F4EEE6;--pc-me:#7F947A;--pc-co:#9DB0A0;--pc-vin:#B39FB0;--pc-pops:#C9A58C;
 --ev-p:#A9B9A3;--ev-p-ink:#2F352E;--ev-w:#E6E1D8;--ev-w-ink:#5A5850;--day-line:#E2DED5;--open:#9DB0A0;--open-fill:rgba(157,176,160,.12);--open-ink:#5F7660;
 --alarm:#C08A6E;--good:#6E8369;--bad:#B07A5E;--chip-ok:#EEF1EA;--chip-no:#F5ECE6;--fq:#F4EFE7;--eve:#EEF1EA;
 --nw:#E9EEE6;--nw-ink:#3A3F38;--nw-cell:rgba(255,255,255,.6);--home:#F3EAD9;--home-ink:#5A4B33;--kids:#EBDCD2;--kids-ink:#5A4436;--party:#EAD9DE;--party-ink:#5C4048;--nw-alert:#C08A6E;
 --t0:#EEF1EA;--t1:#F4EFE7;--t2:#F2EEEC;--t3:#EAF0EE;--t4:#F5F1E8;--av-bg:#EEF1EA}
[data-look=spa] body{background:radial-gradient(800px 500px at 0% 0%,var(--m1),transparent 65%),radial-gradient(700px 600px at 100% 100%,var(--m2),transparent 65%),var(--bg);background-attachment:fixed;min-height:100vh}
[data-look=spa] .wrap{padding-bottom:90px}
[data-look=spa] .top{padding:18px 24px 4px}
[data-look=spa] .top b{font:300 13px var(--body);letter-spacing:.42em;text-transform:uppercase;color:var(--muted)}
[data-look=spa] .top #who,[data-look=spa] .top button{font:400 11px var(--body);letter-spacing:.14em;text-transform:uppercase}
[data-look=spa] .top .aa{font:300 18px var(--display);text-transform:none;letter-spacing:0;background:var(--card);box-shadow:inset 0 0 0 1px var(--line)}
[data-look=spa] .th{border-radius:999px;font:400 11.5px var(--body);letter-spacing:.1em;text-transform:uppercase;background:var(--card)}
[data-look=spa] .th.on{background:var(--accent);color:var(--accent-ink);box-shadow:none}
[data-look=spa] .mast{padding:18px 24px 28px;text-align:center;align-items:center}
[data-look=spa] .mast .d2{order:-1;font:400 10.5px var(--body);letter-spacing:.36em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
[data-look=spa] .mast .d1{font:300 50px/1 var(--display)}
[data-look=spa] .mast .d1 em{font-style:italic;color:var(--accent)}
[data-look=spa] .post,[data-look=spa] .fold{background:var(--card);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:0;border-radius:var(--radius);
 box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 18px 40px rgba(58,63,56,.06);overflow:hidden}
[data-look=spa] .fold{margin:0 16px 18px;padding:24px 24px 20px;text-align:center}
[data-look=spa] .fold .r1{justify-content:center;font:400 10.5px var(--body);letter-spacing:.3em;color:var(--muted)}
[data-look=spa] .fold .r1 .chev{position:absolute;right:22px}
[data-look=spa] .fold .line1{font-size:32px;line-height:1.12;margin-top:12px}
[data-look=spa] .line1 .r{font-style:italic;color:var(--alarm)}
[data-look=spa] .mini{height:4px;margin:20px 8px 14px}
[data-look=spa] .ppl{justify-content:center;font:400 12px var(--body)}
[data-look=spa] .ppl span{background:var(--panel);padding:5px 12px}
[data-look=spa] .sec{flex-direction:column;align-items:center;gap:4px;padding:26px 20px 18px;text-align:center}
[data-look=spa] .sec svg{width:18px;height:18px;color:var(--accent);stroke-width:1.3;order:-1;margin-bottom:6px}
[data-look=spa] .sec .no{display:none}
[data-look=spa] .sec .sl{font:300 28px/1.1 var(--display);color:var(--ink)}
[data-look=spa] .sec .st2{font:400 10px var(--body);letter-spacing:.26em;text-transform:uppercase;color:var(--muted)}
[data-look=spa] .chg,[data-look=spa] .drv,[data-look=spa] .nw,[data-look=spa] .fork,[data-look=spa] .since{margin-left:18px;margin-right:18px}
[data-look=spa] .cap{text-align:center;font:300 19px/1.35 var(--display);font-style:italic;padding:18px 26px 4px;color:var(--muted)}[data-look=spa] .cap b{display:none}
[data-look=spa] .why{text-align:center;padding:6px 26px 22px;letter-spacing:.02em}
[data-look=spa] .since{border-radius:20px;text-align:center;padding:14px 16px}
[data-look=spa] .since b{letter-spacing:.3em;font-weight:400}
[data-look=spa] .tabs{justify-content:center}
[data-look=spa] .tab{font:400 11px var(--body);letter-spacing:.16em;text-transform:uppercase;padding:8px 14px}
[data-look=spa] .slide{border-radius:24px}
[data-look=spa] .face{background:var(--pc);color:#fff;width:40px;height:40px}
[data-look=spa] .wn{font-size:30px}
[data-look=spa] .ev{border-radius:10px;font-weight:400}
[data-look=spa] .open{border-radius:14px;border-width:1px}
[data-look=spa] .sum div{border-radius:16px}
[data-look=spa] .line{border-top-color:var(--line)}[data-look=spa] .line .t{font:400 17px var(--display);font-style:italic}
[data-look=spa] .st,[data-look=spa] .cd{border-radius:24px;padding:18px 16px;text-align:center;align-items:center;box-shadow:none}
[data-look=spa] .st .d,[data-look=spa] .cd .u{letter-spacing:.26em;font-weight:400}
[data-look=spa] .st .t{font-size:22px;line-height:1.1;margin-top:12px}
[data-look=spa] .st.today{box-shadow:inset 0 0 0 1px var(--accent)}[data-look=spa] .st.today .t{font-style:italic}
[data-look=spa] .cd .n{font-size:64px;font-weight:300;color:var(--accent)}
[data-look=spa] .cd .t{font:400 18px/1.15 var(--display);margin-top:auto}
[data-look=spa] .chg{background:var(--panel);border-radius:24px}
[data-look=spa] .cr{padding:16px 18px}[data-look=spa] .cr .when{letter-spacing:.22em;font-weight:400}
[data-look=spa] .cr .nowv{font:400 22px/1.2 var(--display)}[data-look=spa] .cr .nowv::before{content:""}
[data-look=spa] .chip{border-radius:999px;font-weight:400}
[data-look=spa] .drv{border-radius:24px;background:var(--panel);padding:12px}
[data-look=spa] .drv td{border-radius:12px;font-weight:400}
[data-look=spa] .drv td.d{font:400 17px var(--display);font-style:italic}
[data-look=spa] .tally{justify-content:center}[data-look=spa] .tally span{font-weight:400;border-radius:999px}
[data-look=spa] .fq{border-radius:24px;text-align:center;padding:24px 20px}
[data-look=spa] .fq .q{font-size:30px;line-height:1.12}
[data-look=spa] .fq .ctx{font-size:14px}
[data-look=spa] .fq .acts{justify-content:center}
[data-look=spa] .opt{border:0;border-radius:999px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line);font:400 12px var(--body);letter-spacing:.14em;text-transform:uppercase;padding:12px 18px}
[data-look=spa] .opt.on{background:var(--accent);color:var(--accent-ink);box-shadow:none}
[data-look=spa] .nw{border-radius:24px;padding:22px 14px 16px;text-align:center}
[data-look=spa] .nw .big{font-size:32px}[data-look=spa] .nw .sub{opacity:1;color:var(--muted)}
[data-look=spa] .grid{text-align:left}[data-look=spa] .grid .c{border-radius:12px}
[data-look=spa] .bday{border-radius:12px;font:400 17px var(--display);font-style:italic}
[data-look=spa] .key{justify-content:center}
[data-look=spa] .signin h1{font:300 46px var(--display)}
[data-look=spa] .signin button{border-radius:999px;background:var(--accent);font:400 12px var(--body);letter-spacing:.2em;text-transform:uppercase;padding:16px}
[data-look=spa] .signin input{border-radius:999px;text-align:center}

/* --- Modern: an app on glass. Inter, bold numbers, icons, segmented tabs, soft colour behind frosted cards. --- */
[data-look=modern]{--display:"Inter Variable",-apple-system,system-ui,sans-serif;--body:"Inter Variable",-apple-system,system-ui,sans-serif;--wd:700;--track:-.035em;
 --radius:26px;--post-m:0 12px 12px}
[data-look=modern][data-mode=light]{--bg:#EDF0F5;--m1:#D9E4F7;--m2:#F3E4EC;--m3:#E2F1EA;--glass:rgba(255,255,255,.66);--glass-line:rgba(255,255,255,.95);--tile:rgba(244,246,250,.9);--seg:rgba(118,128,145,.12);
 --ink:#0F1419;--muted:#6B7480;--faint:#9AA2AE;--line:rgba(15,20,25,.07);--accent:#4F5BD5;--accent-ink:#fff;--panel:rgba(244,246,250,.85);--cell:#fff;
 --pc-me:#4F7CD9;--pc-co:#3FA37A;--pc-vin:#8A6BD6;--pc-pops:#D08A3E;--ev-p:#4F7CD9;--ev-w:#E1E5EC;--alarm:#E5484D;--good:#2F8A5B;--bad:#D93D42;
 --s-me:rgba(79,124,217,.08);--s-co:rgba(63,163,122,.08);--s-vin:rgba(138,107,214,.08);--s-pops:rgba(208,138,62,.09);--since-bg:rgba(79,91,213,.07);--since-ink:#4F5BD5;
 --fq:rgba(244,246,250,.9);--eve:rgba(244,246,250,.9);--nw:#141A2A;--nw-ink:#F2F4F8;--nw-cell:rgba(255,255,255,.07);
 --home:#F2D49B;--home-ink:#3A2A08;--kids:#F4C3A3;--kids-ink:#3D2010;--party:#EFC0D3;--party-ink:#46102B;--nw-alert:#FF8A8D}
[data-look=modern][data-mode=dark]{--wd:700;--display:"Inter Variable",-apple-system,system-ui,sans-serif;--bg:#0B0D12;--m1:#1B2440;--m2:#2A1B33;--m3:#122823;--glass:rgba(26,29,37,.7);--glass-line:rgba(255,255,255,.07);--tile:rgba(255,255,255,.045);--seg:rgba(255,255,255,.08);
 --ink:#F2F4F7;--muted:#8B93A1;--faint:#5F6672;--line:rgba(255,255,255,.07);--accent:#8C96FF;--accent-ink:#0B0D12;--panel:rgba(255,255,255,.04);--cell:rgba(255,255,255,.06);
 --pc-me:#6E95E6;--pc-co:#53B88D;--pc-vin:#A08AE6;--pc-pops:#E0A060;--ev-p:#4F6FB8;--ev-w:#2B303A;--ev-w-ink:#D6D9DF;--s-me:rgba(110,149,230,.08);--s-co:rgba(83,184,141,.08);--s-vin:rgba(160,138,230,.08);--s-pops:rgba(224,160,96,.08);
 --fq:rgba(255,255,255,.045);--eve:rgba(255,255,255,.045);--nw:rgba(255,255,255,.04)}
[data-look=modern] body{background:radial-gradient(700px 420px at -5% -5%,var(--m1),transparent 62%),radial-gradient(600px 420px at 110% 12%,var(--m2),transparent 60%),radial-gradient(600px 500px at 40% 110%,var(--m3),transparent 60%),var(--bg);background-attachment:fixed;min-height:100vh}
[data-look=modern] .top{padding:10px 18px 0}
[data-look=modern] .top b{font:600 13px var(--body);letter-spacing:0;color:var(--muted)}

[data-look=modern] .top .aa{background:var(--glass);box-shadow:inset 0 0 0 1px var(--glass-line);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px)}
[data-look=modern] .mast{padding:2px 18px 16px}
[data-look=modern] .mast .d2{order:-1;font:600 13px var(--body);color:var(--accent);margin-bottom:2px}
[data-look=modern] .mast .d1{font:700 36px/1.05 var(--display);letter-spacing:-.04em}
[data-look=modern] .post,[data-look=modern] .fold{background:var(--glass);backdrop-filter:blur(24px) saturate(1.5);-webkit-backdrop-filter:blur(24px) saturate(1.5);
 border:0;box-shadow:inset 0 0 0 1px var(--glass-line),0 12px 32px rgba(20,30,60,.07);border-radius:var(--radius)}
[data-look=modern] .fold{margin:0 12px 12px;padding:16px 18px}
[data-look=modern] .fold .line1{font-size:23px;letter-spacing:-.035em;line-height:1.15}
[data-look=modern] .fold .r1{letter-spacing:0;text-transform:none;font-size:13px}
[data-look=modern] .sec{align-items:center;gap:8px;padding:16px 18px 12px;font:600 13.5px var(--body);color:var(--ink);letter-spacing:-.01em}
[data-look=modern] .sec svg{color:var(--accent)}[data-look=modern] .sec .no{display:none}
[data-look=modern] .sec .st2{margin-left:auto;font-weight:500;font-size:12px;color:var(--muted)}
[data-look=modern] .tabs{margin:0 16px 14px;padding:3px;background:var(--seg);border-radius:12px;gap:2px}
[data-look=modern] .tab{flex:1;border-radius:9px;background:transparent;padding:7px 4px;font-weight:600;color:var(--muted)}
[data-look=modern] .tab.on{background:var(--card,#fff);color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.1)}
[data-look=modern][data-mode=dark] .tab.on{background:rgba(255,255,255,.12)}
[data-look=modern] .slide{border-radius:20px;box-shadow:inset 0 0 0 1px var(--line)}
[data-look=modern] .face{background:var(--pc);color:#fff;width:34px;height:34px}
[data-look=modern] .wn{font-size:22px}
[data-look=modern] .st,[data-look=modern] .cd{background:var(--tile);border-radius:20px;box-shadow:inset 0 0 0 1px var(--line)}
[data-look=modern] .st.today{box-shadow:inset 0 0 0 2px var(--accent)}
[data-look=modern] .st .t{font-weight:650;font-size:16px;letter-spacing:-.02em}
[data-look=modern] .cd .n{font-size:54px;font-weight:700;letter-spacing:-.06em}
[data-look=modern] .chg,[data-look=modern] .drv,[data-look=modern] .fq{background:var(--tile);box-shadow:inset 0 0 0 1px var(--line);border-radius:18px}
[data-look=modern] .cr .nowv{font-weight:650;letter-spacing:-.015em}
[data-look=modern] .fq .q{font-size:21px;letter-spacing:-.03em}
[data-look=modern] .opt{border:0;background:var(--seg);border-radius:12px;font-weight:600}
[data-look=modern] .opt.on{background:var(--accent);color:var(--accent-ink)}
[data-look=modern] .nw{border-radius:20px}
[data-look=modern] .nw .big{font-weight:700;letter-spacing:-.035em}
[data-look=modern] .drv td{font-weight:550}

/* sign in */
.signin{max-width:360px;margin:18vh auto 0;padding:0 24px;text-align:center}
.signin h1{font:var(--wd) 32px var(--display);margin:8px 0}.signin p{color:var(--muted)}
.signin input{width:100%;padding:13px;border-radius:12px;border:1px solid var(--line);font:16px var(--body);margin-top:12px;background:var(--card);color:var(--ink)}
.signin button{width:100%;padding:13px;border-radius:12px;border:0;background:var(--accent);color:var(--accent-ink);font:600 16px var(--body);margin-top:10px}
.empty{padding:40px 20px;text-align:center;color:var(--muted)}
/* ===== Instagram card (Priya 12/17: "the cards are too long, they can't be bigger than an Instagram card").
   Every post: header + one SQUARE frame + icons + caption. Content that doesn't fit moves to the next swipe. ===== */
.fold,.pinbar{display:none}
.post .media{position:relative;margin:0 0 2px}
.post .media .car{display:flex;gap:8px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;padding:0 12px;height:auto;align-items:stretch;margin:0}
.post .media .slide{flex:0 0 100%;box-sizing:border-box;aspect-ratio:1/1;height:auto;min-height:0;overflow:hidden;scroll-snap-align:center;scroll-snap-stop:always;border-radius:18px;padding:16px;margin:0;display:flex;flex-direction:column;gap:0}
.post .media .slide.plain{background:var(--panel)}
.post .media .slide>*{flex-shrink:0}
.post .media .cnt{top:auto;bottom:-3px;right:16px;background:none;color:var(--muted);font-weight:500;padding:0}
.post .media.one .cnt,.post .media.one .dots{display:none}
.post .media .dots{display:flex;padding:8px 0 0}
.post .media .slide.more>.who,.post .media .slide.more>.when,.post .media .slide.more>.slh{opacity:.7}
[data-look=studio] .post .media .car{padding:0;margin:0}
[data-look=studio] .post .media .slide{border-radius:4px}
/* today */
.ov .line1{font-family:var(--display);font-weight:var(--wd);letter-spacing:var(--track);font-size:23px;line-height:1.2}
.ov .mini{margin:16px 0 12px}
.ov .since{margin:12px 0 0}
.post .media .day{height:200px;margin:22px 0 4px 34px}
.post .media .hr{left:-36px;width:30px}
.post .media .line{padding:9px 0}
.post .media .sum{margin-top:10px}
/* tiles: week stickers and countdowns, 2 across, 4 to a square */
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px;overflow:visible;padding:0}
.tiles .st,.tiles .cd{min-height:0;height:139px;box-sizing:border-box;padding:12px;flex:none}
.tiles .st .e{margin:6px 0 4px;font-size:26px}.tiles .st .t{font-size:15px}
.tiles .cd .n{font-size:38px}
.post .media .slide.tw{padding:12px}
.post .media .diff{margin:0;padding:0;background:none;box-shadow:none;border-radius:0}
.post .media .slide.tw:has(.diff){background:var(--since-bg)}
/* changes, decision, evening, drives */
.post .media .slide.cr{border-top:0}
.post .media .slide.fq{background:var(--fq)}.post .media .slide.fq.eve{background:var(--eve)}
.post .media .drv{margin:0}
.post .media .drv table{border-spacing:3px}
/* next week */
.post .media .nwc{background:var(--nw);color:var(--nw-ink)}
.nwc .slh{font-family:var(--display);font-weight:var(--wd);font-size:20px;margin-bottom:8px}
.nwc.cover .big{font-family:var(--display);font-weight:var(--wd);letter-spacing:var(--track);font-size:26px;line-height:1.12}
.nwc.cover .sub{opacity:.8;font-size:14px;margin-top:8px}
.nwc.cover .dsum{padding:12px 0 0;color:inherit;opacity:.9}
.nwc .note{margin-top:12px;font-size:13px;background:var(--nw-cell);border-radius:12px;padding:10px 12px}
.nwc .nr .c:not(.home):not(.kids):not(.party){background:var(--nw-cell);color:inherit}
/* the day at a glance */
.ov .snh{display:flex;align-items:baseline;gap:8px;margin-bottom:8px}.ov .snh b{font-family:var(--display);font-weight:var(--wd);letter-spacing:var(--track);font-size:21px}.ov .snh span{font-size:12.5px;color:var(--muted)}
.snl{display:flex;flex-direction:column}
.snr{display:grid;grid-template-columns:42px auto 1fr;gap:8px;align-items:center;padding:6px 0;border-top:1px solid var(--line);font-size:14px;line-height:1.25}
.snl>.snr:first-child{border-top:0}
.snt{font:600 13px var(--body);color:var(--muted);font-variant-numeric:tabular-nums}
.snf{display:flex}.snf span{width:22px;height:22px;border-radius:50%;background:var(--card);display:grid;place-items:center;font-size:13px;margin-left:-5px;box-shadow:0 0 0 1.5px var(--panel)}.snf span:first-child{margin-left:0}
.snr.done{opacity:.45}.snr.done .snx::after{content:" ✓"}
.snr.alert .snx{color:var(--alarm);font-weight:600}
.snnow{display:flex;align-items:center;gap:6px;margin:2px 0;font:600 10.5px var(--body);letter-spacing:.06em;text-transform:uppercase;color:var(--alarm)}.snnow::after{content:"";flex:1;height:1.5px;background:var(--alarm)}
`;

// Client code. Plain strings and + joins only (no template literals), so it can sit inside this file safely.
const CLIENT = String.raw`
var LOOKS = [["playful", "Playful", "SF Pro Rounded"], ["studio", "Studio", "Iowan Old Style"], ["spa", "Spa", "Cormorant Garamond"], ["modern", "Modern", "Inter Variable"]];
var MODE = "light";
function applyLook(){ var r = document.documentElement; r.dataset.look = LOOK; r.dataset.mode = MODE;
  try { localStorage.setItem("dory-look", LOOK); localStorage.setItem("dory-mode", MODE); } catch (e) {}
  var m = document.querySelector("meta[name=theme-color]"); var bg = getComputedStyle(r).getPropertyValue("--bg").trim(); if (m && bg) m.content = bg;
  Array.prototype.forEach.call(document.querySelectorAll(".th"), function(b){ b.classList.toggle("on", b.dataset.t === LOOK || b.dataset.m === MODE); if (b.dataset.m) b.style.display = (LOOK === "spa" || LOOK === "playful") ? "none" : ""; });
  if (typeof me !== "undefined" && me) load(); }
(function(){ var bar = document.getElementById("themes");
  try { var q = new URLSearchParams(location.search); LOOK = q.get("look") || localStorage.getItem("dory-look") || "playful"; MODE = q.get("mode") || localStorage.getItem("dory-mode") || "light"; if (LOOK === "editorial") LOOK = "studio"; } catch (e) {}
  LOOKS.forEach(function(t){ var b = document.createElement("button"); b.className = "th"; b.dataset.t = t[0];
    var i = document.createElement("span"); i.className = "aa-s"; i.textContent = "Aa"; i.style.fontFamily = "'" + t[2] + "', system-ui"; b.append(i, t[1]);
    b.onclick = function(){ LOOK = t[0]; applyLook(); }; bar.append(b); });
  [["light", "Light"], ["dark", "Dark"]].forEach(function(t){ var b = document.createElement("button"); b.className = "th"; b.dataset.m = t[0]; b.textContent = t[1];
    b.onclick = function(){ MODE = t[0]; applyLook(); }; bar.append(b); });
  applyLook();
  document.getElementById("aa").onclick = function(){ bar.classList.toggle("hide"); };
})();
var db = window.supabase.createClient(CFG.url, CFG.key);
var me = null, role = null;
function $(s){ return document.querySelector(s); }
var LOOK = "playful";
function clean(t){ if (LOOK === "playful" || typeof t !== "string") return t;
  return t.replace(/[\p{Extended_Pictographic}\u{1F3FB}-\u{1F3FF}\uFE0F\u200D\u20E3]/gu, "").replace(/\s{2,}/g, " ").replace(/^[\s·]+|[\s·]+$/g, "").replace(/·\s*·/g, "·"); }
function h(tag, cls, text){ var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = clean(String(text)); return e; }
function add(p){ for (var i = 1; i < arguments.length; i++){ var c = arguments[i]; if (c == null || c === false) continue; if (Array.isArray(c)) c.forEach(function(x){ if (x) p.append(typeof x === "string" ? clean(x) : x); }); else p.append(typeof c === "string" ? clean(c) : c); } return p; }
function mins(t){ var a = String(t).split(":"); return (+a[0]) * 60 + (+(a[1] || 0)); }
var D0 = 7 * 60, D1 = 19 * 60;                       // the day runs 7am to 7pm on every timeline
function pct(t){ return Math.max(0, Math.min(100, (mins(t) - D0) / (D1 - D0) * 100)); }
var DH = 200;                                          // the day timeline fits inside the square
function px(t){ return (mins(t) - D0) * DH / (D1 - D0); }
function nowHM(){ var d = new Date(); return d.getHours() + ":" + ("0" + d.getMinutes()).slice(-2); }
function clock(t){ var m = mins(t), hh = Math.floor(m / 60), mm = m % 60; return ((hh + 11) % 12 + 1) + (mm ? ":" + ("0" + mm).slice(-2) : "") + (hh < 12 ? "am" : "pm"); }
function toned(parts){ var s = h("span"); (parts || []).forEach(function(p, i){ if (i) s.append(" · "); s.append(h("span", p.tone || "", p.text)); }); return s; }
function head(tm, lab){ var a = h("article", "post"); if (lab) a.append(h("div", "lab", lab));
  a.append(add(h("div", "hd"), h("div", "av", "🐠"), add(h("div"), h("div", "nm", "Dory"), h("div", "tm", tm || "")))); return a; }
function foot(a, d){ if (d.caption){ var c = h("div", "cap clamp"); c.append(h("b", null, "Dory "), clean(d.caption)); c.onclick = function(){ c.classList.toggle("clamp"); }; a.append(c); } if (d.why) a.append(h("div", "why", "Dory · " + d.why)); return a; }
function smsHref(o){ return "sms:" + (o.to || "") + "&body=" + encodeURIComponent(o.body || ""); }

function wire(tabs, car, start){
  var W = function(){ return car.children[0] ? car.children[0].offsetWidth + 10 : 300; };
  Array.prototype.forEach.call(tabs.children, function(t, i){ t.onclick = function(){ car.scrollTo({left: i * W(), behavior: "smooth"}); }; });
  var fit = function(i){ var sl = car.children[i]; if (sl && car.classList.contains("fitted")) car.style.height = sl.offsetHeight + "px"; };
  car.addEventListener("scroll", function(){ var i = Math.round(car.scrollLeft / W()); Array.prototype.forEach.call(tabs.children, function(t, j){ t.classList.toggle("on", i === j); }); fit(i); });
  setTimeout(function(){ if (start) car.scrollLeft = start * W(); fit(start || 0); }, 60); }
// Summary up front, then one slide per item; tabs double as the index. flag[i] marks a slide that needs her.
function deck(summary, labels, slides, flag, start){
  var w = h("div", "deck"), tabs = h("div", "tabs dots"), car = h("div", "car fitted"), n = slides.length;
  if (summary) w.append(summary);
  labels.forEach(function(l, i){ var t = h("button", "tab" + (i === (start || 0) ? " on" : "") + (flag && flag[i] ? " flag" : "")); t.title = l; t.setAttribute("aria-label", l); tabs.append(t); });
  slides.forEach(function(x){ x.classList.add("slide", "dsl"); car.append(x); });
  var cw = add(h("div", "carw"), car), cnt = h("div", "cnt", ((start || 0) + 1) + "/" + n);
  if (n > 1){ cw.append(cnt); car.addEventListener("scroll", function(){ var W = car.children[0] ? car.children[0].offsetWidth + 10 : 300; cnt.textContent = (Math.round(car.scrollLeft / W) + 1) + "/" + n; }); }
  w.append(cw); if (n > 1) w.append(tabs); wire(tabs, car, start); return w; }
function dsum(parts){ var e = h("div", "dsum"); parts.forEach(function(p, i){ if (!p) return; if (e.childNodes.length) e.append(" · "); e.append(p.bad ? h("b", null, p.text) : clean(p.text || p)); }); return e; }

// ---- Instagram card (Priya 12/17: "the cards are too long, they can't be bigger than an Instagram card").
// Every post = Dory's header + ONE square frame + the icons + a caption line. Whatever doesn't fit in the square
// moves to the next swipe (paginate), so no post ever grows taller than an Instagram post.
var STYLED = /\b(me|arya|raya|cour|vin|pops|pri|fq|nwc)\b/;
function media(slides, flags){
  var m = h("div", "media"), car = h("div", "car pg"), cnt = h("div", "cnt"), dots = h("div", "tabs dots");
  slides.forEach(function(x, i){ if (!x) return; x.classList.add("slide"); if (flags && flags[i]) x.dataset.flag = "1"; if (!STYLED.test(x.className)) x.classList.add("plain"); car.append(x); });
  car.addEventListener("scroll", function(){ mark(m); });
  return add(m, car, cnt, dots); }
function slideW(car){ var c = car.children[0]; return c ? c.offsetWidth + 8 : 300; }
function mark(m){ var car = m.querySelector(".car"), n = car.children.length, i = Math.round(car.scrollLeft / slideW(car));
  m.querySelector(".cnt").textContent = (i + 1) + "/" + n;
  Array.prototype.forEach.call(m.querySelector(".dots").children, function(t, j){ t.classList.toggle("on", i === j); }); }
function syncDots(m){ var car = m.querySelector(".car"), n = car.children.length, dots = m.querySelector(".dots"); dots.replaceChildren(); m.classList.toggle("one", n < 2);
  Array.prototype.forEach.call(car.children, function(sl, i){ var t = h("button", "tab" + (sl.dataset.flag ? " flag" : "")); t.setAttribute("aria-label", "Slide " + (i + 1));
    t.onclick = function(){ car.scrollTo({left: i * slideW(car), behavior: "smooth"}); }; dots.append(t); });
  mark(m); }
function fits(s){ return s.scrollHeight <= s.clientHeight + 1; }
// a .split container gives up its rows one at a time (a table keeps its header row on every slide)
function rowsOf(el){ return Array.prototype.filter.call(el.tagName === "TABLE" ? el.querySelectorAll("tr") : el.children, function(r){ return !r.querySelector("th") && !r.classList.contains("keep"); }); }
function twinOf(el){ var t = el.cloneNode(false); Array.prototype.forEach.call(el.tagName === "TABLE" ? el.querySelectorAll("tr") : el.children, function(r){ if (r.querySelector("th") || r.classList.contains("keep")) t.append(r.cloneNode(true)); }); return t; }
function splitSlide(s){
  if (fits(s)) return null;
  var hasHd = s.firstElementChild && s.firstElementChild.matches(".who,.when,.slh"), keep = hasHd ? 1 : 0;
  var nx = s.cloneNode(false), hd = hasHd ? s.firstElementChild.cloneNode(true) : null; if (hd) nx.append(hd);
  var front = function(el){ nx.insertBefore(el, hd ? hd.nextSibling : nx.firstChild); }, moved = 0, guard = 0;
  while (!fits(s) && guard++ < 200){
    var last = s.lastElementChild; if (!last) break;
    var rows = last.classList.contains("split") ? rowsOf(last) : null;
    if (rows && rows.length && (rows.length > 1 || s.children.length > keep + 1)){
      var tw = nx.children[keep]; if (!tw || tw.dataset.twin !== "1"){ tw = twinOf(last); tw.dataset.twin = "1"; front(tw); }
      var r = rows[rows.length - 1], firstRow = rowsOf(tw)[0];
      if (firstRow) firstRow.parentNode.insertBefore(r, firstRow); else tw.append(r);
      if (rows.length === 1){ last.remove(); } moved++; continue; }
    if (s.children.length <= keep + 1) break;        // one thing too big on its own: it stays (clipped), never loops
    front(last); moved++; }
  Array.prototype.forEach.call(nx.querySelectorAll("[data-twin]"), function(t){ delete t.dataset.twin; });
  return moved ? nx : null; }
// like Instagram: the heart/comment row sits right under the picture, the caption below it
function iconsUnder(post, rx){ var m = post.querySelector(":scope > .media"); if (m) m.after(rx); else post.append(rx); }
function paginate(){ Array.prototype.forEach.call(document.querySelectorAll("#feed .media"), function(m){ var car = m.querySelector(".car");
  for (var i = 0; i < car.children.length && i < 40; i++){ var nx = splitSlide(car.children[i]); if (nx) car.insertBefore(nx, car.children[i].nextSibling); }
  syncDots(m);
  // a week-type post opens on the square that has today in it, not on the days already gone
  if (!m.dataset.went){ m.dataset.went = "1"; var ti = Array.prototype.findIndex.call(car.children, function(sl){ return sl.querySelector(".st.today"); });
    if (ti > 0){ car.scrollLeft = ti * slideW(car); mark(m); } } }); }

function to24(t){ var a = String(t).split(":"), hh = +a[0]; if (hh < 7) hh += 12; return hh + ":" + (a[1] || "00"); }
var COMMON = {you: 1, her: 1, him: 1, his: 1, the: 1, to: 1, at: 1, up: 1, took: 1, take: 1, takes: 1, picks: 1, with: 1, and: 1, for: 1, starts: 1, then: 1, after: 1, gives: 1, so: 1, he: 1, she: 1, do: 1};
function sigw(t){ return String(clean(t) || "").toLowerCase().replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(function(w){ return w.length >= 2 && !COMMON[w]; }); }
// No snapshot from the writer yet: build one from the people slides, merging the same moment across people.
function autoSnap(d){ var rows = [];
  (d.people || []).forEach(function(p){ var who = p.style || "me";
    (p.calendar || []).forEach(function(e){ if (e.col === "p") rows.push({m: mins(e.from), t: clock(e.from).replace(/(am|pm)$/, ""), who: [who], text: e.label, done: e.done}); });
    (p.lines || []).forEach(function(l){ if (/^\d{1,2}:\d{2}$/.test(l.t || "")) rows.push({m: mins(to24(l.t)), t: l.t, who: [who], text: l.text}); }); });
  rows.sort(function(a, b){ return a.m - b.m; }); var out = [];
  rows.forEach(function(r){ var k = sigw(r.text), hit = out.filter(function(o){ return Math.abs(o.m - r.m) <= 30 && o.k.some(function(w){ return k.indexOf(w) >= 0; }); })[0];
    if (hit) r.who.forEach(function(w){ if (hit.who.indexOf(w) < 0) hit.who.push(w); }); else { r.k = k; out.push(r); } });
  return out; }
var V = {};
V.today = function(d){
  var a = head((d.day_long || d.day || "") + " · updated " + (d.updated || ""), "Today");
  // The day at a glance (Priya 12/17: "the day's snapshot view needs to be a real snapshot"): every moment of the
  // family's day in time order, the faces of who's in it, and a Now line. From the 8pm update it shows tomorrow.
  var FACE = {}; (d.people || []).forEach(function(p){ FACE[p.style || "me"] = p.face || "🙂"; });
  var tmr = !!d.tomorrow, nowM = mins(nowHM()), list = h("div", "snl split"), putNow = tmr;
  (d.snapshot || autoSnap(d)).forEach(function(x){
    var m = /^\d{1,2}:\d{2}$/.test(x.t || "") ? mins(to24(x.t)) : -1;
    if (!putNow && m > nowM){ list.append(add(h("div", "snnow"), h("span", null, "Now " + clock(nowHM())))); putNow = true; }
    var faces = h("span", "snf"); (x.who || []).forEach(function(w){ faces.append(h("span", null, FACE[w] || w)); });
    list.append(add(h("div", "snr" + (!tmr && (x.done || (m >= 0 && m + 60 < nowM)) ? " done" : "") + (x.alert ? " alert" : "")),
      h("span", "snt", x.t || ""), faces, h("span", "snx", String(x.text || "").replace(/\s*✓\s*$/, "")))); });
  if (!putNow) list.append(add(h("div", "snnow"), h("span", null, "Now " + clock(nowHM()) + " · day's done")));
  var ov = add(h("div", "ov"), add(h("div", "snh"), h("b", null, d.snap_title || (tmr ? "Tomorrow · " : "") + (d.day_long || d.day || "Today")), h("span", null, "at a glance")),
    list, d.since ? add(h("div", "since"), h("b", null, "Since " + d.since.at), d.since.text) : null);
  var slides = [ov];
  (d.people || []).forEach(function(p){
    var s = h("div", p.style || "me");
    var face = h("div", "face"); face.append(h("span", "fe", p.face || "🙂"), h("span", "fi", (p.name || "?").charAt(0)));
    s.append(add(h("div", "who"), face, add(h("div"), h("div", "wn", p.name), h("div", "ws", p.sub || ""))));
    if (p.calendar){
      var day = h("div", "day");
      day.append(h("div", "colh", "Personal")); var wc = h("div", "colh", "Work"); wc.style.left = "calc(50% + 2px)"; day.append(wc);
      day.firstChild.style.left = "6px";
      for (var hr = 7; hr <= 19; hr += 3){ var l = h("div", "hr", clock(hr + ":00").replace(":00", "")); l.style.top = px(hr + ":00") + "px"; day.append(l); }
      p.calendar.forEach(function(e){
        var el = e.col === "open" ? h("div", "open", e.label) : h("div", "ev " + e.col + (e.done ? " done" : "") + (e.clash ? " clash" : ""), e.label);
        el.style.top = px(e.from) + "px"; el.style.height = Math.max(16, px(e.to) - px(e.from) - 2) + "px"; day.append(el); });
      var nl = h("div", "nowl"); nl.append(h("span", null, clock(nowHM()))); var nt = px(nowHM()); if (nt >= 0 && nt <= DH){ nl.style.top = nt + "px"; day.append(nl); }
      s.append(day);
    } else if (p.windows){
      var st = h("div", "strip");
      p.windows.forEach(function(w){ var o = h("div", "on"); o.style.left = pct(w.from) + "%"; o.style.width = (pct(w.to) - pct(w.from)) + "%"; st.append(o); });
      var pin = h("div", "pin"); pin.style.left = pct(nowHM()) + "%"; st.append(pin);
      s.append(st, add(h("div", "ticks"), ["7am", "10", "1pm", "4", "7pm"].map(function(x){ return h("span", null, x); })));
    }
    (p.lines || []).forEach(function(l){ s.append(add(h("div", "line"), h("div", "t", l.t), h("div", null, l.text))); });
    if (p.summary) s.append(add(h("div", "sum split"), p.summary.map(function(x){ return h("div", x.tone || "", x.text); })));
    if (p.quiet) s.append(h("div", "quiet", p.quiet));
    slides.push(s);
  });
  a.append(media(slides)); return foot(a, d);
};
V.decision = function(d){
  var a = head(d.tm, d.label || "Tomorrow"), slides = [];
  (d.questions || [d]).forEach(function(q){
    var box = add(h("div", "fq"), h("div", "k", q.emoji || "❓"), h("div", "q", q.question), q.context ? h("div", "ctx", q.context) : null);
    var acts = h("div", "acts");
    (q.options || []).forEach(function(o){
      var b = o.sms ? h("a", "opt", o.label + " 💬") : h("button", "opt", o.label);
      if (o.sms){ b.href = smsHref(o.sms); }
      b.addEventListener("click", function(){ Array.prototype.forEach.call(acts.children, function(x){ x.classList.toggle("on", x === b); }); record("dory-decision", q.question + " → " + o.label); });
      acts.append(b);
    });
    var was = DECS[q.question], st = h("div", "decst" + (was ? "" : " hide"));
    var paintSt = function(w){ st.classList.remove("hide"); st.replaceChildren(h("b", null, (w.answer ? "✓ " : "") + "You picked " + w.pick + " · " + new Date(w.at).toLocaleTimeString("en-US", {hour: "numeric", minute: "2-digit"})),
      h("div", null, w.answer || "Dory checks for a reply and updates this card.")); };
    if (was){ paintSt(was); Array.prototype.forEach.call(acts.children, function(x){ x.classList.toggle("on", x.textContent.indexOf(was.pick) === 0); }); }
    acts.addEventListener("click", function(ev){ var b = ev.target.closest(".opt"); if (!b) return; var pick = b.textContent.replace(/\s*💬\s*$/, ""); var w = {pick: pick, at: new Date().toISOString()}; DECS[q.question] = w; paintSt(w); });
    box.append(acts, st); slides.push(box);
  });
  a.append(media(slides)); return foot(a, d);
};
V.changes = function(d){
  var a = head(d.tm, "What changed"), rows = d.rows || [];
  if (!rows.length){ a.append(media([h("div", "nowv", "Nothing has changed from the plan.")])); return foot(a, d); }
  var open = rows.filter(function(r){ return (r.chips || []).some(function(c){ return c.ok === false; }); }).length;
  var slides = rows.map(function(r){ return add(h("div", "cr"), h("div", "when", r.when), r.was ? h("div", "was", r.was) : null, h("div", "nowv", r.now),
      r.src ? h("div", "src", r.src) : null,
      (r.chips || []).length ? add(h("div", "chips"), r.chips.map(function(c){ return h("span", "chip" + (c.ok === false ? " no" : ""), (c.ok === false ? "? " : "✓ ") + c.text); })) : null); });
  var flags = rows.map(function(r){ return (r.chips || []).some(function(c){ return c.ok === false; }); });
  a.append(media(slides, flags));
  return foot(a, Object.assign({}, d, {caption: rows.length + (rows.length === 1 ? " change" : " changes") + " · " + (open ? open + " not done yet" : "all handled")}));
};
V.drives = function(d){
  var a = head(d.tm, "Who drives"), t = h("table", "split"), tr = h("tr");
  tr.append(h("th")); (d.cols || []).forEach(function(c){ tr.append(h("th", null, c)); }); t.append(tr);
  (d.rows || []).filter(function(r){ return !r.past; }).forEach(function(r){
    var row = h("tr"); row.append(h("td", "d", r.day));
    (r.cells || []).forEach(function(c){ row.append(h("td", (c.who ? "w-" + c.who : "") + (c.changed ? " chgd" : ""), c.text + (c.changed ? " 🔄" : ""))); });
    t.append(row);
  });
  a.append(media([add(h("div", "drv"), add(h("div", "tally"), (d.tally || []).map(function(x){ return h("span", null, x); })), t)]));
  return foot(a, d);
};
V.week = function(d){
  var a = head(d.tm, "This week"), s = h("div", "tiles split");
  (d.stickers || []).forEach(function(x, i){
    var st = h("div", "st " + (x.state || "")); st.style.setProperty("--b", x.bg || "#EEF1F6"); st.style.setProperty("--tint", "var(--t" + (i % 5) + ")");
    add(st, h("div", "d", x.state === "today" ? "Today" : x.day), h("div", "e", x.emoji || "📅"), h("div", "t", x.title), x.sub ? h("div", "s", x.sub) : null);
    s.append(st);
  });
  a.append(media([add(h("div", "tw"), s)])); foot(a, d);
  if (!(d.different || []).length) return a;
  var df = h("div", "diff split");
  d.different.forEach(function(x){ df.append(add(h("div", "dfr"), h("span", "dfd", x.day || ""), h("span", null, x.text || x))); });
  var b = head(d.tm, "Not the usual"); b.append(media([add(h("div", "tw"), df)])); return [a, b];
};
V.nextweek = function(d){
  var a = head(d.tm, "Next week"), cols = d.cols || [], rows = d.rows || [], opens = [], guesses = 0;
  var days = rows.map(function(r){
    var sl = add(h("div", "nwd nwc " + (d.theme || "norm")), h("div", "slh", clean(r.day)), r.banner ? h("div", "bday", r.banner) : null);
    (r.cells || []).forEach(function(c, i){
      if (c.cls === "alert") opens.push(clean(cols[i] + " " + r.day + ": " + c.text)); else if ((c.mark || "?") === "?") guesses++;
      sl.append(add(h("div", "nr"), h("div", "nn", cols[i] || ""), add(h("div", "c " + (c.cls || "")), clean(c.text) + " ", h("span", "qm", c.mark || "?")))); });
    return sl; });
  var cover = add(h("div", "nwc cover " + (d.theme || "norm")), h("div", "big", d.title), d.sub ? h("div", "sub", d.sub) : null,
    dsum([opens.length ? {bad: 1, text: opens.length === 1 ? "Open: " + opens[0] : opens.length + " open questions"} : "Nothing open", guesses ? guesses + " assumed (?)" : ""]),
    d.note ? h("div", "note", d.note) : null);
  var flags = [opens.length > 0].concat(rows.map(function(r){ return (r.cells || []).some(function(c){ return c.cls === "alert"; }); }));
  a.append(media([cover].concat(days), flags)); return foot(a, d);
};
V.countdowns = function(d){
  var a = head(d.tm, "Coming up"), s = h("div", "tiles split"), today = new Date(); today.setHours(0, 0, 0, 0);
  var ci = 0;
  (d.items || []).forEach(function(x){
    var days = Math.round((new Date(x.date + "T00:00") - today) / 86400000); if (days < 0) return;
    s.append(add(h("div", "cd"), h("div", "n", days === 0 ? "🎉" : String(days)), h("div", "u", days === 0 ? "today" : days === 1 ? "day" : "days"),
      h("div", "e", x.emoji || "📅"), h("div", "t", x.label), x.sub ? h("div", "s", x.sub) : null));
    s.lastChild.style.setProperty("--b", x.bg || "#EEF1F6"); s.lastChild.style.setProperty("--tint", "var(--t" + (ci++ % 5) + ")");
  });
  a.append(media([add(h("div", "tw"), s)])); return foot(a, d);
};
V.evening = function(d){
  var a = head(d.tm || "8:00pm", "Tonight"), box = h("div", "fq eve");
  add(box, h("div", "k", "🌙"), h("div", "q", d.question || "Did any plans change today?"), h("div", "ctx", d.context || "Anything decided in person that I wouldn't have seen."));
  var acts = h("div", "acts"), no = h("button", "opt", "No, all as planned"), yes = h("button", "opt", "Yes…");
  var ta = h("textarea", "hide"); ta.rows = 2; ta.placeholder = d.placeholder || "e.g. Pops took both girls this morning";
  var send = h("button", "opt hide", "Send to Dory"), done = h("div", "sent hide");
  no.onclick = async function(){ if (await record("dory-evening", "No changes today")){ done.textContent = "Thanks, noted: all as planned."; done.classList.remove("hide"); acts.classList.add("hide"); } };
  yes.onclick = function(){ ta.classList.remove("hide"); send.classList.remove("hide"); ta.focus(); };
  send.onclick = async function(){ var v = ta.value.trim(); if (!v) return; if (await record("dory-evening", v)){ done.textContent = "Got it. Dory sorts it into the plan and the drives log."; done.classList.remove("hide"); acts.classList.add("hide"); ta.classList.add("hide"); send.classList.add("hide"); } };
  add(acts, no, yes); add(box, acts, ta, send, done); a.append(media([box]));
  return foot(a, d);
};

// Likes and comments (Priya 12/17: "you don't have like, not like or comments"). One row per tap in feed_responses;
// the latest like/dislike/clear wins. A comment is a note to Dory, who reworks the card at its next update (no threads).
var DECS = {};   // question -> your latest pick {value, at, answer}
async function myReactions(){
  var dr = await db.from("feed_responses").select("value,created_at,answer,answered_at").eq("action", "dory-decision").order("created_at", {ascending: true});
  DECS = {}; (dr.data || []).forEach(function(x){ var i = String(x.value || "").lastIndexOf(" → "); if (i < 0) return;
    DECS[x.value.slice(0, i)] = {pick: x.value.slice(i + 3), at: x.created_at, answer: x.answer}; });
  var out = {}, r = await db.from("feed_responses").select("post_id,action,value,created_at").like("post_id", "cards:%").order("created_at", {ascending: true});
  (r.data || []).forEach(function(x){ var o = out[x.post_id] = out[x.post_id] || {};
    if (x.action === "like" || x.action === "dislike" || x.action === "clear") o.react = x.action; else if (x.action === "comment") o.note = x.value; });
  return out; }
function reacts(pid, st){
  var bar = h("div", "rx"), like = h("button", "rxb"), dis = h("button", "rxb"), com = h("button", "rxb");
  var box = h("div", "rxc hide"), ta = h("textarea"), send = h("button", "opt", "Send to Dory"), note = h("div", "rxn" + (st.note ? "" : " hide"));
  ta.rows = 2; ta.placeholder = "What should change on this card?";
  var paint = function(){ like.textContent = st.react === "like" ? "♥" : "♡"; dis.textContent = "👎";
    like.title = "Like"; dis.title = "Not for me"; com.title = "Comment";
    like.classList.toggle("on", st.react === "like"); dis.classList.toggle("on", st.react === "dislike"); com.textContent = st.note ? "💬 1" : "💬";
    if (st.note) note.textContent = "Your note: " + st.note + " · Dory reworks this card at its next update."; };
  var tap = async function(kind){ var next = st.react === kind ? "clear" : kind;
    var r = await db.from("feed_responses").insert({post_id: pid, agent: "dory", page: "galaxy", action: next, value: null, asked_by: me.email.toLowerCase()});
    if (r.error){ alert("That didn't save: " + r.error.message); return; } st.react = next; paint(); };
  like.onclick = function(){ tap("like"); }; dis.onclick = function(){ tap("dislike"); };
  com.onclick = function(){ box.classList.toggle("hide"); if (!box.classList.contains("hide")) ta.focus(); };
  send.onclick = async function(){ var v = ta.value.trim(); if (!v) return;
    var r = await db.from("feed_responses").insert({post_id: pid, agent: "dory", page: "galaxy", action: "comment", value: v, asked_by: me.email.toLowerCase()});
    if (r.error){ alert("That didn't save: " + r.error.message); return; } st.note = v; ta.value = ""; box.classList.add("hide"); note.classList.remove("hide"); paint(); };
  paint(); add(box, ta, send); return add(h("div", "rxw"), add(bar, like, dis, com), box, note); }


// ---- Ask (Priya 12/17): answer at once from the cards this person can already see; otherwise Dory answers at its next update.
var CARDS = [];
var DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
var SYN = {pickup: "pick", pickups: "pick", picks: "pick", picking: "pick", picked: "pick", dropoff: "drop", drops: "drop", dropping: "drop", dropped: "drop",
  sunday: "sun", monday: "mon", tuesday: "tue", wednesday: "wed", thursday: "thu", friday: "fri", saturday: "sat", taking: "take", takes: "take", took: "take", driving: "drive", drives: "drive", drove: "drive"};
var STOP = " a an the is are was were be do does did who what when where which how at on in to of for and or with i me my we our us you your it its this that there up off get gets got going go will would should can could has have had any from by about "; 
function words(t){ var d = new Date(), out = [];
  String(t || "").toLowerCase().replace(/drop-off/g, "drop").replace(/pick-up|pick up/g, "pick").split(/[^a-z0-9:]+/).forEach(function(w){
    w = w.replace(/^:+|:+$/g, ""); if (!w || STOP.indexOf(" " + w + " ") >= 0) return;
    if (w === "today") w = DAYS[d.getDay()]; else if (w === "tomorrow") w = DAYS[(d.getDay() + 1) % 7];
    w = SYN[w] || w; if (w.length > 3 && w.slice(-1) === "s" && !SYN[w]) w = w.slice(0, -1); out.push(w); });
  return out; }
function facts(){ var out = [];
  CARDS.forEach(function(c){ var d = c.data || {}, kind = String(c.view || "").split("·")[0];
    if (kind === "drives") (d.rows || []).forEach(function(r){ out.push(r.day + " · " + (r.cells || []).map(function(x, i){ var col = (d.cols || [])[i] || ""; return (/pickup/i.test(col) ? "Pickups" : col + " drop-off") + ": " + x.text; }).join(" · ")); });
    if (kind === "nextweek") (d.rows || []).forEach(function(r){ (r.cells || []).forEach(function(x, i){ out.push(r.day + " (next week) · " + ((d.cols || [])[i] || "") + ": " + x.text + (x.mark === "?" ? " (not settled)" : "")); }); if (r.banner) out.push(r.day + " (next week) · " + r.banner); });
    if (kind === "changes") (d.rows || []).forEach(function(r){ out.push(r.when + ": " + (r.was ? "was " + r.was + ", now " : "") + r.now + (r.src ? " (" + r.src + ")" : "")); });
    if (kind === "week") (d.different || []).forEach(function(x){ out.push((x.day || "") + " · not the usual: " + (x.text || x)); });
    if (kind === "week") (d.stickers || []).forEach(function(x){ out.push(x.day + ": " + x.title + (x.sub ? " · " + x.sub : "")); });
    if (kind === "countdowns") (d.items || []).forEach(function(x){ out.push(x.label + " · " + x.date + (x.sub ? " · " + x.sub : "")); });
    if (kind === "decision") (d.questions || [d]).forEach(function(q){ out.push("Open question: " + q.question + (q.context ? " " + q.context : "")); });
    if (kind === "today") (d.people || []).forEach(function(p){ (p.lines || []).forEach(function(l){ out.push("Today · " + p.name + " · " + l.t + " " + l.text); }); (p.summary || []).forEach(function(x){ out.push("Today · " + p.name + " · " + x.text); }); });
  });
  return out.map(clean); }
function lookup(q){ var qw = words(q); if (!qw.length) return [];
  var need = Math.max(1, Math.ceil(qw.length * 0.6));
  return facts().map(function(f){ var fw = words(f), n = 0; qw.forEach(function(w){ if (fw.indexOf(w) >= 0) n++; }); return {f: f, n: n}; })
    .filter(function(x){ return x.n >= need; }).sort(function(a, b){ return b.n - a.n; }).slice(0, 3).map(function(x){ return x.f; }); }
async function saveQ(q, action, answer){ var row = {agent: "dory", page: "galaxy", action: action, value: q, asked_by: me.email.toLowerCase()};
  if (answer){ row.answer = answer; row.answered_at = new Date().toISOString(); row.answered_by = "instant"; }
  var r = await db.from("feed_responses").insert(row); if (r.error){ alert("That didn't send: " + r.error.message); return false; } return true; }
var WAIT = "Dory answers here at its next update (6am, noon, 4pm or 8pm).";
$("#askf").addEventListener("submit", async function(e){ e.preventDefault();
  var q = $("#askq").value.trim(), box = $("#found"); if (!q || !me) return;
  var hits = lookup(q), card = add(h("article", "post ask"), h("div", "askq", q));
  if (hits.length){
    card.append(h("div", "askh", "Found in the plan"));
    hits.forEach(function(x){ card.append(h("div", "aska", x)); });
    var ok = h("button", "opt", "That answers it"), no = h("button", "opt", "Not it, ask Dory");
    ok.onclick = function(){ box.replaceChildren(); };
    no.onclick = async function(){ if (await saveQ(q, "question")){ card.replaceChildren(h("div", "askq", q), h("div", "askw", "Asked. " + WAIT)); loadAnswers(); } };
    card.append(add(h("div", "acts"), ok, no)); saveQ(q, "question-found", hits.join(" — "));
  } else if (await saveQ(q, "question")){ card.append(h("div", "askw", "Nothing on your cards answers that yet. " + WAIT)); loadAnswers(); }
  box.replaceChildren(card); $("#askq").value = ""; });
async function loadAnswers(){ if (!me) return;
  var r = await db.from("feed_responses").select("id,value,answer,answered_at,answered_by,created_at").eq("agent", "dory").eq("action", "question").order("created_at", {ascending: false}).limit(10);
  var seen = {}; try { seen = JSON.parse(localStorage.getItem("galaxy-seen-answers") || "{}"); } catch (e) {}
  var list = (r.data || []).filter(function(x){ return !seen[x.id] && (!x.answered_at || Date.now() - new Date(x.answered_at) < 3 * 864e5); });
  $("#answers").replaceChildren.apply($("#answers"), list.map(function(x){
    var c = add(h("article", "post ask"), h("div", "askq", "You asked: " + x.value));
    if (x.answer){ c.append(h("div", "aska", "Dory: " + x.answer)); var got = h("button", "opt", "Got it");
      got.onclick = function(){ seen[x.id] = 1; localStorage.setItem("galaxy-seen-answers", JSON.stringify(seen)); c.remove(); }; c.append(add(h("div", "acts"), got)); }
    else c.append(h("div", "askw", WAIT));
    return c; })); }

async function record(action, value){
  var r = await db.from("feed_responses").insert({action: action, value: value, asked_by: me.email.toLowerCase()});
  if (r.error){ alert("That didn't save: " + r.error.message); return false; } return true;
}

var NAMES = {today: "Today", decision: "Decide", changes: "What changed", drives: "Who drives", week: "This week", countdowns: "Coming up", nextweek: "Next week", evening: "Tonight", different: "Not the usual"};
var ICON = {decision: "M6 3v6a6 6 0 0 0 6 6h6M15 12l3 3-3 3M6 21v-6", changes: "M4 8h14l-3-3M20 16H6l3 3", drives: "M5 16h14M6 16v2.5M18 16v2.5M4.5 12l1.8-5h11.4l1.8 5v4h-15z",
  week: "M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z", countdowns: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18", nextweek: "M4 5h16v15H4zM4 10h16M9 3v4M15 3v4",
  different: "M12 4v11M12 19v1", evening: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5", today: "M12 4v2M12 18v2M4 12h2M18 12h2M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8"};
function sec(kind, tm, n){ var e = h("div", "sec"); var ns = "http://www.w3.org/2000/svg"; var sv = document.createElementNS(ns, "svg"); sv.setAttribute("viewBox", "0 0 24 24");
  var pa = document.createElementNS(ns, "path"); pa.setAttribute("d", ICON[kind] || ICON.today); sv.append(pa);
  e.append(h("span", "no", ("0" + n).slice(-2)), sv, h("span", "sl", NAMES[kind] || kind), h("span", "st2", tm || "")); return e; }
function mast(){ var d = new Date(), m = $("#mast"); if (!m) return;
  var wd = d.toLocaleDateString("en-US", {weekday: "long"}), md = d.toLocaleDateString("en-US", {month: "long", day: "numeric"});
  var n = d.getDate(), o = (n % 10 === 1 && n !== 11) ? "st" : (n % 10 === 2 && n !== 12) ? "nd" : (n % 10 === 3 && n !== 13) ? "rd" : "th";
  var a = h("div", "d1"); a.append(wd + ", "); var em = document.createElement("em"); em.textContent = "the " + n + o; a.append(em);
  var b = h("div", "d2", d.toLocaleDateString("en-US", {month: "long", year: "numeric"})); m.replaceChildren(a, b); }

async function load(){
  var mine = await myReactions();
  var r = await db.from("cards").select("id,viewer,view,pinned,data,changed_at").eq("agent", "dory").order("pinned", {ascending: false}).order("changed_at", {ascending: false});
  var feed = $("#feed");
  if (r.error){ feed.replaceChildren(h("div", "empty", "Couldn't load: " + r.error.message)); return; }
  var rows = r.data || [], out = []; CARDS = rows; loadAnswers();
  if (!rows.length){ feed.replaceChildren(h("div", "empty", "Nothing from Dory yet.")); return; }
  var headDone = true, num = 0; mast();
  rows.forEach(function(c){
    var kind = String(c.view || "").split("·")[0];
    var fn = V[kind]; if (!fn) return;              // a view the page doesn't know is never drawn
    if (!c.pinned && !headDone){ out.push(h("div", "feedhd", "Dory's posts · newest change first")); headDone = true; }
    try { var got = fn(c.data || {}), pid = "cards:dory/" + c.viewer + "/" + c.id;
      if (Array.isArray(got)){ got.forEach(function(x, i){ var p2 = pid + (i ? "/" + i : ""); x.dataset.view = kind; x.prepend(sec(i ? "different" : kind, (c.data || {}).tm, ++num)); iconsUnder(x, reacts(p2, mine[p2] || {})); out.push(x); }); return; }
      var el = got;
      if (el.classList.contains("post")){ el.dataset.view = kind; el.prepend(sec(kind, (c.data || {}).tm, ++num)); iconsUnder(el, reacts(pid, mine[pid] || {})); }
      else { var pst = el.querySelector(".post"); if (pst){ pst.prepend(sec(kind, "Updated " + ((c.data || {}).updated || ""), 0)); pst.append(reacts(pid, mine[pid] || {})); } }
      el.dataset.tab = TABOF[kind] || "today"; out.push(el); } catch (e) { out.push(h("div", "empty", "A card couldn't be drawn.")); }
  });
  feed.replaceChildren.apply(feed, out);
  requestAnimationFrame(paginate); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ requestAnimationFrame(paginate); });
}
// Galaxy tabs (Priya 12/17: "I need more individual tabs, it's too much info in one tile"): one screen per tab.
var TABOF = {today: "today", decision: "today", evening: "today", changes: "changes", week: "week", countdowns: "next", drives: "drives", nextweek: "next"};
var TABS = [["today", "☀️", "Today"], ["changes", "🔄", "Changed"], ["week", "🗓️", "This week"], ["drives", "🚗", "Drives"], ["next", "🔭", "Ahead"]];
var CURTAB = localStorage.getItem("galaxy-tab") || "today";
function nav(){
  var bar = $("#tabbar"), have = {};
  Array.prototype.forEach.call($("#feed").children, function(x){ have[x.dataset.tab || "today"] = true; });
  if (!have[CURTAB]) CURTAB = "today";
  bar.replaceChildren.apply(bar, TABS.filter(function(t){ return have[t[0]]; }).map(function(t){
    var b = add(h("button", "tb" + (t[0] === CURTAB ? " on" : "")), h("span", "ti", t[1]), h("span", "tl", t[2]));
    b.onclick = function(){ CURTAB = t[0]; localStorage.setItem("galaxy-tab", CURTAB); nav(); scrollTo(0, 0); }; return b; }));
  Array.prototype.forEach.call($("#feed").children, function(x){ x.classList.toggle("hide", (x.dataset.tab || "today") !== CURTAB); });
  $("#mast").classList.toggle("hide", CURTAB !== "today");
  // Today has the whole screen now, so the people slides start open (one tap still folds them)
  if (CURTAB === "today"){ var f = document.querySelector("#feed > :not(.hide) .fold"); if (f && !f.dataset.auto && f.querySelector(".chev").textContent === "⌄"){ f.dataset.auto = "1"; f.click(); } }
  setTimeout(function(){ Array.prototype.forEach.call(document.querySelectorAll("#feed > :not(.hide) .stick"), function(st){ var t = st.querySelector(".today"); if (t) st.scrollLeft = t.offsetLeft - st.offsetLeft - 20; }); }, 120);
  // a deck inside a tab that was hidden measured 0 wide; re-fit its slides now it's on screen
  Array.prototype.forEach.call(document.querySelectorAll("#feed > :not(.hide) .car.fitted"), function(c){ var sl = c.children[Math.round(c.scrollLeft / ((c.children[0] || {}).offsetWidth + 10 || 1))] || c.children[0]; if (sl) c.style.height = sl.offsetHeight + "px"; });
}

async function show(session){
  me = session && session.user;
  $("#signin").classList.toggle("hide", !!me); $("#app").classList.toggle("hide", !me);
  if (me){ $("#who").textContent = me.email.split("@")[0]; await load();
    db.channel("dory").on("postgres_changes", {event: "*", schema: "public", table: "cards", filter: "agent=eq.dory"}, function(){ load(); })
      .on("postgres_changes", {event: "*", schema: "public", table: "feed_responses"}, function(){ loadAnswers(); }).subscribe(); }
}
$("#f").addEventListener("submit", async function(e){
  e.preventDefault(); $("#msg").textContent = "Sending…";
  var r = await db.auth.signInWithOtp({email: $("#email").value.trim(), options: {shouldCreateUser: false, emailRedirectTo: location.origin + "/dory"}});
  if (r.error){
    var busy = r.error.status === 429 || /rate limit/i.test(r.error.message || "");
    $("#msg").textContent = busy ? "Galaxy has sent too many sign-in emails this hour. Try again in about an hour."
      : /not found|signups not allowed|not allowed/i.test(r.error.message || "") ? "That email isn't set up for Galaxy."
      : "Couldn't send the email (" + (r.error.message || "error") + "). Try again in a minute.";
    return; }
  // iPhone home-screen apps don't share Safari's sign-in, so the email's code is typed here (the link still works in Safari).
  $("#msg").textContent = "Check your email and type the code here."; $("#cf").classList.remove("hide"); $("#code").focus();
});
$("#cf").addEventListener("submit", async function(e){
  e.preventDefault(); $("#msg").textContent = "Signing in…";
  var r = await db.auth.verifyOtp({email: $("#email").value.trim(), token: $("#code").value.replace(/\s/g, ""), type: "email"});
  $("#msg").textContent = r.error ? "That code didn't work. Check it, or ask for a new one." : "";
});
$("#askbtn").addEventListener("click", function(){ var f = $("#askf"); f.classList.toggle("hide"); if (!f.classList.contains("hide")) $("#askq").focus(); });
$("#out").addEventListener("click", async function(){ await db.auth.signOut(); show(null); });
var lastCheck = 0;
async function checkVersion(){
  if (!CFG.v || Date.now() - lastCheck < 20000) return; lastCheck = Date.now();
  try {
    var r = await fetch("/galaxy/version", {cache: "no-store"}); if (!r.ok) return;
    var v = (await r.text()).trim(); if (!v || v === CFG.v) return;
    if (sessionStorage.getItem("galaxy-reloaded-for") === v) return;   // never loop on the same version
    sessionStorage.setItem("galaxy-reloaded-for", v); location.reload();
  } catch (e) {}
}
document.addEventListener("visibilitychange", function(){ if (document.hidden) return; checkVersion(); if (me) load(); });
window.addEventListener("pageshow", function(){ checkVersion(); });
setInterval(function(){ if (!document.hidden) checkVersion(); }, 15 * 60 * 1000);
db.auth.onAuthStateChange(function(_e, s){ show(s); });
`;

// Self-refresh (Priya 12/17): an iPhone home-screen app keeps the old page in memory, so the page asks
// /galaxy/version when it comes back to the screen and reloads itself when the version changed.
function build(url, key, v) {
  const cfg = JSON.stringify({ url, key, v }).replace(/</g, '\\u003c');
  return '<!doctype html><html lang="en"><head><meta charset="utf-8">'
    + '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
    + '<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">'
    + '<meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="apple-mobile-web-app-title" content="Galaxy">'
    + '<meta name="theme-color" content="#FAF8F5"><link rel="manifest" href="/galaxy.webmanifest">'
    + '<title>Galaxy</title><script>try{var R=document.documentElement;R.dataset.look=(localStorage.getItem("dory-look")||"playful").replace("editorial","studio");R.dataset.mode=localStorage.getItem("dory-mode")||"light"}catch(e){}</script><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource-variable/inter@5/index.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/cormorant-garamond@5/300.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/cormorant-garamond@5/300-italic.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/cormorant-garamond@5/400.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/cormorant-garamond@5/400-italic.css"><style>' + CSS + '</style></head><body>'
    + '<div id="signin" class="signin hide"><div style="font-size:54px">🌌</div><h1>Galaxy</h1><p>The family, the day and the week.</p>'
    + '<form id="f"><input id="email" type="email" autocomplete="email" placeholder="Your email" required><button>Email me a sign-in code</button></form><p id="msg"></p><form id="cf" class="hide"><input id="code" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="Code from the email"><button>Sign in</button></form></div>'
    + '<div id="app" class="wrap hide"><div class="top"><b>galaxy</b><span class="sp"></span><span id="who"></span><button id="out">Sign out</button><button id="askbtn" class="aa" title="Ask Galaxy">🔍</button><button id="aa" class="aa" title="Look">Aa</button></div><div id="themes" class="themes hide"></div><div id="mast" class="mast"></div><form id="askf" class="askf hide"><input id="askq" autocomplete="off" placeholder="Ask Galaxy, e.g. who picks up Arya Friday?"><button>Ask</button></form><div id="found"></div><div id="answers"></div><div id="feed"></div></div>'
    + '<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"></script>'
    + '<script>var CFG = ' + cfg + ';\n' + CLIENT + '</script></body></html>';
}

export const GALAXY_VERSION = createHash('sha1').update(build('', '', '')).digest('hex').slice(0, 12);
export function doryPage(url, key) { return build(url, key, GALAXY_VERSION); }

export const doryManifest = JSON.stringify({
  name: 'Galaxy', short_name: 'Galaxy', start_url: '/galaxy', scope: '/', display: 'standalone',
  background_color: '#FAF8F5', theme_color: '#FAF8F5',
});
