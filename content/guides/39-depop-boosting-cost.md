---
page_type: qa
primary_keyword: depop boosting cost
secondary_keywords: [how much does depop boosting cost, does boosting cost money on depop, depop promote listing fee, depop boosting fee]
config_deps: [rates.depop.payment_percent, rates.depop.payment_fixed, rates.depop.boosting_percent]
batch: 9
title: What Does Depop Boosting Cost? {{rates.depop.boosting_percent}}% on Top of the Normal Fee
description: Boosting a Depop listing adds a {{rates.depop.boosting_percent}}% fee on sales it brings, on top of the usual {{rates.depop.payment_percent}}% + {{rates.depop.payment_fixed}} payment processing. See the full cost on a $40 sale.
updated: 2026-11-26
---

# What Does Depop Boosting Cost?

Intro: Boosting is Depop's optional paid placement. You pay an extra {{rates.depop.boosting_percent}}% fee on sales that come from a boosted listing. It sits on top of the regular Depop Payments line of {{rates.depop.payment_percent}}% plus {{rates.depop.payment_fixed}}, and you choose it per item.

## The full cost when a boosted item sells

A boosted $40 sale carries two lines instead of one:

- Depop Payments: {{rates.depop.payment_percent}}% + {{rates.depop.payment_fixed}} = {{calc:fee:depop:40}}
- Boosting: {{rates.depop.boosting_percent}}% of the sale = {{calc:boost:depop:40}}

Together that is {{calc:boosted:depop:40}} of a $40 sale, against {{calc:fee:depop:40}} unboosted. The boost more than triples what Depop takes on that item.

## Boosted cost at four price points

| Sale price | Payments | Boost ({{rates.depop.boosting_percent}}%) | Total if boosted | Total if not boosted |
| --- | --- | --- | --- | --- |
| $15 | {{calc:fee:depop:15}} | {{calc:boost:depop:15}} | {{calc:boosted:depop:15}} | {{calc:fee:depop:15}} |
| $40 | {{calc:fee:depop:40}} | {{calc:boost:depop:40}} | {{calc:boosted:depop:40}} | {{calc:fee:depop:40}} |
| $80 | {{calc:fee:depop:80}} | {{calc:boost:depop:80}} | {{calc:boosted:depop:80}} | {{calc:fee:depop:80}} |
| $150 | {{calc:fee:depop:150}} | {{calc:boost:depop:150}} | {{calc:boosted:depop:150}} | {{calc:fee:depop:150}} |

## When the 12% pays for itself

Boosting only pays for itself if it leads to a sale that would not have happened otherwise. That is most likely on an item that is priced right and has clear photos. On an overpriced item a boost shows the price to more people and still makes no sale, so check the price against recently sold items first.

## The free moves first

Before paying {{rates.depop.boosting_percent}}%, do what costs nothing: retake the first photo, write the brand and size where search can find them, and compare your price with sold listings. Boost what still has no traction after that.

## FAQ

**Is Depop Boosting a subscription?**
No. You choose which listings to boost and can stop boosting at any time. The {{rates.depop.boosting_percent}}% applies to sales of boosted items.

**How much is Boosting on Depop?**
{{rates.depop.boosting_percent}}% of the sale price of a boosted listing, charged only when it sells. The table above shows the dollar cost next to the regular payment line.

**Is Boosting worth it on Depop?**
Only when the exposure brings a sale that would not have happened anyway. The "When the 12% pays for itself" section above is the short checklist: priced right, clear photos, no traction after the free fixes.

**Does Boosting change the selling fee?**
No. Depop still charges US sellers no selling commission. Boosting is an additional promotional fee, separate from the payment processing line.

**Do I pay for a boost if the item does not sell?**
No. The fee is charged on the sale, not on the listing.

**How much does Depop take on a boosted sale?**
Payment processing of {{rates.depop.payment_percent}}% + {{rates.depop.payment_fixed}} plus {{rates.depop.boosting_percent}}% of the sale. On a $40 sale that is {{calc:boosted:depop:40}} in total.

Internal links: Depop fee calculator (#6) · how much Depop takes (#28) · Depop UK fee calculator (#58) · Depop Australia fee calculator (#59) · eBay vs Depop fees (#33) · Etsy vs Depop fees (#37)
