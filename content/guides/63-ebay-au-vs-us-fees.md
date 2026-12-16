---
page_type: compare
primary_keyword: ebay fees australia vs us
secondary_keywords: [ebay australia vs ebay us fees, is ebay cheaper in australia, ebay com au selling fees, ebay free selling australia]
config_deps: [rates.ebay.final_value_percent, rates.ebay.per_order_fixed, rates.ebay.per_order_fixed_under_10, rates.ebay.listing_fee, rates-regional.ebay_au.final_value_percent, rates-regional.ebay_au.per_order_fixed, rates-regional.ebay_au.listing_fee, rates-regional.ebay_au.listing_fee_free_per_month]
batch: 15
platforms: [ebay]
title: eBay Australia vs US Fees: The $25,000 Free Line Changes Everything (2026)
description: eBay.com takes {{rates.ebay.final_value_percent}}% plus a per-order fee from every seller. eBay.com.au charges Australia-based non-Pro sellers nothing until their trailing sales pass $25,000. Both structures compared.
updated: 2026-12-17
---

# eBay Australia vs US Fees: The $25,000 Free Line Changes Everything

On ebay.com, every seller pays {{rates.ebay.final_value_percent}}% of the sale plus {{rates.ebay.per_order_fixed}} per order ({{rates.ebay.per_order_fixed_under_10}} on orders of $10 or less). On eBay.com.au, Australia-based sellers without a Pro plan pay no transaction fees at all until their rolling 12-month sales pass A$25,000. Both sites give 250 free listings a month. *(渲染自 config；AU 结构出自官方页 2026-10-09 更新版，采集 2026-12-03，[核] 2026-12-14)*

The AU figures come from [eBay.com.au's selling fees page](https://www.ebay.com.au/help/selling/fees-credits-implications/selling-fees?id=4822), captured 2026-12-03 and cross-checked by hand on 2026-12-14 (the page states "Last updated: 9 October 2026"). The US figures come from the same config that drives the [eBay fee calculator](#2).

## The two structures, line by line

| Fee line | eBay US (ebay.com) | eBay AU, under the $25,000 line (non-Pro) | eBay AU, above the line |
| --- | --- | --- | --- |
| Final value fee | {{rates.ebay.final_value_percent}}% of the sale total | none | {{rates.ebay_au.final_value_percent}}% of the total (GST included) |
| Per-order fee | {{rates.ebay.per_order_fixed}}, or {{rates.ebay.per_order_fixed_under_10}} on orders of $10 or less | none | {{rates.ebay_au.per_order_fixed}} per order |
| Percentage covers | item price, buyer-paid shipping, sales tax | n/a, there is no percentage | item price, postage, applicable taxes |
| Listing fees | {{rates.ebay.listing_fee}} after 250 free per month | 250,000 free listings per month, then $1 each | same |
| Big-item tier | 2.35% on the portion above $7,500 in most categories | n/a under the line | stated on the official page's fee table |

## What the AU free line requires

Free selling on eBay.com.au is not unconditional. Australia-based non-Pro sellers inside the threshold generally have to ship with the prepaid label eBay provides or a label bought on eBay, and fees still apply to optional listing upgrades and to deliveries outside Australia. Sellers registered outside Australia pay the transaction fee structure regardless of the threshold.

## When the two structures actually match

Once an AU seller crosses $25,000 in trailing sales, the transaction fee (13.4% of the sale including GST, plus A$0.30 per order on most categories) lands close to what a US seller pays on the same size sale — 13.6% plus a slightly higher per-order fee. Below the line, the AU seller keeps everything. Above it, compare category by category: eBay's AU fee table carries its own big-item and NFT tiers on the official page.

## FAQ

**Does eBay Australia charge selling fees?**
Not for Australia-based non-Pro sellers whose trailing 12-month sales are $25,000 or less. Transaction fees start once the threshold is crossed, for overseas-registered sellers, or on overseas deliveries.

**Is eBay cheaper in Australia than the US?**
For a seller inside the free band, yes: A$0.00 on a sale that would cost a US seller {{calc:fee:ebay:200}} in fees at $200. Once the threshold is crossed, the two structures are close.

**Why does the AU per-order fee say "including GST"?**
eBay.com.au quotes its transaction fees with GST included in the quoted rate. The US rate carries no such line because US sales tax is added at checkout instead of being built into the fee.

Internal links: eBay fee calculator (#2) · eBay Australia fee calculator (#15) · eBay fees Australia guide (#52) · fees comparison table (#8) · eBay fees by category (#48)
