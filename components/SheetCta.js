import Link from 'next/link';

// The one purchase entry shared by every guide and calculator page. It links
// to /sheet (the pitch page with the buy button) rather than straight to /buy,
// because a reader needs to see what the dollar covers before a checkout asks
// for payment details.
export default function SheetCta() {
  return (
    <aside className="sheet-cta">
      <p>
        <strong>Keep these numbers for offline use.</strong> The Reseller Fee Sheet is a $1
        download. It packs every fee line on this site, including the UK, Australia and Canada
        pages, into one printable PDF, and adds a fill-in workbook that works out your payout and
        profit on all six marketplaces.
      </p>
      <Link className="sheet-cta-link" href="/sheet/">
        See what&apos;s inside
      </Link>
    </aside>
  );
}
