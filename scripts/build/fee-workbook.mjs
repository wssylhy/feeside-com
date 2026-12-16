// Build the fill-in profit workbook that ships with the paid fee sheet.
//   node scripts/build/fee-workbook.mjs [out.xlsx]
//
// Zero dependencies: a minimal xlsx writer (deflated zip, inline strings) plus
// formulas that reproduce lib/fees.js computeFees() line for line, including
// the "round every fee line to cents, then add" convention. Every rate comes
// from config/rates.yaml; nothing here knows a number. Cached values are
// written for the default example so the file reads correctly before the first
// recalculation.
//
// The formulas are verified against computeFees() by Excel itself:
// scripts/verify/fee-workbook-verify.mjs + excel-eval.ps1.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { loadRates, PLATFORM_LABELS } from '../../lib/rates.js';
import { computeFees, toCents, sellerReceivesShipping } from '../../lib/fees.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const DEFAULTS = { item: 40, ship: 5, cost: 20, label: 5.5, paid: false };

// lib/seo.js carries JSX, so its two constants are read from the source text.
const SEO_SRC = fs.readFileSync(path.join(ROOT, 'lib', 'seo.js'), 'utf8');
export const SITE = {
  url: SEO_SRC.match(/url:\s*[^|\n]*\|\|\s*'([^']+)'/)[1],
  supportEmail: SEO_SRC.match(/supportEmail:\s*'([^']+)'/)[1],
};

// ---------------------------------------------------------------- fee formulas
// One marketplace row. ref(col) points at the Rates row (B..L), inp(name) at
// the input cells, out(name) at this row's own result cells. The same
// generator builds the shipped sheet (absolute refs) and the dense test sheet
// (per-row refs), so what Excel verifies is the shipped formula text.
// C(x) is lib/fees.js toCents(): Math.round(Number((x*100).toFixed(6)))/100.
const C = (x100) => `ROUND(ROUND(${x100},6),0)/100`;
export function rowFormulas({ ref, inp, out }) {
  const item = inp('item');
  const ship = inp('ship');
  const cost = inp('cost');
  const label = inp('label');
  const paid = `UPPER(${inp('paid')})="YES"`;
  const pct = ref('B');
  const minC = ref('C');
  const thr = ref('D');
  const itemOnly = ref('E');
  const getsShip = ref('F');
  const fixed = ref('G');
  const fixedSmall = ref('H');
  const payPct = ref('I');
  const payFix = ref('J');
  const listing = ref('K');
  const freeList = ref('L');
  const pctFee = C(`${item}*${pct}/100*100`);
  return {
    gross: `${item}+IF(${getsShip}=1,${ship},0)`,
    fv: `IF(${itemOnly}=1,IF(AND(ISNUMBER(${minC}),ISNUMBER(${thr})),IF(${item}<${thr},${minC},${pctFee}),MAX(${pctFee},IF(ISNUMBER(${minC}),${minC},0))),${C(`(${item}+IF(${getsShip}=1,${ship},0))*${pct}/100*100`)})`,
    fixed: `IF(AND(${out('gross')}<=10,ISNUMBER(${fixedSmall})),${C(`${fixedSmall}*100`)},${C(`${fixed}*100`)})`,
    pay: C(`(${out('gross')}*${payPct}/100+${payFix})*100`),
    listing: `IF(${paid},${listing},IF(ISNUMBER(${freeList}),0,${listing}))`,
    fee: C(`(${out('fv')}+${out('fixed')}+${out('pay')}+${out('listing')})*100`),
    net: C(`(IF(${getsShip}=1,${out('gross')},${item})-${out('fee')})*100`),
    cost: C(`(${cost}+IF(${getsShip}=1,${label},0))*100`),
    profit: C(`(${out('net')}-${out('cost')})*100`),
    pct: `IF(${item}>0,${out('fee')}/${item},"")`,
  };
}

// What the formulas must produce, straight from lib/fees.js: the cached values
// in the shipped file and the expected side of the verification.
export function outputsOf(r, item, ship, cost, label, paid) {
  // `paid` arrives as a boolean (default example) or as the sheet's "Yes"/"No".
  const paidFlag = paid === true || String(paid).trim().toLowerCase() === 'yes';
  const c = computeFees(r, item, ship, { paidListings: paidFlag });
  const own = toCents(Number(cost) + (sellerReceivesShipping(r) ? Number(label) : 0));
  return {
    gross: c.gross, fv: c.fv, fixed: c.fixed, pay: c.pay, listing: c.listing, fee: c.fee, net: c.net,
    cost: own, profit: toCents(c.net - own), pct: item > 0 ? c.fee / item : '',
  };
}

// Rates-sheet columns, in the order the formulas address them (B..L).
export const RATE_COLS = [
  ['B', 'final_value_percent', 'Selling fee (%)'],
  ['C', 'min_commission', 'Flat commission'],
  ['D', 'commission_threshold_price', 'Flat applies under this price'],
  ['E', null, 'Fee on the item price only? (1 yes, 0 no)'],
  ['F', null, 'Shipping the buyer pays reaches the seller? (1 yes, 0 no)'],
  ['G', 'per_order_fixed', 'Fixed fee per order'],
  ['H', 'per_order_fixed_under_10', 'Fixed fee on orders of $10 or less'],
  ['I', 'payment_percent', 'Payment processing (%)'],
  ['J', 'payment_fixed', 'Payment processing fixed'],
  ['K', 'listing_fee', 'Listing fee'],
  ['L', 'listing_fee_free_per_month', 'Free listings a month'],
];
export function rateValue(r, column) {
  if (column === 'E') return r.fee_base === 'item_only' ? 1 : 0;
  if (column === 'F') return sellerReceivesShipping(r) ? 1 : 0;
  const v = r[RATE_COLS.find((c) => c[0] === column)[1]];
  if (v == null) return column === 'G' ? 0 : null;
  return Number(v);
}

// --------------------------------------------------------------------- xlsx io
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const col = (n) => (n > 26 ? col(Math.floor((n - 1) / 26)) + String.fromCharCode(65 + ((n - 1) % 26)) : String.fromCharCode(64 + n));
// value: string | number | null (blank) | { f, v } formula with a cached value
export function cellXml(ref, value, s = 0) {
  const st = s ? ` s="${s}"` : '';
  if (value == null) return `<c r="${ref}"${st}/>`;
  if (typeof value === 'object') {
    const cached = value.v === '' || value.v == null ? '' : `<v>${value.v}</v>`;
    return `<c r="${ref}"${st}><f>${esc(value.f)}</f>${cached}</c>`;
  }
  if (typeof value === 'number') return `<c r="${ref}"${st}><v>${value}</v></c>`;
  return `<c r="${ref}"${st} t="inlineStr"><is><t>${esc(value)}</t></is></c>`;
}

const CRC = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();
const crc32 = (buf) => {
  let c = -1;
  for (let i = 0; i < buf.length; i++) c = CRC[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
};
// Minimal zip writer: deflate entries, UTF-8 names, one fixed timestamp.
export function zipStore(entries) {
  const parts = [];
  const central = [];
  let offset = 0;
  const time = 12 << 11;
  const date = ((2026 - 1980) << 9) | (12 << 5) | 15;
  for (const e of entries) {
    const name = Buffer.from(e.name, 'utf8');
    const raw = Buffer.from(e.data);
    const data = zlib.deflateRawSync(raw);
    const crc = crc32(raw);
    const local = Buffer.alloc(30 + name.length);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(8, 8);
    local.writeUInt16LE(time, 10);
    local.writeUInt16LE(date, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(raw.length, 22);
    local.writeUInt16LE(name.length, 26);
    local.writeUInt16LE(0, 28);
    name.copy(local, 30);
    const cen = Buffer.alloc(46 + name.length);
    cen.writeUInt32LE(0x02014b50, 0);
    cen.writeUInt16LE(20, 4);
    cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0x0800, 8);
    cen.writeUInt16LE(8, 10);
    cen.writeUInt16LE(time, 12);
    cen.writeUInt16LE(date, 14);
    cen.writeUInt32LE(crc, 16);
    cen.writeUInt32LE(data.length, 20);
    cen.writeUInt32LE(raw.length, 24);
    cen.writeUInt16LE(name.length, 28);
    cen.writeUInt16LE(0, 30);
    cen.writeUInt16LE(0, 32);
    cen.writeUInt16LE(0, 34);
    cen.writeUInt16LE(0, 36);
    cen.writeUInt32LE(0, 38);
    cen.writeUInt32LE(offset, 42);
    name.copy(cen, 46);
    parts.push(local, data);
    central.push(cen);
    offset += local.length + data.length;
  }
  const cen = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(cen.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, cen, end]);
}

const XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
const NS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
// cells: Map<rowNumber, Array<[columnNumber, value, style]>>; heights: Map<row, points>
export const XF_COUNT = 12; // number of <xf> entries in STYLES below
export function sheetXml({ hideGrid = false, cols = [], cells, heights = new Map(), after = '' }) {
  const colXml = cols.length
    ? `<cols>${cols.map(([a, b, w]) => `<col min="${a}" max="${b}" width="${w}" customWidth="1"/>`).join('')}</cols>`
    : '';
  const rows = [...cells.keys()].sort((a, b) => a - b).map((rn) => {
    const list = cells.get(rn).sort((x, y) => x[0] - y[0]);
    // An out-of-range style index makes Excel refuse the whole file.
    for (const [, , s] of list) if (s >= XF_COUNT) throw new Error(`style ${s} is not in STYLES (row ${rn})`);
    return `<row r="${rn}"${heights.has(rn) ? ` ht="${heights.get(rn)}" customHeight="1"` : ''}>${list.map(([c, v, s]) => cellXml(col(c) + rn, v, s)).join('')}</row>`;
  });
  return `${XML}<worksheet xmlns="${NS}"><sheetViews><sheetView workbookViewId="0"${hideGrid ? ' showGridLines="0"' : ''}/></sheetViews><sheetFormatPr defaultRowHeight="15"/>${colXml}<sheetData>${rows.join('')}</sheetData>${after}<pageMargins left="0.7" right="0.7" top="0.75" bottom="0.75" header="0.3" footer="0.3"/></worksheet>`;
}
const workbookXml = (sheetNames) =>
  `${XML}<workbook xmlns="${NS}" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheetNames
    .map((s, i) => `<sheet name="${esc(s)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`)
    .join('')}</sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`;
// Excel refuses a package without a theme part, so the stock Office theme
// ships next to this script (saved by Excel itself; only the display name is
// normalised). docProps carry no machine or user information.
const THEME = fs
  .readFileSync(path.join(ROOT, 'scripts', 'build', 'theme1.xml'), 'utf8')
  .replace(/<a:theme ([^>]*?) name="[^"]*"/, '<a:theme $1 name="Office"');
const coreXml = (title) =>
  `${XML}<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${esc(title)}</dc:title><dc:creator>Feeside</dc:creator><cp:lastModifiedBy>Feeside</cp:lastModifiedBy><dcterms:created xsi:type="dcterms:W3CDTF">2026-12-15T12:00:00Z</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">2026-12-15T12:00:00Z</dcterms:modified></cp:coreProperties>`;
const appXml = (names) =>
  `${XML}<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"><Application>Feeside</Application><DocSecurity>0</DocSecurity><ScaleCrop>false</ScaleCrop><HeadingPairs><vt:vector size="2" baseType="variant"><vt:variant><vt:lpstr>Worksheets</vt:lpstr></vt:variant><vt:variant><vt:i4>${names.length}</vt:i4></vt:variant></vt:vector></HeadingPairs><TitlesOfParts><vt:vector size="${names.length}" baseType="lpstr">${names.map((n) => `<vt:lpstr>${esc(n)}</vt:lpstr>`).join('')}</vt:vector></TitlesOfParts><Company>Feeside</Company><LinksUpToDate>false</LinksUpToDate><SharedDoc>false</SharedDoc><HyperlinksChanged>false</HyperlinksChanged><AppVersion>1.0</AppVersion></Properties>`;
// Balanced-tag check for every part before it is zipped. One missing "</fill>"
// once made Excel refuse the whole package with no usable error, and no eye
// caught it in six reviews.
function assertXml(name, text) {
  const stack = [];
  for (const m of String(text).replace(/<\?xml[\s\S]*?\?>/g, '').matchAll(/<\/([A-Za-z0-9_:.-]+)\s*>|<([A-Za-z0-9_:.-]+)([^<>]*?)>/g)) {
    if (m[1]) {
      const top = stack.pop();
      if (top !== m[1]) throw new Error(`${name}: </${m[1]}> closes <${top}>`);
    } else if (!m[3].trimEnd().endsWith('/')) stack.push(m[2]);
  }
  if (stack.length) throw new Error(`${name}: unclosed <${stack[stack.length - 1]}>`);
}
// sheets: [{ name, xml }]
export function packageWorkbook(sheets, { title = 'Feeside workbook', styles = STYLES } = {}) {
  const nsRel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const overrides = sheets
    .map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`)
    .join('');
  const wbRels = sheets
    .map((_, i) => `<Relationship Id="rId${i + 1}" Type="${nsRel}/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`)
    .join('');
  const names = sheets.map((s) => s.name);
  const entries = [
    {
      name: '[Content_Types].xml',
      data: `${XML}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${overrides}<Override PartName="/xl/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/></Types>`,
    },
    { name: '_rels/.rels', data: `${XML}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${nsRel}/officeDocument" Target="xl/workbook.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="${nsRel}/extended-properties" Target="docProps/app.xml"/></Relationships>` },
    { name: 'docProps/core.xml', data: coreXml(title) },
    { name: 'docProps/app.xml', data: appXml(names) },
    { name: 'xl/workbook.xml', data: workbookXml(names) },
    { name: 'xl/_rels/workbook.xml.rels', data: `${XML}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${wbRels}<Relationship Id="rId${sheets.length + 1}" Type="${nsRel}/styles" Target="styles.xml"/><Relationship Id="rId${sheets.length + 2}" Type="${nsRel}/theme" Target="theme/theme1.xml"/></Relationships>` },
    { name: 'xl/theme/theme1.xml', data: THEME },
    { name: 'xl/styles.xml', data: styles },
    ...sheets.map((s, i) => ({ name: `xl/worksheets/sheet${i + 1}.xml`, data: s.xml })),
  ];
  for (const e of entries) assertXml(e.name, e.data);
  return zipStore(entries);
}

// Cell styles (index = xf order): 0 default, 1 bold, 2 currency, 3 title,
// 4 note, 5 header, 6 input money, 7 input yes/no, 8 text in table, 9 money in
// table, 10 percent in table.
const B = '<border><left/><right/><top/><bottom/><diagonal/></border>';
const TB = '<border><left style="thin"><color rgb="FFD0D5DD"/></left><right style="thin"><color rgb="FFD0D5DD"/></right><top style="thin"><color rgb="FFD0D5DD"/></top><bottom style="thin"><color rgb="FFD0D5DD"/></bottom><diagonal/></border>';
// inner = an optional <alignment/> child.
const xf = (numFmtId, fontId, fillId, borderId, inner = '') =>
  `<xf numFmtId="${numFmtId}" fontId="${fontId}" fillId="${fillId}" borderId="${borderId}" xfId="0"${numFmtId ? ' applyNumberFormat="1"' : ''}${fontId ? ' applyFont="1"' : ''}${fillId ? ' applyFill="1"' : ''}${borderId ? ' applyBorder="1"' : ''}${inner ? ' applyAlignment="1"' : ''}>${inner}</xf>`;
const STYLES = `${XML}<styleSheet xmlns="${NS}"><numFmts count="2"><numFmt numFmtId="164" formatCode="&quot;$&quot;#,##0.00"/><numFmt numFmtId="165" formatCode="0.0%"/></numFmts><fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="14"/><name val="Calibri"/></font><font><i/><sz val="10"/><color rgb="FF667085"/><name val="Calibri"/></font></fonts><fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF3F4F6"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFFF4CC"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2">${B}${TB}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="12">${xf(0, 0, 0, 0)}${xf(0, 1, 0, 0)}${xf(164, 0, 0, 0)}${xf(0, 2, 0, 0)}${xf(0, 3, 0, 0)}${xf(0, 1, 2, 1, '<alignment wrapText="1" vertical="center"/>')}${xf(164, 0, 3, 1)}${xf(0, 0, 3, 1, '<alignment horizontal="center"/>')}${xf(0, 0, 0, 1, '<alignment wrapText="1" vertical="top"/>')}${xf(164, 0, 0, 1)}${xf(165, 0, 0, 1)}${xf(0, 0, 0, 0, '<alignment wrapText="1" vertical="top"/>')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles><dxfs count="1"><dxf><font><b/><color rgb="FF0A7D4F"/></font></dxf></dxfs></styleSheet>`;

// ------------------------------------------------------------------ the sheets
export const IN_ROW = { item: 4, ship: 5, cost: 6, label: 7, paid: 8 }; // column B
export const HEAD_ROW = 10;
export const FIRST_ROW = 11;
// Result columns in rowFormulas() order.
export const OUT_COLS = [['gross', 2], ['fv', 3], ['fixed', 4], ['pay', 5], ['listing', 6], ['fee', 7], ['net', 8], ['cost', 9], ['profit', 10], ['pct', 11]];
const MONEY = { gross: 9, fv: 9, fixed: 9, pay: 9, listing: 9, fee: 9, net: 9, cost: 9, profit: 9, pct: 10 };
const host = SITE.url.replace(/^https?:\/\//, '');

function calculatorSheet(platforms) {
  const ebay = platforms.find((p) => Number(p.r.listing_fee_free_per_month) > 0 && p.r.listing_fee);
  const noShip = platforms.filter((p) => !sellerReceivesShipping(p.r)).map((p) => p.label);
  const cells = new Map();
  const put = (c, r, v, s = 0) => {
    if (!cells.has(r)) cells.set(r, []);
    cells.get(r).push([c, v, s]);
  };
  const list = (names) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0]);
  put(1, 1, 'Reseller profit calculator', 3);
  put(1, 2, `${platforms.length} US marketplaces: ${list(platforms.map((p) => p.label))}. Type your numbers in the yellow cells; every fee line updates from the Rates sheet.`, 4);
  put(1, IN_ROW.item, 'Item price', 1);
  put(2, IN_ROW.item, DEFAULTS.item, 6);
  put(1, IN_ROW.ship, 'Shipping the buyer pays', 1);
  put(2, IN_ROW.ship, DEFAULTS.ship, 6);
  put(1, IN_ROW.cost, 'What you paid for the item', 1);
  put(2, IN_ROW.cost, DEFAULTS.cost, 6);
  put(1, IN_ROW.label, 'What the shipping label costs you', 1);
  put(2, IN_ROW.label, DEFAULTS.label, 6);
  put(1, IN_ROW.paid, ebay ? `Used up your ${ebay.r.listing_fee_free_per_month} free ${ebay.label} listings this month?` : 'Pay a listing fee on this sale?', 1);
  put(2, IN_ROW.paid, DEFAULTS.paid ? 'Yes' : 'No', 7);

  ['Marketplace', 'Sale total the fee applies to', 'Selling fee', 'Fixed fee per order', 'Payment processing', 'Listing fee', 'Total fees', 'Money back to you', 'Your cost', 'Your profit', 'Fees as a share of the price'].forEach(
    (h, i) => put(i + 1, HEAD_ROW, h, 5)
  );

  platforms.forEach((p, i) => {
    const rn = FIRST_ROW + i;
    const ratesRow = 2 + i; // Rates sheet, one row per platform in the same order
    put(1, rn, p.label, 8);
    const f = rowFormulas({
      ref: (c) => `Rates!$${c}$${ratesRow}`,
      inp: (name) => `$B$${IN_ROW[name]}`,
      out: (name) => `${col(OUT_COLS.find((o) => o[0] === name)[1])}${rn}`,
    });
    const want = outputsOf(p.r, DEFAULTS.item, DEFAULTS.ship, DEFAULTS.cost, DEFAULTS.label, DEFAULTS.paid);
    for (const [name, c] of OUT_COLS) put(c, rn, { f: f[name], v: want[name] }, MONEY[name]);
  });
  const lastRow = FIRST_ROW + platforms.length - 1;
  const notes = [
    ['How to read it', 1],
    [
      `Sale total is the item price plus the shipping the buyer pays. On ${list(noShip)} the buyer pays the platform for shipping, so it never reaches you and is left out.`,
      0,
    ],
    ['Money back to you is what the marketplace pays out after fees. Your profit then takes off what you paid for the item and for the label, where you buy the label yourself.', 0],
    ['The bold green figure is the marketplace that leaves you the most on this sale.', 0],
    ['Each fee line is rounded to the cent before the lines are added, the way a payout statement reads.', 0],
    ['Leave the listing question on No unless eBay has started charging you insertion fees; the free allowance resets every month.', 0],
    ['Not included: sales tax inside the fee base where a marketplace charges its percentage on it, optional advertising such as Depop Boosting, and eBay categories that carry their own rate.', 0],
    [`Every rate came from the marketplace's official fee page. Check dates and links are on the Rates sheet, and the same numbers run the free calculators at ${host}.`, 0],
    [`Feeside is an independent tool and is not affiliated with any marketplace. Question or correction: ${SITE.supportEmail}`, 0],
  ];
  const heights = new Map([[1, 22], [2, 30]]);
  const merged = [`A1:K1`, `A2:K2`];
  notes.forEach(([n, bold], i) => {
    const rn = lastRow + 2 + i;
    put(1, rn, n, bold ? 1 : 11);
    merged.push(`A${rn}:K${rn}`);
    heights.set(rn, bold ? 18 : Math.ceil(n.length / 165) * 15 + 4);
  });
  const after =
    `<mergeCells count="${merged.length}">${merged.map((m) => `<mergeCell ref="${m}"/>`).join('')}</mergeCells>` +
    `<conditionalFormatting sqref="J${FIRST_ROW}:J${lastRow}"><cfRule type="expression" priority="1" dxfId="0"><formula>J${FIRST_ROW}=MAX($J$${FIRST_ROW}:$J$${lastRow})</formula></cfRule></conditionalFormatting>` +
    `<dataValidations count="1"><dataValidation type="list" allowBlank="0" showInputMessage="1" showErrorMessage="1" errorTitle="Yes or No" error="Type Yes or No" sqref="B${IN_ROW.paid}"><formula1>"Yes,No"</formula1></dataValidation></dataValidations>`;
  return sheetXml({ hideGrid: true, cols: [[1, 1, 40], [2, 2, 20], [3, 11, 14]], cells, heights, after });
}

function ratesSheet(platforms) {
  const moneyCols = new Set(['C', 'G', 'H', 'J', 'K']);
  const cells = new Map();
  const put = (c, r, v, s = 0) => {
    if (!cells.has(r)) cells.set(r, []);
    cells.get(r).push([c, v, s]);
  };
  ['Marketplace', ...RATE_COLS.map((c) => c[2]), 'Official fee page', 'Last checked'].forEach((h, i) => put(i + 1, 1, h, 5));
  platforms.forEach((p, i) => {
    const rn = 2 + i;
    put(1, rn, p.label, 8);
    RATE_COLS.forEach(([column], k) => {
      const v = rateValue(p.r, column);
      // Money columns carry the currency format; percentages and flags stay plain.
      put(k + 2, rn, v, v == null ? 8 : moneyCols.has(column) ? 9 : 8);
    });
    put(13, rn, p.r.source_url || '', 8);
    put(14, rn, p.r.scraped_date || '', 8);
  });
  const heights = new Map();
  const notes = [
    ['Read by the Profit calculator sheet. Change a cell only when the marketplace changes its fee and you have checked the official page.', 1],
    ['Selling fee and payment processing are stored as percentages (13.6 means 13.6%). The flat commission applies under the price in the next column.', 4],
    ['Fee on the item price only: 1 where the percentage ignores shipping. Shipping reaches the seller: 0 where the buyer pays the platform for the label.', 4],
    ['A blank in "orders of $10 or less" means there is no second tier. A blank under free listings means the listing fee is charged on every listing, or there is no listing fee.', 4],
  ];
  notes.forEach(([n, s], i) => {
    const rn = 2 + platforms.length + 1 + i;
    put(1, rn, n, s);
    heights.set(rn, s === 1 ? 18 : 30);
  });
  return sheetXml({ cols: [[1, 1, 14], [2, 12, 14], [13, 13, 52], [14, 14, 13]], cells, heights });
}

export function buildWorkbook({ out }) {
  const rates = loadRates().platforms || {};
  const platforms = PLATFORM_LABELS.map(({ key, label }) => ({ key, label, r: rates[key] })).filter((p) => p.r && p.r.verified && p.r.final_value_percent != null);
  const buf = packageWorkbook(
    [
      { name: 'Profit calculator', xml: calculatorSheet(platforms) },
      { name: 'Rates', xml: ratesSheet(platforms) },
    ],
    { title: 'Reseller profit calculator' }
  );
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, buf);
  return { out, bytes: buf.length, platforms: platforms.map((p) => p.key) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const out = process.argv[2] || path.join(ROOT, '..', 'growth', 'deliverables', 'feeside-profit-workbook.xlsx');
  const r = buildWorkbook({ out });
  console.log('written:', r.out, r.bytes + ' bytes', '| platforms:', r.platforms.join(', '));
}
