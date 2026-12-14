import Link from 'next/link';
import FeeCalculator from '../../../components/FeeCalculator';
import CalculatorFaq from '../../../components/CalculatorFaq';
import CalculatorRelated from '../../../components/CalculatorRelated';
import { loadRegional } from '../../../lib/rates';
import { jsonLd, webAppJsonLd, breadcrumbJsonLd, og } from '../../../lib/seo';

const PATH = '/calculators/ebay-au/';
const TITLE = 'eBay Australia Fee Calculator — Fees Above the Free Line (2026)';
const fmt = (x) => 'A$' + Number(x).toFixed(2);

export const metadata = {
  title: TITLE,
  description:
    'eBay.com.au is free under AU$25,000 of trailing 12-month sales. This calculator models the 13.4% plus A$0.30 structure that applies above it and to sellers registered outside Australia.',
  alternates: { canonical: PATH },
  openGraph: og({
    title: TITLE,
    description: 'eBay.com.au fee structure in AUD, with a net payout calculator.',
    path: PATH,
  }),
};

export default function Page() {
  const rates = loadRegional('ebay_au');
  const faqs = [
    {
      q: 'Does eBay Australia charge selling fees?',
      a: 'Not for Australia-based, non-Pro sellers whose sales over the past 12 months stay at or under AU$25,000 — no transaction fees, and 250,000 free listings a month on top.',
    },
    {
      q: 'When do eBay Australia fees apply?',
      a: `Above the AU$25,000 rolling threshold, and to sellers registered outside Australia: ${rates.final_value_percent}% of the total amount of the sale up to A$4,000 per item, 2.5% on the portion above A$4,000, plus ${fmt(rates.per_order_fixed)} per order.`,
    },
    {
      q: 'What does this calculator model?',
      a: 'The transaction-fee structure that applies above the free-selling threshold and to overseas-registered sellers. Most Australia-based sellers under the threshold pay $0 in final value fees, and this calculator shows that zero-cost result when you enter a price with the threshold in mind.',
    },
    {
      q: 'Does selling to a buyer overseas trigger fees on eBay Australia?',
      a: 'Yes, but a different one: a 3% international sales fee on the total amount of the sale when the delivery address is outside Australia. It is separate from the transaction fee modeled here.',
    },
    {
      q: 'Does the eBay Australia final value fee include shipping?',
      a: 'Yes. The fee applies to the total amount of the sale, which includes the item price, postage and handling charges, and any applicable tax.',
    },
  ];
  return (
    <>
      {jsonLd([
        webAppJsonLd({
          name: 'eBay Australia Fee Calculator',
          path: PATH,
          description: 'Calculate eBay.com.au fees and net payout for a sale price in AUD.',
        }),
        breadcrumbJsonLd([['Home', '/'], ['eBay Australia fee calculator', PATH]]),
      ])}
      <p className="meta-line" style={{ maxWidth: 660, margin: '0 auto' }}>
        Australia-based sellers under AU$25,000 of trailing 12-month sales pay no transaction fees
        on eBay.com.au — see <Link href="/guides/ebay-au-fees/">eBay Australia fees</Link> for the
        full breakdown. This calculator models the 13.4% structure that applies above the threshold
        and to sellers registered outside Australia.
      </p>
      <FeeCalculator label="eBay Australia" rates={rates} currencySymbol="A$" currencyCode="AUD" />
      <CalculatorFaq label="eBay Australia" faqs={faqs} />
      <CalculatorRelated platformKey="ebay" label="eBay" />
    </>
  );
}
