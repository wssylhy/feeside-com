import Link from 'next/link';
import FeeCalculator from '../../../components/FeeCalculator';
import CalculatorFaq from '../../../components/CalculatorFaq';
import CalculatorRelated from '../../../components/CalculatorRelated';
import { loadRegional } from '../../../lib/rates';
import { jsonLd, webAppJsonLd, breadcrumbJsonLd, og } from '../../../lib/seo';

const PATH = '/calculators/depop-au/';
const TITLE = 'Depop Australia Fee Calculator — 2.6% Plus A$0.30 Processing (2026)';
const fmt = (x) => 'A$' + Number(x).toFixed(2);

export const metadata = {
  title: TITLE,
  description:
    'What does Depop Australia take from a sale? No selling commission — just the 2.6% plus A$0.30 payment processing line on the item price plus shipping. Enter a price and see the net payout in AUD.',
  alternates: { canonical: PATH },
  openGraph: og({
    title: 'Depop Australia Fee Calculator',
    description: 'Depop Australia fees and net payout for a sale price in AUD.',
    path: PATH,
  }),
};

export default function Page() {
  const rates = loadRegional('depop_au');
  const faqs = [
    {
      q: 'Does Depop Australia charge a selling fee?',
      a: `No selling commission for AU-based sellers. The only line is Depop Payments processing: ${rates.payment_percent}% plus ${fmt(rates.payment_fixed)} per order.`,
    },
    {
      q: 'What is the Depop AU payment fee calculated on?',
      a: 'The item price plus the shipping the buyer pays (and any applicable taxes). Shipping counts, so a heavier or costlier label raises the fee a little.',
    },
    {
      q: 'Are there listing fees on Depop Australia?',
      a: 'No listing fees. Listing is free and there is no per-order charge beyond the payment processing line.',
    },
    {
      q: 'Is anything else optional?',
      a: 'Boosting on Depop US is an optional promotional fee; AU availability and terms can differ, so check the app before paying for placement.',
    },
  ];

  return (
    <>
      {jsonLd([
        webAppJsonLd({
          name: 'Depop Australia Fee Calculator',
          path: PATH,
          description: 'Calculate Depop Australia fees and net payout for a sale price in AUD.',
        }),
        breadcrumbJsonLd([['Home', '/'], ['Depop Australia fee calculator', PATH]]),
      ])}
      <p className="meta-line" style={{ maxWidth: 660, margin: '0 auto' }}>
        Depop Australia charges no selling commission — the payment line is the whole fee. See{' '}
        <Link href="/guides/how-much-does-depop-take/">how much Depop takes</Link> for the full
        breakdown.
      </p>
      <FeeCalculator
        label="Depop Australia"
        rates={rates}
        currencySymbol="A$"
        currencyCode="AUD"
        payLineLabel={`Payment processing (${rates.payment_percent}% + ${fmt(rates.payment_fixed)})`}
      />
      <CalculatorFaq label="Depop Australia" faqs={faqs} />
      <CalculatorRelated platformKey="depop" label="Depop" />
    </>
  );
}
