// Run CSV Cleanup with Verification Report and print its checks and the cleaned CSV.
// Needs: npm install apify-client, and APIFY_TOKEN in the environment.
import { readFileSync } from 'node:fs';
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const input = JSON.parse(readFileSync(new URL('./input.json', import.meta.url), 'utf8'));

const run = await client.actor('springwitchsoftware/csv-cleanup-verified').call(input);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);

const record = await client.keyValueStore(run.defaultKeyValueStoreId).getRecord('OUTPUT.csv');
console.log(record.value);
