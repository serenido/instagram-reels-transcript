import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("serenido/instagram-reels-transcript").call(run_input={
    "reelUrls": [
        "https://www.instagram.com/reel/DeNJLoOksoN/"
    ]
})

for item in client.dataset(run.default_dataset_id).iterate_items():
    print(item)
