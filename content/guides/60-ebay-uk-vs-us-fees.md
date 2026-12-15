---
page_type: compare
primary_keyword: ebay fees uk vs us
secondary_keywords: [ebay uk fees vs us, ebay fees different in uk, does ebay charge the same fees in every country, ebay fees uk vs us private seller, is ebay cheaper in the uk]
config_deps: [rates.ebay.final_value_percent, rates.ebay.per_order_fixed, rates.ebay.per_order_fixed_under_10, rates-regional.ebay_uk.final_value_percent, rates-regional.ebay_uk.per_order_fixed, rates-regional.ebay_uk.payment_percent, rates-regional.ebay_uk.listing_fee, rates-regional.ebay_uk.listing_fee_free_per_month]
batch: 14
platforms: [ebay]
title: eBay UK vs US Fees: What Private Sellers Actually Pay (2026)
description: eBay takes {{rates.ebay.final_value_percent}}% plus {{rates.ebay.per_order_fixed}} per order from US private sellers. UK-based private sellers on eBay.co.uk pay no final value fees. Both structures compared at four sale totals.
updated: 2026-12-15
---

# eBay UK vs US Fees: What Private Sellers Actually Pay

On ebay.com a private seller pays {{rates.ebay.final_value_percent}}% of the sale plus {{rates.ebay.per_order_fixed}} per order. On eBay.co.uk, a seller based in the UK pays no final value fees at all. Register outside the UK and the exemption does not reach you: eBay.co.uk then charges {{rates.ebay_uk.final_value_percent}}% plus {{rates.ebay_uk.per_order_fixed}} per order and a {{rates.ebay_uk.payment_percent}}% regulatory operating fee, which lands close to what you would pay at home.

The UK figures come from [eBay.co.uk's selling fees page](https://www.ebay.co.uk/help/selling/fees-credits-implications/selling-fees?id=4822), captured 2026-12-03 and cross-checked by hand on 2026-12-14 (the page states "Last updated on 1 December, 2026"). The US figures come from the same config that drives the [eBay fee calculator](#2), verified against eBay's official US fee page.

## The two structures, line by line

| Fee line | eBay US (ebay.com) | eBay UK, based in the UK (private) | eBay UK, registered elsewhere |
| --- | --- | --- | --- |
| Final value fee | {{rates.ebay.final_value_percent}}% of the sale total | none | {{rates.ebay_uk.final_value_percent}}% of the total amount of the sale |
| Per-order fee | {{rates.ebay.per_order_fixed}}, or {{rates.ebay.per_order_fixed_under_10}} on orders of $10 or less | none | {{rates.ebay_uk.per_order_fixed}} |
| Regulatory operating fee | none | none | {{rates.ebay_uk.payment_percent}}% on the same total |
| What the percentage includes | item price, buyer-paid shipping, sales tax | n/a, there is no percentage | item price, postage, applicable taxes |
| Listings each month | {{rates.ebay.listing_fee_free_per_month}} free, then {{rates.ebay.listing_fee}} | {{rates.ebay_uk.listing_fee_free_per_month}} free, then {{rates.ebay_uk.listing_fee}} | {{rates.ebay_uk.listing_fee_free_per_month}} free, then {{rates.ebay_uk.listing_fee}} |

## Where the UK seller pays nothing

The UK page states it plainly: it is free for UK-based private sellers to sell on eBay.co.uk, with no final value fees and no regulatory operating fees. The exceptions it names are motors (cars, motorcycles, vehicles), business sellers and eBay Live, each with its own fee page. Overseas delivery still carries fees, and listing upgrades such as subtitles are charged when you list.

## What the same digits cost in each market

The table matches digits, not exchange rates: a £100 sale on eBay.co.uk against a $100 sale on ebay.com.

| Sale | US seller fees | US seller keeps | UK private seller fees | Fees if registered outside the UK |
| --- | --- | --- | --- | --- |
| $20 / £20 | {{calc:fee:ebay:20}} | {{calc:keep:ebay:20}} | £0.00 | {{calc:fee:ebay_uk:20}} |
| $50 / £50 | {{calc:fee:ebay:50}} | {{calc:keep:ebay:50}} | £0.00 | {{calc:fee:ebay_uk:50}} |
| $100 / £100 | {{calc:fee:ebay:100}} | {{calc:keep:ebay:100}} | £0.00 | {{calc:fee:ebay_uk:100}} |
| $200 / £200 | {{calc:fee:ebay:200}} | {{calc:keep:ebay:200}} | £0.00 | {{calc:fee:ebay_uk:200}} |

A UK-based private seller keeps the entire sale price, so the table stops at fees for that column: there is nothing to subtract.

## The small print that moves either number

- Both percentages cover more than the item price. eBay US applies {{rates.ebay.final_value_percent}}% to the item price, the shipping the buyer pays and the sales tax collected. eBay UK applies {{rates.ebay_uk.final_value_percent}}% to the total amount of the sale, postage and applicable taxes included.
- Big single items: in most US categories the portion of a sale above $7,500 is charged at 2.35% instead of {{rates.ebay.final_value_percent}}%. On eBay.co.uk, the portion of a single item above £5,000 is charged at 3% instead of {{rates.ebay_uk.final_value_percent}}%.
- Trainers: Men's and Women's Trainers on eBay.co.uk carry 8% plus {{rates.ebay_uk.per_order_fixed}} when the item sells at £100 or more.
- US-only extras: a seller rated Below Standard pays an extra 6% on final value fees, and some US sales to buyers outside the country carry a 1.65% international fee.

## FAQ

**Are eBay fees different in the UK?**
Yes. The standard US final value fee is {{rates.ebay.final_value_percent}}% plus {{rates.ebay.per_order_fixed}} per order. UK-based private sellers pay no final value fees on eBay.co.uk. Sellers the exemption does not cover pay {{rates.ebay_uk.final_value_percent}}% plus {{rates.ebay_uk.per_order_fixed}} and a {{rates.ebay_uk.payment_percent}}% regulatory operating fee.

**Do US sellers get the UK free-selling deal?**
No. The exemption is for sellers based in the UK. A seller registered in the US who lists on eBay.co.uk pays the {{rates.ebay_uk.final_value_percent}}% structure above.

**Why does eBay charge private sellers in the US but not the UK?**
The UK fee page states the exemption and the US page carries none. Neither page explains the decision, so the difference is just what each site's fee page says.

**Is selling on eBay UK cheaper than eBay US?**
For a UK-based private seller, yes: £0.00 on a £100 sale against {{calc:fee:ebay:100}} on a $100 sale in the US. For a seller registered outside the UK, the {{rates.ebay_uk.final_value_percent}}% structure applies and it sits close to the US one.

Internal links: eBay UK fees (#51) · how much eBay takes (#9) · how much eBay takes in the UK (#61) · eBay UK fees for US sellers (#62) · eBay UK fee calculator (#14) · eBay fee calculator (#2)
