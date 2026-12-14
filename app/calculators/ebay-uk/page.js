import Link from 'next/link';
import FeeCalculator from '../../../components/FeeCalculator';
import CalculatorFaq from '../../../components/CalculatorFaq';
import CalculatorRelated from '../../../components/CalculatorRelated';
import { loadRegional } from '../../../lib/rates';
import { jsonLd, webAppJsonLd, breadcrumbJsonLd, og } from '../../../lib/seo';

const PATH = '/calculators/ebay-uk/';
const TITLE = 'eBay UK Fee Calculator — Fees for Sellers Outside the UK (2026)';
const fmt = (x) => '£' + Number(x).toFixed(2);

export const metadata = {
  title: TITLE,
  description:
    'What does eBay.co.uk charge sellers registered outside the UK? 12.8% plus £0.30 per order, plus the 0.42% regulatory operating fee — enter a price and see the net payout in GBP.',
  alternates: { canonical: PATH },
  openGraph: og({
    title: TITLE,
    description: 'eBay.co.uk fees for non-UK sellers, with a GBP net payout calculator.',
    path: PATH,
  }),
};

export default function Page() {
  const rates = loadRegional('ebay_uk');
  const faqs = [
    {
      q: 'How much does eBay UK charge sellers outside the UK?',
      a: `${rates.final_value_percent}% of the total amount of the sale (item price, postage and applicable taxes), plus ${fmt(rates.per_order_fixed)} per order, plus a ${rates.payment_percent}% regulatory operating fee. Above £5,000 for a single item, the portion above £5,000 drops to 3%.`,
    },
    {
      q: 'Do UK-based sellers pay selling fees on eBay?',
      a: 'No. It is free for UK-based private sellers to sell on eBay.co.uk — no final value fees, no regulatory operating fees (vehicles excluded). The only listing cost is £0.35 per listing after 300 free listings a month.',
    },
    {
      q: 'What does this calculator model?',
      a: 'The fee structure that applies to sellers registered outside the UK, which is where every number-based fee question on eBay.co.uk lives. UK-based sellers can enter their price to see the £0 final value fee result in context.',
    },
    {
      q: 'How many free listings on eBay UK?',
      a: `300 per month for private sellers, 400 with an eBay Shop subscription, then ${fmt(rates.listing_fee)} per listing.`,
    },
    {
      q: 'Does the eBay UK final value fee include shipping?',
      a: 'Yes. The fee applies to the total amount of the sale, which includes the item price, postage and any applicable taxes.',
    },
  ];
  return (
    <>
      {jsonLd([
        webAppJsonLd({
          name: 'eBay UK Fee Calculator',
          path: PATH,
          description: 'Calculate eBay.co.uk fees and net payout for a sale price in GBP.',
        }),
        breadcrumbJsonLd([['Home', '/'], ['eBay UK fee calculator', PATH]]),
      ])}
      <p className="meta-line" style={{ maxWidth: 660, margin: '0 auto' }}>
        UK-based private sellers pay no final value fees on eBay.co.uk — see{' '}
        <Link href="/guides/ebay-uk-fees/">eBay UK fees</Link> for the full breakdown. This
        calculator models the structure that applies to sellers registered outside the UK, which is
        where every number-based fee question lives.
      </p>
      <FeeCalculator
        label="eBay UK"
        rates={rates}
        currencySymbol="£"
        currencyCode="GBP"
        payLineLabel={`Regulatory operating fee (${rates.payment_percent}%)`}
      />
      <CalculatorFaq label="eBay UK" faqs={faqs} />
      <CalculatorRelated platformKey="ebay" label="eBay" />
    </>
  );
}
