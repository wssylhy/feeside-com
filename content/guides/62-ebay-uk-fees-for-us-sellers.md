---
page_type: qa
primary_keyword: ebay uk fees for us sellers
secondary_keywords: [selling on ebay uk from the us, ebay co uk fees for international sellers, ebay uk fees non uk residents, do us sellers pay ebay uk fees, ebay uk fees for americans]
config_deps: [rates-regional.ebay_uk.final_value_percent, rates-regional.ebay_uk.per_order_fixed, rates-regional.ebay_uk.payment_percent, rates-regional.ebay_uk.listing_fee, rates-regional.ebay_uk.listing_fee_free_per_month]
batch: 14
platforms: [ebay]
title: eBay UK Fees for US Sellers: What You Pay on ebay.co.uk (2026)
description: A US-registered private seller on eBay.co.uk pays {{rates.ebay_uk.final_value_percent}}% of the sale total plus {{rates.ebay_uk.per_order_fixed}} per order and a {{rates.ebay_uk.payment_percent}}% regulatory operating fee. Worked examples in pounds.
updated: 2026-12-15
---

# eBay UK Fees for US Sellers: What You Pay on ebay.co.uk

The free-selling rule on eBay.co.uk belongs to sellers based in the UK. Register in the United States and sell there anyway, and the site treats you like any other seller from outside the UK: {{rates.ebay_uk.final_value_percent}}% of the total amount of the sale, {{rates.ebay_uk.per_order_fixed}} per order, and a {{rates.ebay_uk.payment_percent}}% regulatory operating fee on the same total. That total includes the item price, the postage and applicable taxes.

Rates were captured from [eBay.co.uk's selling fees page](https://www.ebay.co.uk/help/selling/fees-credits-implications/selling-fees?id=4822) on 2026-12-03 (the page states "Last updated on 1 December, 2026") and cross-checked by hand on 2026-12-14.

## Two worked examples in pounds

A £50 item with £5 postage makes a £55 sale total. eBay.co.uk takes {{calc:fee:ebay_uk:50:5}} on that sale: {{rates.ebay_uk.final_value_percent}}% of £55, the per-order fee and the regulatory operating fee together. That leaves {{calc:net:ebay_uk:50:5}} of the item price in your pocket, before label costs and before your bank converts pounds to dollars.

A £100 item with £8 postage makes a £108 sale total. Fees come to {{calc:fee:ebay_uk:100:8}} and the item nets {{calc:net:ebay_uk:100:8}}.

For scale: a $108 sale on ebay.com costs a US seller {{calc:fee:ebay:108}}. The two totals are similar in their own currencies, so the fee alone is not the deciding factor between the two sites. Postage, buyer demand and returns usually matter more.

## The rules that catch US sellers out

- Listings: {{rates.ebay_uk.listing_fee_free_per_month}} free listings every month, then {{rates.ebay_uk.listing_fee}} per listing. Upgrades such as subtitles are charged at listing time and are non-refundable.
- High-value items: on a single item selling above £5,000, the portion above £5,000 is charged at 3% instead of {{rates.ebay_uk.final_value_percent}}%.
- Trainers: Men's and Women's Trainers carry 8% plus {{rates.ebay_uk.per_order_fixed}} when the item sells at £100 or more, instead of the standard percentage.
- Overseas delivery: the page says fees apply when you deliver to an address outside the UK, which most US-to-UK sales are. The captured section does not list the amounts, so check the fee preview on your listing before you price it.

## FAQ

**Do US sellers pay fees on eBay UK?**
Yes. A seller registered outside the UK pays {{rates.ebay_uk.final_value_percent}}% plus {{rates.ebay_uk.per_order_fixed}} per order and {{rates.ebay_uk.payment_percent}}% regulatory operating fee. The £0 exemption belongs to UK-based private sellers.

**Is it cheaper for an American to sell on eBay.co.uk or ebay.com?**
On fees alone they are close: {{calc:fee:ebay_uk:100}} on a £100 sale there against {{calc:fee:ebay:100}} on a $100 sale at home. Postage across the Atlantic tends to cost more than that difference saves, which makes it the first number to check.

**Does eBay.co.uk take a cut of postage?**
Yes, the same way eBay US does. The percentage applies to the total amount of the sale, which includes the postage the buyer pays.

**What about VAT on my eBay UK fees?**
The page section this site captured does not cover VAT charged on fees for overseas sellers, so this page leaves it out rather than guessing. eBay's UK help pages have a separate section on VAT.

Internal links: eBay UK fees (#51) · eBay UK vs US fees (#60) · how much eBay takes in the UK (#61) · eBay UK fee calculator (#14) · eBay fees by category (#48)
