---
title: "Production personalisation engine"
summary: "I designed and deployed a recommendation system that used subscription history and pricing guardrails to tailor offers."
meta: "Zain · Production machine learning"
featured: 1
figure:
  src: /assets/personalisation-flow.svg
  alt: "Subscription history feeds collaborative filtering and pricing guardrails before offers reach the upselling API."
  caption: "Conceptual flow · Zain personalisation engine"
  width: 450
  height: 174
  style: case-figure
---

## Problem

The subscription upselling service needed to recommend offers while respecting the pricing constraints of the product catalogue.

## Approach

I designed and deployed a recommendation system that used subscription history to personalise eligible offers. Collaborative filtering supplied candidate recommendations, and pricing guardrails governed which offers reached the upselling API.

## Engineering trade-off

The guardrails make offer eligibility explicit. That lets the model provide a ranking while product rules decide what can be surfaced.
