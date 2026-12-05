---
page_type: qa
primary_keyword: who pays shipping on mercari
secondary_keywords: [mercari shipping fees for sellers, does the seller pay shipping on mercari, does the buyer pay shipping on mercari, how much is mercari shipping]
config_deps: [rates.mercari.final_value_percent]
batch: 9
description: The buyer pays shipping on Mercari, but Mercari's {{rates.mercari.final_value_percent}}% selling fee is charged on the item price plus that shipping. See what a cheaper label saves.
updated: 2026-12-05
---

# Who Pays Shipping on Mercari?

Intro: The buyer pays shipping, but Mercari's selling fee is calculated on the item price plus that shipping, so shipping matters to you twice: the buyer funds it, and {{rates.mercari.final_value_percent}}% of it lands inside your fee base when a Mercari label is used. That double role is the whole story. *(渲染自 config；费基出自官方 Fees 页 2025-01-06 版)*

## The flow, step by step

1. You list free. 2. The buyer pays the item price plus the shipping label at checkout. 3. Mercari's selling fee ({{rates.mercari.final_value_percent}}%) applies to the item plus the label, and the rest arrives in your balance. There is no separate processing line (it has been folded into the selling fee since January 2025) and no listing fee.

## Why shipping is inside your fee base

Because the label money passes through Mercari's checkout, the percentage reaches into it. A $25 item with an $8 label carries the fee on $33, not $25. Selling with your own shipping arrangement changes that base and also changes your risk: the Mercari label flow is what the rate structure above assumes. *(标签外自寄的费基变化以平台最新公告为准)*

## Worked example (fees on current verified rates)

A $25 item with an $8 Mercari label carries the fee on $33: the fee is {{calc:fee:mercari:25:8}} and the payout is {{calc:keep:mercari:25:8}}. The same $25 with a $4 label carries the fee on $29: {{calc:fee:mercari:25:4}}, keeping {{calc:keep:mercari:25:4}}. Cheaper labels are a real lever on Mercari in a way they are not on Poshmark, where shipping never enters the fee math at all.

## FAQ

**Does the seller ever pay shipping on Mercari?**
Not on the standard flow. The buyer funds the label at checkout. Seller-side shipping costs appear only if you ship on your own arrangement and get it wrong.

**Does the buyer pay shipping on Mercari?**
Yes, on the standard flow the buyer funds the label at checkout, and that label money joins the {{rates.mercari.final_value_percent}}% fee base.

**How much does Mercari shipping cost?**
Label prices vary by weight and service level. The 2026 shipping cost comparison lists Mercari's official label rates service by service.

**Is Mercari's fee charged on shipping?**
Yes. The {{rates.mercari.final_value_percent}}% selling fee applies to item price plus the buyer-paid label under the standard flow. That is Mercari's documented base since the January 2025 fee change.

**How do I keep the fee lower?**
Cheaper labels shrink the fee base. Light items, right-sized packaging, and comparing label options at listing time are the levers.

Internal links: Mercari fee calculator (#4) · how much Mercari takes (#17) · Mercari fees (#54) · does Poshmark charge shipping (#43) · 2026 shipping cost comparison (#26) · fees comparison table (#8)
