# CSV Cleanup with Verification Report: examples

Runnable examples for [CSV Cleanup with Verification Report](https://apify.com/springwitchsoftware/csv-cleanup-verified), a data tool on the Apify Store by Spring Witch Software LLC.

It cleans a CSV you supply to rules you set: it trims whitespace, rewrites the date columns you name as YYYY-MM-DD, removes rows that repeat the key columns you name, and writes clean UTF-8. Every completed run writes a verification report.

## What you get back

| Output | What it holds |
|---|---|
| `OUTPUT.csv` | The cleaned CSV, UTF-8, header first (key-value store). |
| `CHANGES` | One entry per change to a value or a row: the record number, the action and the reason (key-value store). |
| `REPORT` | The four checks, each PASSED or FAILED with its evidence, and the input encoding (key-value store). |
| Dataset | The same four checks, one row each. |

The four checks: the rows in equal the rows out plus the rows removed; no duplicate keys remain; no date in the date columns you name is left in any format other than YYYY-MM-DD; the output is valid UTF-8.

## Before you start

You need an Apify account and your own API token, set as an environment variable:

```
export APIFY_TOKEN=<your token>
```

Never put a token in a file you commit.

## Run it

- **Apify API (curl):** [`examples/run.sh`](examples/run.sh)
- **Python:** [`examples/run.py`](examples/run.py) (`pip install apify-client`)
- **JavaScript:** [`examples/run.mjs`](examples/run.mjs) (`npm install apify-client`)
- **An AI agent through the Apify MCP server:** [`examples/mcp.json`](examples/mcp.json)

All four send the same small input: three rows, one repeated key, dates in day/month/year form.

## Price

See the tool's [Apify page](https://apify.com/springwitchsoftware/csv-cleanup-verified) for the current price.

## Questions

Use the Issues tab on the tool's [Apify page](https://apify.com/springwitchsoftware/csv-cleanup-verified/issues).

Supply only data you have the right to process. The examples in this repository are MIT licensed; the tool itself is not part of this repository.
