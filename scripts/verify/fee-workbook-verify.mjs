// Verify the profit workbook against lib/fees.js with Excel itself as the
// calculator. Order of use:
//   node scripts/verify/fee-workbook-verify.mjs dense <dir>
//   powershell -File scripts/verify/excel-eval.ps1 -Xlsx <dir>/dense.xlsx -OutTsv <dir>/dense.tsv -Range Q2:Z<last>
//   node scripts/verify/fee-workbook-verify.mjs check dense <dir>
//   node scripts/verify/fee-workbook-verify.mjs wiring <dir>
//   powershell -File scripts/verify/excel-eval.ps1 -Xlsx <shipped.xlsx> -InputsCsv <dir>/wiring-cases.csv -InputCells B4,B5,B6,B7,B8 -OutTsv <dir>/wiring.tsv -OutRange B11:K16
//   node scripts/verify/fee-workbook-verify.mjs check wiring <dir>
// "dense" re-uses the shipped formula text on one row per case; "wiring"
// drives the real shipped file through its own input cells.
import fs from 'node:fs';
import path from 'node:path';
import { loadRates, PLATFORM_LABELS } from '../../lib/rates.js';
import { rowFormulas, outputsOf, rateValue, RATE_COLS, IN_ROW, FIRST_ROW, OUT_COLS, sheetXml, packageWorkbook, col } from '../build/fee-workbook.mjs';

const [, , modeArg, argA, argB] = process.argv;
// "dense <dir>" / "wiring <dir>" build inputs; "check <dense|wiring> <dir>" compares.
const which = modeArg === 'check' ? argA : modeArg;
const dir = modeArg === 'check' ? argB : argA;
const mode = which;
if (!mode || !dir) {
  console.log('usage: fee-workbook-verify.mjs <dense|wiring> <dir>  |  fee-workbook-verify.mjs check <dense|wiring> <dir>');
  process.exit(2);
}
fs.mkdirSync(dir, { recursive: true });
const rates = loadRates().platforms || {};
const platforms = PLATFORM_LABELS.map(({ key, label }) => ({ key, label, r: rates[key] })).filter((p) => p.r && p.r.verified && p.r.final_value_percent != null);
const FIELDS = OUT_COLS.map((o) => o[0]);
const cents = (x) => Math.round(x * 100);
let checked = 0;
const fails = [];
function compare(tag, got, want) {
  for (const f of FIELDS) {
    checked++;
    const g = got[f];
    if (typeof want[f] === 'string') {
      if (g !== '' && !(Number.isNaN(Number(g)) && g === '')) { if (String(g).trim() !== '') fails.push(`${tag} ${f}: excel "${g}" vs want "${want[f]}"`); }
      continue;
    }
    if (typeof g !== 'number' || !Number.isFinite(g)) { fails.push(`${tag} ${f}: excel returned "${g}"`); continue; }
    if (f === 'pct') { if (Math.abs(g - want[f]) > 1e-9) fails.push(`${tag} ${f}: excel ${g} vs site ${want[f]}`); continue; }
    if (cents(g) !== cents(want[f])) fails.push(`${tag} ${f}: excel ${g} vs site ${want[f]}`);
  }
}

if (modeArg === 'dense') {
  const items = [];
  for (let c = 1; c <= 1200; c++) items.push(Math.round(c) / 100);
  for (let x = 1201; x <= 3000; x += 3) items.push(x / 100);
  for (let x = 3025; x <= 7500; x += 25) items.push(x / 100);
  for (let x = 76; x <= 150; x++) items.push(x);
  [4.95, 4.99, 5, 5.05, 9.99, 10, 10.01, 14.99, 15, 15.01, 44.95, 45, 74.99, 75, 99.95, 99.99, 199.99, 250, 499.99, 749.99, 750, 1000, 2500, 7499.99, 7500, 8000, 10000, 20000].forEach((x) => items.push(x));
  const ships = [0, 3.99, 12.49];
  const cells = new Map();
  let row = 1;
  const cases = [];
  const RCOL = 'FGHIJKLMNOP';
  for (let pi = 0; pi < platforms.length; pi++) {
    const p = platforms[pi];
    for (const item of items) {
      for (const ship of ships) {
        for (const paid of [false, true]) {
          row++;
          const cost = Math.round(item * 0.4 * 100) / 100 || 10;
          const label = row % 2 ? 5.59 : 0;
          cases.push({ key: p.key, item, ship, cost, label, paid });
          const list = [
            [1, item], [2, ship], [3, cost], [4, label], [5, paid ? 'Yes' : 'No'],
          ];
          RATE_COLS.forEach(([column], k) => {
            const v = rateValue(p.r, column);
            list.push([6 + k, v == null ? null : v]);
          });
          const f = rowFormulas({
            ref: (c) => `${RCOL[RATE_COLS.findIndex((x) => x[0] === c)]}${row}`,
            inp: (name) => `$${'ABCDE'[['item', 'ship', 'cost', 'label', 'paid'].indexOf(name)]}${row}`,
            // Results sit in Q..Z (columns 17..26), one per field.
            out: (name) => `${col(17 + FIELDS.indexOf(name))}${row}`,
          });
          for (const [i, name] of FIELDS.entries()) list.push([17 + i, { f: f[name], v: '' }]);
          cells.set(row, list.map(([c, v]) => [c, v, 0]));
        }
      }
    }
  }
  const xml = sheetXml({ cells });
  const buf = packageWorkbook([{ name: 'dense', xml }]);
  fs.writeFileSync(path.join(dir, 'dense.xlsx'), buf);
  fs.writeFileSync(path.join(dir, 'dense-cases.json'), JSON.stringify(cases));
  console.log(`dense: ${cases.length} rows, ${(buf.length / 1048576).toFixed(1)} MB, items ${items.length}, range Q2:Z${row}`);
} else if (modeArg === 'wiring') {
  const cases = [];
  for (const item of [1, 0.5, 3, 5, 8, 9.99, 10, 10.01, 12, 14.99, 15, 15.01, 20, 25, 33.33, 40, 50, 75, 100, 150]) {
    for (const ship of [0, 3.99, 12.49]) {
      for (const paid of [false, true]) {
        cases.push({ item, ship, cost: Math.round(item * 0.37 * 100) / 100 || 10, label: cases.length % 3 ? 4.99 : 0, paid: paid ? 'Yes' : 'No' });
      }
    }
  }
  fs.writeFileSync(path.join(dir, 'wiring-cases.json'), JSON.stringify(cases));
  fs.writeFileSync(path.join(dir, 'wiring-cases.csv'), 'item,ship,cost,label,paid\n' + cases.map((c) => `${c.item},${c.ship},${c.cost},${c.label},${c.paid}`).join('\n') + '\n');
  console.log(`wiring: ${cases.length} cases written; expect ${cases.length * platforms.length} result rows`);
} else if (modeArg === 'check') {
  const file = path.join(dir, which + '.tsv');
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/).filter((l) => l.trim() !== '');
  const num = (s) => (s === '' ? '' : Number(s));
  if (which === 'dense') {
    const cases = JSON.parse(fs.readFileSync(path.join(dir, 'dense-cases.json'), 'utf8'));
    if (lines.length !== cases.length) fails.push(`row count: excel ${lines.length} vs cases ${cases.length}`);
    const n = Math.min(lines.length, cases.length);
    for (let i = 0; i < n; i++) {
      const c = cases[i];
      const v = lines[i].split('\t').map(num);
      const got = Object.fromEntries(FIELDS.map((f, k) => [f, v[k]]));
      if (fails.length < 40) compare(`dense #${i + 1} ${c.key} item ${c.item} ship ${c.ship} paid ${c.paid}`, got, outputsOf(rates[c.key], c.item, c.ship, c.cost, c.label, c.paid));
      else checked += FIELDS.length;
    }
  } else {
    const cases = JSON.parse(fs.readFileSync(path.join(dir, 'wiring-cases.json'), 'utf8'));
    if (lines.length !== cases.length * platforms.length) fails.push(`row count: excel ${lines.length} vs expected ${cases.length * platforms.length}`);
    const n = Math.min(lines.length, cases.length * platforms.length);
    for (let i = 0; i < n; i++) {
      const c = cases[Math.floor(i / platforms.length)];
      const p = platforms[i % platforms.length];
      const v = lines[i].split('\t').map(num);
      const got = Object.fromEntries(FIELDS.map((f, k) => [f, v[k]]));
      if (fails.length < 40) compare(`wiring #${i + 1} ${p.key} item ${c.item} ship ${c.ship} paid ${c.paid}`, got, outputsOf(p.r, c.item, c.ship, c.cost, c.label, c.paid));
      else checked += FIELDS.length;
    }
  }
  console.log(`PASS cells ${checked} | FAIL ${fails.length}`);
  for (const f of fails) console.log('  ' + f);
  process.exit(fails.length ? 1 : 0);
} else {
  console.log('unknown mode', mode);
  process.exit(2);
}
