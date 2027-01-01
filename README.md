# Instagram Reel Transcript API: Reel to Text From a Link

[![Run on Apify](https://apify.com/actor-badge?actor=serenido/instagram-reels-transcript)](https://apify.com/serenido/instagram-reels-transcript)

Paste Instagram reel links and get what is said in each reel as clean JSON: full transcript with timestamps and detected language, plus owner, caption, views, likes and audio name. No login.

Runs in the cloud on Apify. No servers, no proxy setup, no code to maintain. **[Open it on Apify](https://apify.com/serenido/instagram-reels-transcript)**

**Price:** $12 per 1,000 reels with speech (first 3 minutes included), $0.01 for each extra minute, and a small start fee. No monthly fee. Apify's free plan gives $5 of usage every month, no credit card needed. [Current price](https://apify.com/serenido/instagram-reels-transcript/pricing).

## What you get

- Everything said in the reel as one text, and as short lines with start and end seconds
- The spoken language, detected for every reel
- Reel facts: owner, followers, caption, length, views, likes, comments, audio name
- Any link form works: /reel/, /reels/, /p/ and /tv/

## Quick start: Python

```bash
pip install -U apify-client
```

```python
from apify_client import ApifyClient

client = ApifyClient("YOUR_APIFY_TOKEN")

run = client.actor("serenido/instagram-reels-transcript").call(run_input={
    "reelUrls": [
        "https://www.instagram.com/reel/DeNJLoOksoN/"
    ]
})

for item in client.dataset(run.default_dataset_id).iterate_items():
    print(item)
```

## Quick start: JavaScript (Node.js)

```bash
npm install apify-client
```

```javascript
import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const run = await client.actor("serenido/instagram-reels-transcript").call({
    "reelUrls": [
        "https://www.instagram.com/reel/DeNJLoOksoN/"
    ]
});

const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
```

## Quick start: one HTTP call

Runs the tool and returns the rows in one request. Good for runs under 5 minutes; for bigger runs use the Python or JavaScript example.

```bash
curl -X POST "https://api.apify.com/v2/acts/serenido~instagram-reels-transcript/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"reelUrls": ["https://www.instagram.com/reel/DeNJLoOksoN/"]}'
```

Get your token in [Apify Console > Settings > API & Integrations](https://console.apify.com/settings/integrations).

## Use it from AI apps (MCP)

Any app that supports remote MCP servers (Claude, ChatGPT, Cursor, VS Code and others) can run this tool for you. Add this server URL: `https://mcp.apify.com?tools=serenido/instagram-reels-transcript`. Your Apify account connects on first use. Example config for Cursor:

```json
{
  "mcpServers": {
    "apify": {
      "url": "https://mcp.apify.com?tools=serenido/instagram-reels-transcript"
    }
  }
}
```

## Input example

```json
{
  "reelUrls": [
    "https://www.instagram.com/reel/DeNJLoOksoN/"
  ]
}
```

Also: `language`, when all your reels speak the same one. All options are listed on the [input page](https://apify.com/serenido/instagram-reels-transcript/input-schema).

## Output example (one row)

```json
{
  "status": "ok",
  "url": "https://www.instagram.com/reel/DeNJLoOksoN/",
  "shortCode": "DeNJLoOksoN",
  "ownerUsername": "natgeo",
  "ownerVerified": true,
  "ownerFollowers": 266945205,
  "caption": "The shoebill’s prehistoric appearance makes it unique among living birds, with a look that matches fossils dating back millions of years. Its biology gets stran...",
  "durationSeconds": 105.17,
  "views": 643639,
  "likes": 90699,
  "comments": 394,
  "audioName": "Original audio",
  "audioArtist": "natgeo",
  "originalAudio": true,
  "language": "en",
  "languageProbability": 1,
  "speechSeconds": 105.2,
  "transcript": "Did you know shoebills attack their own siblings? Five surprising facts about the shoebill. They practice sibilicide. Shoobills typically lay two to three eggs...",
  "wordCount": 272,
  "segments": [
    {
      "start": 0,
      "end": 2.92,
      "text": "Did you know shoebills attack their own siblings?"
    },
    {
      "start": 2.92,
      "end": 5.04,
      "text": "Five surprising facts about the shoebill."
    }
  ],
  "billedExtraMinutes": 0,
  "thumbnailUrl": "https://scontent-ord5-1.cdninstagram.com/v/t51.82787-15/838879758_18705328951019133_3744863809398192104_n.jpg...",
  "postId": "4002896025329256973",
  "scrapedAt": "2027-01-01T18:28:09Z"
}
```

Real row from one of our own test runs, with long texts and lists shortened here.

Download as JSON, CSV or Excel, or connect to Make, Zapier or n8n.

## Use cases

- Studying the hooks and scripts of reels that work
- Turning reels into posts, captions or subtitles
- Searching what was said in many videos

## Questions people ask

**How do I get the transcript of an Instagram reel from a link?**

Put the link in `reelUrls` and run it. You get the full text, plus short lines with start and end seconds.

**Does it need my Instagram login?**

No. It reads public reels only.

**Which languages work?**

The spoken language is detected for every reel. You can also set it yourself with `language`.

## For AI agents

- **Use this when:** the user has Instagram reel links and wants what is said in them as text.
- **Tool:** `serenido/instagram-reels-transcript` on Apify, MCP address `https://mcp.apify.com?tools=serenido/instagram-reels-transcript`
- **Smallest input:** see the input example above. All inputs: https://apify.com/serenido/instagram-reels-transcript/input-schema
- **Main output fields:** `url`, `shortCode`, `ownerUsername`, `ownerVerified`, `ownerFollowers`, `caption`, `durationSeconds`, `views`, `likes`, `comments`, `audioName`, `audioArtist`, `originalAudio`, `language`
- **Cost:** $12 per 1,000 reels with speech (first 3 minutes included), $0.01 for each extra minute, and a small start fee. Rows with a problem are free.
- **Needs:** an Apify token. The free plan works.

## More tools by Serenido

- [Audio to Text Transcriber](https://github.com/serenido/audio-to-text-transcriber): audio, video and podcasts to text, with speaker labels and SRT or VTT.
- [Video Compressor and Converter](https://github.com/serenido/video-compressor-converter): compress video to an exact size, convert to MP4, MP3 or GIF, in bulk.
- [Video Frame Extractor](https://github.com/serenido/video-frame-extractor): sharp pictures from any video file, by time, by scene or the best thumbnails.
- [PDF Text Extractor](https://github.com/serenido/pdf-text-extractor): PDF links to text, Markdown, tables and word search with page numbers.

All 25 tools: [github.com/serenido](https://github.com/serenido)

## Support

Found a bug or need a field? Open an issue here or on the [Issues tab on Apify](https://apify.com/serenido/instagram-reels-transcript/issues).

Use it only for public data and follow the website's terms and the laws that apply to you. This project is not affiliated with the websites it reads.
