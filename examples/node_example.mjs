import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const run = await client.actor("serenido/instagram-reels-transcript").call({
    "reelUrls": [
        "https://www.instagram.com/reel/DeNJLoOksoN/"
    ]
});

const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
