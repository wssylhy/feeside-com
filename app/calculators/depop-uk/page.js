import Link from 'next/link';
import FeeCalculator from '../../../components/FeeCalculator';
import CalculatorFaq from '../../../components/CalculatorFaq';
import CalculatorRelated from '../../../components/CalculatorRelated';
import { loadRegional } from '../../../lib/rates';
import { jsonLd, webAppJsonLd, breadcrumbJsonLd, og } from '../../../lib/seo';

const PATH = '/calculators/depop-uk/';
const TITLE = 'Depop UK Fee Calculator — 2.9% Plus £0.30 Processing (2026)';
const fmt = (x) => '£' + Number(x).toFixed(2);

export const metadata = {
  title: TITLE,
  description:
    'What does Depop UK take from a sale? No selling commission — just the 2.9% plus £0.30 payment processing line on the item price plus shipping. Enter a price and see the net payout in GBP.',
  alternates: { canonical: PATH },
  openGraph: og({
    title: 'Depop UK Fee Calculator',
    description: 'Depop UK fees and net payout for a sale price in GBP.',
    path: PATH,
  }),
};

export default function Page() {
  const rates = loadRegional('depop_uk');
  const faqs = [
    {
      q: 'Does Depop UK charge a selling fee?',
      a: `No selling commission for UK-based sellers. The only line is Depop Payments processing: ${rates.payment_percent}% plus ${fmt(rates.payment_fixed)} per order.`,
    },
    {
      q: 'What is the Depop UK payment fee calculated on?',
      a: 'The item price plus the shipping the buyer pays (and any applicable taxes). Shipping counts, so a heavier or costlier label raises the fee a little.',
    },
    {
      q: 'Are there listing fees on Depop UK?',
      a: 'No listing fees. Listing is free and there is no per-order charge beyond the payment processing line.',
    },
    {
      q: 'Is anything else optional?',
      a: 'Boosting on Depop US is an optional promotional fee; UK availability and terms can differ, so check the app before paying for placement.',
    },
  ];

  return (
    <>
      {jsonLd([
        webAppJsonLd({
          name: 'Depop UK Fee Calculator',
          path: PATH,
          description: 'Calculate Depop UK fees and net payout for a sale price in GBP.',
        }),
        breadcrumbJsonLd([['Home', '/'], ['Depop UK fee calculator', PATH]]),
      ])}
      <p className="meta-line" style={{ maxWidth: 660, margin: '0 auto' }}>
        Depop UK charges no selling commission — the payment line is the whole fee. See{' '}
        <Link href="/guides/how-much-does-depop-take/">how much Depop takes</Link> for the full
        breakdown, or <Link href="/guides/ebay-uk-fees/">eBay UK fees</Link> for the comparison.
      </p>
      <FeeCalculator
        label="Depop UK"
        rates={rates}
        currencySymbol="£"
        currencyCode="GBP"
        payLineLabel={`Payment processing (${rates.payment_percent}% + ${fmt(rates.payment_fixed)})`}
      />
      <CalculatorFaq label="Depop UK" faqs={faqs} />
      <CalculatorRelated platformKey="depop" label="Depop" />
    </>
  );
}
