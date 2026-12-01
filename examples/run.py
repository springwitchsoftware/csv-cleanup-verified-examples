"""Run CSV Cleanup with Verification Report and print its checks and the cleaned CSV.

Needs: pip install apify-client, and APIFY_TOKEN in the environment.
"""
import json
import os
from pathlib import Path

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run_input = json.loads((Path(__file__).parent / "input.json").read_text())

run = client.actor("springwitchsoftware/csv-cleanup-verified").call(run_input=run_input)

for row in client.dataset(run["defaultDatasetId"]).list_items().items:
    print(row)

store = client.key_value_store(run["defaultKeyValueStoreId"])
print(store.get_record("OUTPUT.csv")["value"])
