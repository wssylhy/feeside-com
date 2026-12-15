---
page_type: qa
primary_keyword: how much does ebay take in the uk
secondary_keywords: [how much does ebay take uk, ebay uk final value fee, ebay uk fees per sale, how much does ebay co uk charge, ebay uk seller fees 2026]
config_deps: [rates-regional.ebay_uk.final_value_percent, rates-regional.ebay_uk.per_order_fixed, rates-regional.ebay_uk.payment_percent, rates-regional.ebay_uk.listing_fee, rates-regional.ebay_uk.listing_fee_free_per_month]
batch: 14
platforms: [ebay]
title: How Much Does eBay Take in the UK? (2026)
description: UK-based private sellers pay eBay.co.uk nothing on the sale. Sellers registered outside the UK pay {{rates.ebay_uk.final_value_percent}}% of the sale total plus {{rates.ebay_uk.per_order_fixed}} and {{rates.ebay_uk.payment_percent}}%.
updated: 2026-12-15
---

# How Much Does eBay Take in the UK?

Short answer: if you are a UK-based private seller, eBay.co.uk takes nothing from the sale. If your seller account is registered outside the UK, eBay takes {{rates.ebay_uk.final_value_percent}}% of the total amount of the sale plus {{rates.ebay_uk.per_order_fixed}} per order and a {{rates.ebay_uk.payment_percent}}% regulatory operating fee. Business sellers, vehicles and eBay Live have separate fee structures on their own pages.

Rates were captured from [eBay.co.uk's selling fees page](https://www.ebay.co.uk/help/selling/fees-credits-implications/selling-fees?id=4822) on 2026-12-03 (the page states "Last updated on 1 December, 2026") and cross-checked by hand on 2026-12-14.

## UK-based private sellers: nothing on the sale

eBay.co.uk states it directly: it is free for UK-based private sellers to sell, with no final value fees and no regulatory operating fees. You still get {{rates.ebay_uk.listing_fee_free_per_month}} free listings every month, and a listing costs {{rates.ebay_uk.listing_fee}} once the allowance is used up. Motors, business selling and eBay Live are the exceptions the page names.

## Registered outside the UK: the 12.8% structure

The fee base is the total amount of the sale: item price, postage and applicable taxes. On top of the {{rates.ebay_uk.final_value_percent}}% and the {{rates.ebay_uk.per_order_fixed}} per order comes the {{rates.ebay_uk.payment_percent}}% regulatory operating fee, calculated on the same total. Six sale totals on current rates:

| Sale total | eBay UK fees | You keep | Effective % |
| --- | --- | --- | --- |
| £20 | {{calc:fee:ebay_uk:20}} | {{calc:keep:ebay_uk:20}} | {{calc:pct:ebay_uk:20}} |
| £50 | {{calc:fee:ebay_uk:50}} | {{calc:keep:ebay_uk:50}} | {{calc:pct:ebay_uk:50}} |
| £100 | {{calc:fee:ebay_uk:100}} | {{calc:keep:ebay_uk:100}} | {{calc:pct:ebay_uk:100}} |
| £150 | {{calc:fee:ebay_uk:150}} | {{calc:keep:ebay_uk:150}} | {{calc:pct:ebay_uk:150}} |
| £250 | {{calc:fee:ebay_uk:250}} | {{calc:keep:ebay_uk:250}} | {{calc:pct:ebay_uk:250}} |
| £500 | {{calc:fee:ebay_uk:500}} | {{calc:keep:ebay_uk:500}} | {{calc:pct:ebay_uk:500}} |

Each row is the whole sale total, so a £20 row covers a £15 item with £5 postage the same way it covers a £20 item without. eBay also applies these percentages to VAT collected on the order where VAT applies, and that tax is not modeled here, so a real fee lands slightly higher.

Two more lines from the official page: for a single item that sells above £5,000, the portion above £5,000 is charged at 3% instead of {{rates.ebay_uk.final_value_percent}}%. And Men's and Women's Trainers carry their own rate, 8% plus {{rates.ebay_uk.per_order_fixed}}, when the item sells at £100 or more. The [eBay UK fee calculator](#14) works all of this out for any price.

## FAQ

**Does eBay.co.uk charge fees to private sellers?**
Not if you are based in the UK: no final value fees, no regulatory operating fees, motors excluded. A seller account registered anywhere else pays the structure above.

**How much does eBay take from a £100 sale?**
£0.00 for a UK-based private seller. {{calc:fee:ebay_uk:100}} for a seller registered outside the UK, leaving {{calc:keep:ebay_uk:100}}.

**What is the regulatory operating fee on eBay UK?**
{{rates.ebay_uk.payment_percent}}%, calculated on the same total as the final value fee (item price, postage, taxes). It appears only when the private-seller exemption does not apply.

**How many free listings do I get on eBay UK?**
{{rates.ebay_uk.listing_fee_free_per_month}} each month, then {{rates.ebay_uk.listing_fee}} per listing.

**Is it worth a US seller listing on eBay.co.uk?**
That depends on postage and buyer demand, which this page does not cover. On fees alone the outside-the-UK structure lands close to the US one; the [UK vs US comparison](#60) puts the numbers side by side.

Internal links: eBay UK fees (#51) · eBay UK vs US fees (#60) · eBay UK fee calculator (#14) · how much eBay takes (#9) · eBay UK fees for US sellers (#62)
