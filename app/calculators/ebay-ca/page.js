import FeeCalculator from '../../../components/FeeCalculator';
import CalculatorFaq from '../../../components/CalculatorFaq';
import CalculatorRelated from '../../../components/CalculatorRelated';
import { loadRegional } from '../../../lib/rates';
import { jsonLd, webAppJsonLd, breadcrumbJsonLd, og } from '../../../lib/seo';

const PATH = '/calculators/ebay-ca/';
const TITLE = 'eBay Canada Fee Calculator — eBay.ca Fees in CAD (2026)';

export const metadata = {
  title: TITLE,
  description:
    'How much does eBay.ca take per sale? 13.6% on most categories up to $7,500, then 2.35%, plus a $0.30/$0.40 per-order fee — enter your price in CAD and see your net payout.',
  alternates: { canonical: PATH },
  openGraph: og({
    title: TITLE,
    description: 'eBay.ca fees and your net payout, calculated in CAD.',
    path: PATH,
  }),
};

export default function Page() {
  const rates = loadRegional('ebay_ca');
  const faqs = [
    {
      q: 'How much does eBay Canada take per sale?',
      a: `${rates.final_value_percent}% of the total amount of the sale up to $7,500 per item in most categories, 2.35% on the portion above $7,500, plus ${Number(rates.per_order_fixed_under_10).toFixed(2)} on orders of $10.00 or less and ${Number(rates.per_order_fixed).toFixed(2)} above. All amounts in CAD.`,
    },
    {
      q: 'Is eBay.ca the same as eBay US?',
      a: `The headline ${rates.final_value_percent}% is the same, and both sites now split at $7,500 per item into a lower 2.35% band. The two-tier per-order fee ($0.30 up to $10.00, $0.40 above) is identical. Amounts on eBay.ca are in Canadian dollars.`,
    },
    {
      q: 'How many free listings on eBay.ca?',
      a: `250 per month, then ${Number(rates.listing_fee).toFixed(2)} per listing. Charged per category and again on each manual relist.`,
    },
    {
      q: 'Which eBay Canada categories differ from 13.6%?',
      a: 'Books & Magazines, Movies & TV and Music at 15.3%; most Coins & Paper Money at 13.25%; Bullion at 13.6% dropping to 7% above $7,500; Guitars & Basses at 6.7% with free insertion; select Athletic Shoes at 8% with no per-order fee at $150 or more; several Business & Industrial categories at 3%. See the eBay fees by category guide for the full table.',
    },
    {
      q: 'Does the eBay Canada final value fee include shipping?',
      a: 'Yes. The fee applies to the total amount of the sale, which includes the item price, handling charges, shipping collected from the buyer, sales tax and other applicable fees.',
    },
  ];
  return (
    <>
      {jsonLd([
        webAppJsonLd({
          name: 'eBay Canada Fee Calculator',
          path: PATH,
          description: 'Calculate eBay.ca selling fees and net payout for a sale price in CAD.',
        }),
        breadcrumbJsonLd([['Home', '/'], ['eBay Canada fee calculator', PATH]]),
      ])}
      <FeeCalculator label="eBay Canada" rates={rates} currencySymbol="$" currencyCode="CAD" />
      <CalculatorFaq label="eBay Canada" faqs={faqs} />
      <CalculatorRelated platformKey="ebay" label="eBay" />
    </>
  );
}
