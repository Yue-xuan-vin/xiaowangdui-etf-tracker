# Xiaowangdui — Public ETF Share-Flow Tracker (WeChat Mini Program)

A WeChat mini program that lets retail investors query **publicly disclosed** broad-based ETF share subscription/redemption data from the Shanghai and Shenzhen stock exchanges.

## What it does

- Tracks daily share changes of 6 core broad-based ETFs (SSE 50, CSI 300, CSI 500, CSI 1000, ChiNext, STAR 50) using exchange-disclosed share counts × closing price.
- Shows the single-day net subscription/redemption amount per fund and in aggregate, with the disclosure date clearly labeled (exchange data is T+1).
- Data only: no investment advice, no trading, no personal data collection. Every figure is sourced from official exchange disclosures.

## Stack

- WeChat Mini Program (WXML/WXSS/JS), phone-first UI
- WeChat Cloud Development: cloud database (`overview` collection) + `getOverview` cloud function
- A Python pipeline computes the daily payload from exchange disclosure files and writes it to the cloud database

## Layout

- `pages/overview/` — overview page (hero amount, per-fund rows, disclosure date, disclaimer)
- `cloudfunctions/getOverview/` — returns the latest payload from the `overview` collection
- `app.js` — cloud init (set your own env ID)

## Run it yourself

1. Import this folder in WeChat DevTools with your own AppID.
2. Enable Cloud Development, create an `overview` collection, and import a payload document.
3. Deploy `cloudfunctions/getOverview` (cloud-side dependency install).
4. Preview on device.

## About the builder

Built by Wang Liu (越暄), an independent builder in China making AI-assisted tools for retail investors: market-data mini programs, an AI content pipeline on Douyin (500+ published videos), and agent-driven market research workflows (daily briefs, intraday monitoring, backtested screening research). Currently integrating Grok for real-time X signal research — tracking AI supply-chain commentary and market-moving posts as they happen.
