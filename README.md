# CreditBridge

CreditBridge is a hackathon MVP for exchange credit-transfer recommendations and reusable institutional knowledge. It demonstrates a two-sided workflow:

- universities ingest subject outlines and review suggested equivalencies
- students search for likely overseas equivalents
- the product generates an approval-ready comparison pack with risks, missing information, and prior approval evidence surfaced

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Demo path

1. Open `/student`.
2. Search from `UTS Machine Learning / Pattern Recognition`.
3. Review the ranked host subjects.
4. Open the NTU match detail.
5. Generate the approval pack.

The demo uses deterministic local data first. Convex and OpenAI integration points are included so the static MVP can be upgraded without changing the product flow.
