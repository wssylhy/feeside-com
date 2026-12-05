---
page_type: qa
primary_keyword: mercari fees
secondary_keywords: [mercari fees for sellers, mercari seller fees, mercari selling fees, mercari fees chart, what does mercari charge, mercari fee calculator]
config_deps: [rates.mercari.final_value_percent]
batch: 11
title: Mercari Fees (2026): The Complete Seller Fee Chart
description: Mercari's selling fee is a flat {{rates.mercari.final_value_percent}}% of what the buyer pays, shipping label included. No listing fee, no separate payment fee. See six worked prices.
updated: 2026-12-05
---

# Mercari Fees: The Complete Seller Fee Chart

Intro: Mercari charges sellers a single fee, {{rates.mercari.final_value_percent}}% of what the buyer pays. When the sale uses a Mercari shipping label, the label money the buyer pays is part of that base, so shipping rides inside the fee. There is no listing fee, and payment processing has been folded into the selling fee since January 2025, which is why fee pages that still quote a separate Mercari payment fee are out of date.

## Mercari fees at a glance

| Fee | What sellers pay |
| --- | --- |
| Selling fee | {{rates.mercari.final_value_percent}}% of the buyer's total |
| Fee base | the item price, plus the label when a Mercari label is used |
| Payment processing | none charged separately (inside the selling fee since January 2025) |
| Listing fee | free |
| Shipping | the buyer funds the label at checkout |

## The fee at six item prices

The labels below are example amounts a buyer might pay at checkout, since label prices depend on weight and service level. The fee is {{rates.mercari.final_value_percent}}% of the item price plus the label, so the same item costs less to sell with a cheaper label.

| Item price | Buyer-paid label | Mercari fee | You keep |
| --- | --- | --- | --- |
| $12 | $5 | {{calc:fee:mercari:12:5}} | {{calc:keep:mercari:12:5}} |
| $20 | $7 | {{calc:fee:mercari:20:7}} | {{calc:keep:mercari:20:7}} |
| $25 | $8 | {{calc:fee:mercari:25:8}} | {{calc:keep:mercari:25:8}} |
| $40 | $9 | {{calc:fee:mercari:40:9}} | {{calc:keep:mercari:40:9}} |
| $60 | $12 | {{calc:fee:mercari:60:12}} | {{calc:keep:mercari:60:12}} |
| $100 | $15 | {{calc:fee:mercari:100:15}} | {{calc:keep:mercari:100:15}} |

## What counts toward the fee

The buyer's total. A $25 item with an $8 Mercari label carries the fee on $33, so the fee comes to {{calc:fee:mercari:25:8}}. On Poshmark the same $25 carries the fee on $25, because Poshmark takes shipping out of the equation entirely. That difference is the main reason Mercari and Poshmark fee comparisons come out differently than sellers expect.

## Three things that surprise sellers

1. Shipping is inside the fee base. The percentage reaches into the label money, so cheaper labels shrink the fee: the same $25 item with a $4 label costs {{calc:fee:mercari:25:4}} instead of {{calc:fee:mercari:25:8}}.
2. There is no separate payment processing line. Since January 2025 it is part of the {{rates.mercari.final_value_percent}}% selling fee, and listing is free.
3. One flat {{rates.mercari.final_value_percent}}% applies from the smallest sale to the largest, with no low-price step and no threshold at which the rate changes.

## FAQ

**What are Mercari's fees for sellers?**
One selling fee of {{rates.mercari.final_value_percent}}% on what the buyer pays, buyer-paid label included. No listing fee and no separate payment processing fee.

**Does Mercari charge a listing fee?**
No. Listing is free, and the {{rates.mercari.final_value_percent}}% fee applies only when an item sells.

**Is there a Mercari fee calculator?**
Yes. The calculator on this page works out the fee and the payout for any price and label combination you type.

**Does the seller pay shipping on Mercari?**
Not on the standard flow. The buyer funds the Mercari label at checkout, and that money joins the fee base rather than escaping it.

**Why is my Mercari fee higher than {{rates.mercari.final_value_percent}}% of the item price?**
Because the percentage applies to the buyer's total, which includes the label. A $25 item with an $8 label carries the fee on $33: {{calc:fee:mercari:25:8}}.

Internal links: Mercari fee calculator (#4) · how much Mercari takes (#17) · who pays shipping on Mercari (#44) · Poshmark vs Mercari fees (#10) · 2026 shipping cost comparison (#26)
