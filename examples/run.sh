#!/bin/sh
# Runs the tool and prints the dataset rows (the four checks).
# Needs APIFY_TOKEN in the environment.
curl -s -X POST \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  --data @"$(dirname "$0")/input.json" \
  "https://api.apify.com/v2/acts/springwitchsoftware~csv-cleanup-verified/run-sync-get-dataset-items"
