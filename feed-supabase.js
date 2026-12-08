// Galaxy Feed on Supabase, test (Priya said yes 12/4): the feed page keeps calling read_file on feed.json,
// and this connector answers it with Supabase's picks laid over the vault copy. Brief (in the vault):
// running/handoffs/sebastian-feed-supabase-2026-12-04.md
//
// - What shows (the edition) and each public post's content come from Supabase (status = 'show').
// - Private posts (money, career, health, approvals) never leave the vault: Supabase only has a placeholder,
//   so their detail is always taken from the vault copy.
// - Anything goes wrong or Supabase takes longer than 2.5s: the vault copy is returned untouched, as before.
// - Her taps and comments are also written to Supabase the moment she makes them (feed_responses).
// SUPABASE_KEY is the SECRET key (server side only). Off switch: remove it in Vercel (or set FEED_SOURCE=vault) and redeploy.
// Keys come from Vercel environment variables only. This repo is public: never put a key in the code.

const SB_URL = (process.env.SUPABASE_URL || '').replace(/\/$/, '');
const SB_KEY = process.env.SUPABASE_KEY || '';
export const FEED_PATH = 'outputs/feed/feed.json';
// 12/8 (Priya: "run two versions at the same time"): her page has a switch. feed.json = today's way (the vault, untouched);
// feed.supabase.json = the Supabase version (no such file: this connector builds it from feed.json + Supabase's picks).
export const SUPABASE_FEED_PATH = 'outputs/feed/feed.supabase.json';
export const supabaseOn = () => Boolean(SB_URL && SB_KEY);
// feed.json itself is laid over only if FEED_SOURCE=supabase is set in Vercel (off by default since 12/8).
export const feedFromSupabase = (path) => supabaseOn() && (path === SUPABASE_FEED_PATH || (path === FEED_PATH && process.env.FEED_SOURCE === 'supabase'));

async function sb(path, { method = 'GET', body, prefer, timeout = 2500 } = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeout);
  try {
    const headers = { apikey: SB_KEY, 'Content-Type': 'application/json' };
    if (!SB_KEY.startsWith('sb_')) headers.Authorization = `Bearer ${SB_KEY}`;   // legacy JWT keys
    if (prefer) headers.Prefer = prefer;
    const r = await fetch(`${SB_URL}/rest/v1/${path}`, {
      method, headers, body: body === undefined ? undefined : JSON.stringify(body), signal: ctrl.signal,
    });
    if (!r.ok) throw new Error(`supabase ${r.status} ${(await r.text()).slice(0, 120)}`);
    const txt = await r.text();
    return txt ? JSON.parse(txt) : null;
  } finally {
    clearTimeout(t);
  }
}

const logRead = (row) => sb('feed_reads', { method: 'POST', body: row, prefer: 'return=minimal', timeout: 1500 }).catch(() => {});

// vaultText: feed.json as the vault has it. Returns the text the page gets.
export async function feedText(vaultText, rowsPromise) {
  const t0 = Date.now();
  try {
    const rows = await rowsPromise;
    const ms = Date.now() - t0;
    if (!Array.isArray(rows) || !rows.length) throw new Error('no shown rows');
    const f = JSON.parse(vaultText);
    const byId = new Map((f.posts || []).map((p, i) => [p.id, i]));
    for (const r of rows) {
      if (r.private) continue;                                   // detail stays in the vault
      const post = { ...(r.body || {}), id: r.id, agent: r.agent, kind: r.kind, topic: r.topic, at: r.posted_at, tile: r.tile };
      for (const k of Object.keys(post)) if (post[k] === null || post[k] === undefined) delete post[k];
      const old = byId.has(r.id) ? f.posts[byId.get(r.id)] : null;
      if (old && Date.parse(old.at) === Date.parse(post.at)) post.at = old.at;   // same moment: keep her local-time text
      if (old) f.posts[byId.get(r.id)] = { ...old, ...post };
      else { f.posts.unshift(post); byId.set(r.id, -1); }
    }
    const vaultOrder = new Map(((f.edition || {}).ids || []).map((id, i) => [id, i]));
    const shown = rows.filter(r => byId.has(r.id))
      .sort((a, b) => (vaultOrder.get(a.id) ?? 1e9) - (vaultOrder.get(b.id) ?? 1e9) || (b.posted_at > a.posted_at ? 1 : -1));
    f.edition = { ...(f.edition || {}), ids: shown.map(r => r.id), why: Object.fromEntries(shown.map(r => [r.id, r.status_reason || 'picked'])) };
    f.source = { from: 'supabase', shown: shown.length, ms, at: new Date().toISOString() };
    await logRead({ source: 'supabase', ms, shown: shown.length });
    return JSON.stringify(f);
  } catch (e) {
    await logRead({ source: 'vault-fallback', ms: Date.now() - t0, err: String(e.message || e).slice(0, 200) });
    return vaultText;
  }
}

export function shownRows() {
  return sb('feed_posts?select=id,agent,kind,topic,posted_at,status_reason,private,tile,body&status=eq.show&order=posted_at.desc&limit=60');
}

// Her taps reach the vault inbox exactly as before; this copies them into feed_responses too. Never throws.
export async function teeInbox(filename, content) {
  if (!supabaseOn() || !filename) return;
  try {
    let rows = [];
    if (filename.startsWith('feedsig-')) {                       // batched views / zooms / "less like this"
      const m = content.match(/```json\n([\s\S]*?)\n```/);
      const ev = m ? JSON.parse(m[1]).events || [] : [];
      const src = m ? JSON.parse(m[1]).src || 'vault' : 'vault';
      rows = ev.filter(e => e && e.id).map(e => ({ post_id: e.id, action: e.t, created_at: e.at, page: src }));
    } else if (filename.startsWith('feed-')) {                    // a reply, a pick, a done, or her own post
      const aid = content.match(/\*\*Action id:\*\* `([^`]+)`/)?.[1];
      if (!aid) return;
      const isPost = /^# 📱 Feed post/m.test(content);
      const did = content.match(/\*\*What she did:\*\* (.*)$/m)?.[1] || '';
      const said = isPost ? content.split('## What she wrote')[1]?.split('\n').filter(l => l.startsWith('> ')).map(l => l.slice(2)).join('\n') : null;
      rows = [{
        action_id: aid,
        post_id: content.match(/\*\*Post:\*\*.*\(`([^`]+)`\)\s*$/m)?.[1] || null,
        agent: (content.match(/^# 📱 Feed reply — (.+)$/m)?.[1] || '').trim().toLowerCase() || null,
        action: isPost ? 'post' : did.startsWith('🗳️') ? 'pick' : (did.split(':')[0].replace(/[^\p{L} ]/gu, '').trim().toLowerCase() || 'reply'),
        value: (said || did).slice(0, 4000),
        page: content.match(/\*\*Feed version:\*\* (\w+)/)?.[1] || 'vault',
      }];
    }
    if (!rows.length) return;
    try {
      await sb('feed_responses', { method: 'POST', body: rows, prefer: 'return=minimal', timeout: 2000 });
    } catch {   // the page column may not exist yet (system/supabase/05-feed-version.sql): save the tap without it
      await sb('feed_responses', { method: 'POST', body: rows.map(({ page, ...r }) => r), prefer: 'return=minimal', timeout: 2000 });
    }
  } catch {
    // the vault inbox already has it; Supabase is the extra copy
  }
}
