// Expansion scan — fetch official fee/help pages for NEW data sources:
//   B1: eBay Store subscriptions, FB Marketplace fees, Poshmark Promoted Closet
//   B : UK/AU/CA regional seller-fee pages (existence probe + content capture)
// Round-1 tool: no field extraction, no config comparison. It captures raw
// text for human verification; config updates stay manual ([核] rule).
// Runs on GitHub-hosted US runners only (CHARTER §3.2). Self-contained.
import { mkdirSync, writeFileSync } from 'node:fs';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36';
const TARGETS = [
  // ---- B1: US-market gaps in config ----
  {
    id: 'ebay-store-subscriptions',
    label: 'B1 eBay Store subscription fees',
    urls: [
      'https://www.ebay.com/help/selling/fees-credits-implications/store-subscriptions?id=4823',
      'https://www.ebay.co.uk/help/selling/fees-credits-implications/store-subscriptions?id=4823',
      'https://www.ebay.com/help/selling/fees-credits-implications/store-subscription-fees?id=4837',
      'https://www.ebay.com/help/selling/fees-credits-implications/ebay-stores?id=4630',
    ],
  },
  {
    id: 'poshmark-promoted-closet',
    label: 'B1 Poshmark Promoted Closet (Zendesk search)',
    urls: [
      'https://help.poshmark.com/api/v2/help_center/en-us/articles/search.json?query=promoted%20closet',
      'https://help.poshmark.com/api/v2/help_center/en-us/articles/search.json?query=boost',
    ],
  },
  {
    id: 'fb-marketplace-fees',
    label: 'B1 Facebook Marketplace fees',
    urls: [
      'https://www.facebook.com/help/1964710165022925',
      'https://www.facebook.com/business/help/2256254449888494',
    ],
  },
  // ---- B: regional existence probe ----
  {
    id: 'ebay-uk-fees',
    label: 'B eBay UK selling fees',
    urls: ['https://www.ebay.co.uk/help/selling/fees-credits-implications/selling-fees?id=4822'],
  },
  {
    id: 'ebay-au-fees',
    label: 'B eBay AU selling fees',
    urls: ['https://www.ebay.com.au/help/selling/fees-credits-implications/selling-fees?id=4822'],
  },
  {
    id: 'ebay-ca-fees',
    label: 'B eBay CA selling fees',
    urls: ['https://www.ebay.ca/help/selling/fees-credits-implications/selling-fees?id=4822'],
  },
  {
    id: 'poshmark-ca',
    label: 'B Poshmark Canada',
    urls: ['https://poshmark.ca/faq', 'https://poshmark.ca/sell'],
  },
  {
    id: 'vinted-uk',
    label: 'B Vinted UK help/fees',
    urls: [
      'https://www.vinted.co.uk/help',
      'https://www.vinted.co.uk/help/sitemap',
      'https://www.vinted.co.uk/help/buyer-fees',
    ],
  },
  {
    id: 'vinted-us',
    label: 'B Vinted US help/fees',
    urls: [
      'https://www.vinted.com/help',
      'https://www.vinted.com/help/sitemap',
      'https://www.vinted.com/help/seller-fees',
    ],
  },
  {
    id: 'vinted-uk-sitemap-xml',
    label: 'B Vinted UK sitemap.xml (link discovery)',
    urls: ['https://www.vinted.co.uk/sitemap.xml'],
  },
  {
    id: 'mercari-uk',
    label: 'B Mercari UK (existence check)',
    urls: ['https://www.mercari.com/uk/', 'https://www.mercari.com/'],
  },
  {
    id: 'mercari-au',
    label: 'B Mercari AU (existence check)',
    urls: ['https://www.mercari.com/au/'],
  },
  {
    id: 'depop-uk',
    label: 'B Depop UK (existence check)',
    urls: ['https://www.depop.com/united-kingdom/', 'https://www.depop.com/uk/'],
  },
];

const htmlToText = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();

const fetchOne = async (url) => {
  const out = { url, finalUrl: url, status: 0, ok: false, title: '', error: '' };
  try {
    const r = await fetch(url, {
      headers: { 'user-agent': UA, accept: 'text/html,application/json,*/*' },
      redirect: 'follow',
      signal: AbortSignal.timeout(25000),
    });
    out.status = r.status;
    out.finalUrl = r.url || url;
    out.ok = r.ok;
    const ct = r.headers.get('content-type') || '';
    let html = null;
    if (/text\/html/.test(ct)) {
      html = await r.text();
      out.title = (/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] || '').trim().slice(0, 160);
      out.text = htmlToText(html).slice(0, 120000);
    } else if (/json/.test(ct)) {
      out.jsonText = (await r.text()).slice(0, 200000);
    } else {
      out.contentType = ct;
    }
    if (html) {
      out.links = [...html.matchAll(/href="([^"]+)"/g)]
        .map((m) => m[1])
        .filter((h) => /fee|boost|promot|sell|subscri/i.test(h))
        .filter((h, i, a) => a.indexOf(h) === i)
        .slice(0, 40);
    }
  } catch (e) {
    out.error = String(e && (e.cause?.code || e.message || e)).slice(0, 200);
  }
  return out;
};

const date = new Date().toISOString().slice(0, 10);
const dir = `.data/freshness/expansion/${date}/debug`;
mkdirSync(dir, { recursive: true });

const index = [];
for (const t of TARGETS) {
  const attempts = [];
  for (const u of t.urls) attempts.push(await fetchOne(u));
  const best = attempts.find((a) => a.ok && a.text && a.text.length > 800) || attempts[0];
  const entry = {
    id: t.id,
    label: t.label,
    picked: best.url,
    status: best.status,
    ok: best.ok,
    finalUrl: best.finalUrl,
    title: best.title || '',
    textLength: best.text ? best.text.length : 0,
    error: best.error || '',
    candidates: attempts.map((a) => ({ url: a.url, status: a.status, ok: a.ok, textLength: a.text?.length || 0, error: a.error || '' })),
  };
  index.push(entry);
  // full text lives artifact-only (debug/), keeping repo pushes lean
  writeFileSync(`${dir}/${t.id}.json`, JSON.stringify({ ...entry, text: best.text || '' }, null, 1));
  console.log(`${best.ok ? 'OK ' : 'ERR'} ${t.id} status=${best.status} text=${entry.textLength} ${best.title.slice(0, 60)}`);
}
mkdirSync(`.data/freshness/expansion/${date}`, { recursive: true });
writeFileSync(`.data/freshness/expansion/${date}/index.json`, JSON.stringify({ generated_at: new Date().toISOString(), targets: index }, null, 1));
console.log('DONE', index.filter((x) => x.ok).length + '/' + index.length, 'targets reachable');
