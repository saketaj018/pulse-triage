# Pulse Triage

Find the first sustained latency spike across three connected services.

[Open interactive demo](https://saketaj018.github.io/pulse-triage/) · [Source](core.js) · [Tests](test.js)

## Try it

Switch from **Database slowdown** to **Isolated spikes** and compare the decision and chart. Adjust the threshold to explore sensitivity. Export the results as JSON to inspect the underlying series.

## How it works

Fit a robust baseline to the first 60 minutes of each service’s p95 latency. The upper limit is the median plus the sensitivity multiplier times the scaled median absolute deviation (1.4826 × MAD, with a 1 ms floor). Require three consecutive breaches to filter isolated spikes. The first affected service is a lead for investigation. Confirm causality with traces and deployment logs.

## Run locally

Open `index.html` in a browser. Run `node --test test.js` with Node 20 or later. No packages, API keys or external services are needed.

## Scope

All data is deterministic and synthetic. Results illustrate the method and do not measure production performance. GitHub Pages serves the static files from the main branch.
