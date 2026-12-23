<p align="center"><a href="https://tikiapi.com/models/seedream-5-5"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.webp"><img src="assets/banner-light.webp" alt="Seedream 5.5 and 5.0 API on TikiAPI: 5.5, 5.0 Pro and 5.0 Flash" width="100%"></picture></a></p>

<h1 align="center">Seedream 5.5 and 5.0 API</h1>

<p align="center"><b>Seedream 5.5 costs $0.03 for a 2K image on TikiAPI: 1,000 images are $30.</b><br>Working examples in Python and Node.js: a picture from text, your product placed into another photo, and one idea in four shapes at once.</p>

<p align="center">
<a href="https://tikiapi.com/dashboard/keys"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/button-key-dark.webp"><img src="assets/button-key-light.webp" alt="Get an API key" width="188"></picture></a>
<a href="https://tikiapi.com/docs"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/button-docs-dark.webp"><img src="assets/button-docs-light.webp" alt="Read the docs" width="188"></picture></a>
<a href="https://tikiapi.com/create"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/button-create-dark.webp"><img src="assets/button-create-light.webp" alt="Try it in the browser" width="188"></picture></a>
</p>

## Price

**Seedream 5.5** (`seedream-5.5`)

| | 1,000 images | Rate |
| --- | --- | --- |
| **2K** | **$30** | $0.03 / image |

**Seedream 5.0 Pro** (`seedream-5.0-pro`)

| | 1,000 images | Price at ByteDance | You save | Rate |
| --- | --- | --- | --- | --- |
| **1K** | **$32** | $45 | 29% | $0.032 / image |
| **2K** | **$64** | $90 | 29% | $0.064 / image |

ByteDance's price: [BytePlus ModelArk: model pricing](https://docs.byteplus.com/en/docs/ModelArk/model-pricing), checked Nov 15, 2026. Dola Seedream 5.0 Pro, plus $0.003 for each input image after the first.

**Seedream 5.0 Flash** (`seedream-5.0-flash`)

| | 1,000 images | Price at ByteDance | You save | Rate |
| --- | --- | --- | --- | --- |
| **1K** | **$21** | $18 | — | $0.021 / image |
| **2K** | **$21** | $18 | — | $0.021 / image |

ByteDance's price: [BytePlus ModelArk: model pricing](https://docs.byteplus.com/en/docs/ModelArk/model-pricing), checked Nov 15, 2026. Dola Seedream 5.0 Flash.

<p align="center"><a href="https://tikiapi.com/models/seedream-5-5"><img src="https://tikiapi.com/card/seedream-5-5.png" alt="Seedream 5.5 price on TikiAPI right now" width="560"></a><br><sub>This card is drawn from the live catalog: it always shows today's price.</sub></p>

No subscription, and the balance never expires. $5 unlocks every model.

## Quick start

**1. Get a key.** [Create an account](https://tikiapi.com/login) and [make a key](https://tikiapi.com/dashboard/keys). A test key (`tk_test_…`) is free and returns sample results, so you can build everything before you spend anything.

**2. Run an example.**

```bash
git clone https://github.com/tikiapi/seedream-api
cd seedream-api
export TIKIAPI_KEY=tk_live_...

# Python 3.9 or newer
pip install -r requirements.txt
python examples/python/text_to_image.py

# or Node.js 18 or newer, nothing to install
node examples/node/text_to_image.mjs
```

Each example asks for the exact price first, places the order, waits for it and saves the file next to you.

<details>
<summary><b>One request with plain cURL</b></summary>

```bash
curl https://api.tikiapi.com/v1/generations \
  -H "Authorization: Bearer $TIKIAPI_KEY" \
  -H "Content-Type: application/json" \
  -H "Prefer: wait=60" \
  -d '{
    "model": "seedream-5.5",
    "prompt": "A golden tiki statue in sunglasses on a beach at sunset, studio quality",
    "aspect_ratio": "1:1",
    "resolution": "2K"
  }'
```

</details>

## Examples

| Example | Code | One run |
| --- | --- | --- |
| **Text to image**<br>A poster with a headline | [Python](examples/python/text_to_image.py) · [Node.js](examples/node/text_to_image.mjs) | $0.03 |
| **Edit with references**<br>Your product placed into another photo | [Python](examples/python/edit_photo.py) · [Node.js](examples/node/edit_photo.mjs) | $0.03 |
| **Batch of drafts**<br>One idea in four shapes with the low-cost Flash, one call | [Python](examples/python/batch.py) · [Node.js](examples/node/batch.mjs) | $0.084 |
| **Webhook**<br>A signed call to your server when an order is ready | [Python](examples/python/webhook.py) · [Node.js](examples/node/webhook.mjs) | Free |
| **Client**<br>Price, order, wait, save: one small file to copy into your project | [Python](examples/python/tikiapi.py) · [Node.js](examples/node/tikiapi.mjs) | |

**Text to image**

> A vintage travel poster of a tropical bay seen from a hotel balcony, the headline reads SLOW DOWN, flat colours, soft paper texture

<table><tr><td align="center"><img src="assets/seedream-poster.webp" alt="The result" width="300"><br><sub>What came back</sub></td></tr></table>

**Edit with references**

> Place the bottle from the first image on the counter of the beach bar from the second image. Keep the label and its text exactly as they are. Close shot, warm light from the string lights, the sea out of focus behind, an ad photo

<table><tr><td align="center"><img src="assets/inputs/bottle.jpg" alt="Input image 1" width="260"><br><sub>First image</sub></td><td align="center"><img src="assets/inputs/beach-bar-night.jpg" alt="Input image 2" width="260"><br><sub>Second image</sub></td><td align="center"><img src="assets/seedream-edit.webp" alt="The result" width="300"><br><sub>What came back</sub></td></tr></table>

## What you can send

| Field | Type | Required | Value |
| --- | --- | --- | --- |
| `model` | string | Yes | seedream-5.5 |
| `prompt` | string | Yes | What the picture shows. Up to 4,000 characters. |
| `resolution` | string | No | 2K |
| `aspect_ratio` | string | No | One of 1:1, 3:4, 4:3, 16:9, 9:16, 2:3, 3:2, 21:9. Without it the picture is square. |
| `images` | string[] | No | Up to 10 reference images as public https links (PNG, JPEG or WebP, up to 20 MB). |

**Sizes:** 2K · **Aspect ratios:** 1:1, 3:4, 4:3, 16:9, 9:16, 2:3, 3:2, 21:9 · **Reference images:** Up to 10 · **Result files:** Kept for 30 days

<details>
<summary><b>Seedream 5.0 Pro</b>: <code>seedream-5.0-pro</code></summary>

| Field | Type | Required | Value |
| --- | --- | --- | --- |
| `model` | string | Yes | seedream-5.0-pro |
| `prompt` | string | Yes | What the picture shows. Up to 4,000 characters. |
| `resolution` | string | No | 1K, 2K |
| `aspect_ratio` | string | No | One of 1:1, 4:3, 3:4, 16:9, 9:16, 3:2, 2:3, 21:9. Without it the picture is square. |
| `images` | string[] | No | Up to 8 reference images as public https links (PNG, JPEG or WebP, up to 20 MB). |

**Sizes:** 1K and 2K · **Aspect ratios:** 1:1, 4:3, 3:4, 16:9, 9:16, 3:2, 2:3, 21:9 · **Reference images:** Up to 8 · **Result files:** Kept for 30 days

</details>

<details>
<summary><b>Seedream 5.0 Flash</b>: <code>seedream-5.0-flash</code></summary>

| Field | Type | Required | Value |
| --- | --- | --- | --- |
| `model` | string | Yes | seedream-5.0-flash |
| `prompt` | string | Yes | What the picture shows. Up to 4,000 characters. |
| `resolution` | string | No | 1K, 2K |
| `aspect_ratio` | string | No | One of 1:1, 4:3, 3:4, 16:9, 9:16, 3:2, 2:3, 21:9. Without it the picture is square. |
| `images` | string[] | No | Up to 10 reference images as public https links (PNG, JPEG or WebP, up to 20 MB). |

**Sizes:** 1K and 2K · **Aspect ratios:** 1:1, 4:3, 3:4, 16:9, 9:16, 3:2, 2:3, 21:9 · **Reference images:** Up to 10 · **Result files:** Kept for 30 days

</details>

Model id: `seedream-5.5`, `seedream-5.0-pro`, `seedream-5.0-flash`. `POST /v1/generations/estimate` takes the same fields and answers with the price, without placing the order. The whole API is in the [OpenAPI file](https://tikiapi.com/openapi.json).

## Use it from Claude Code, Codex or Cursor

Connect the MCP server once and ask in plain words. You sign in in the browser, so there is no key to copy.

```bash
# Claude Code: then run /mcp and sign in
claude mcp add --transport http tikiapi https://mcp.tikiapi.com/mcp

# Codex
codex mcp add tikiapi --url https://mcp.tikiapi.com/mcp
codex mcp login tikiapi
```

Cursor: add this to `~/.cursor/mcp.json`.

```json
{ "mcpServers": { "tikiapi": { "url": "https://mcp.tikiapi.com/mcp" } } }
```

Then ask:

> Put this bottle on this beach bar with Seedream 5.5, 16:9. Show me the price first.

## Errors worth handling

Every error has the same shape: `{ "error": { "code", "message", "retryable", "request_id" } }`. Branch on `code`.

| Code | What to do |
| --- | --- |
| `insufficient_balance` | The balance doesn't cover the order. `top_up_url` in the error leads to the top-up page |
| `rate_limited`, `too_many_concurrent_jobs` | Wait for the seconds in `Retry-After`, or send `queue: true` to let the order wait its turn |
| `invalid_parameter` | `path` names the field and `hint` says what is expected |
| `content_refused`, `input_refused` | The model refused the prompt or a file. Change it before you send it again |
| `bad_input_file` | The link must be public and lead straight to the file |
| `provider_busy`, `timed_out` | Send the order again in a few minutes |

[All error codes](https://tikiapi.com/docs/errors)

## Questions

**What sizes does Seedream 5.5 make?**<br>
2K. You pick the size in the request and pay the price of that size.

**Can I give Seedream 5.5 my own files?**<br>
Yes. One request takes up to 10 images.

## The same key works for

<p align="center">
<a href="https://github.com/tikiapi/seedance-2.6-api"><img src="assets/more/seedance-2.6-api.webp" alt="Seedance 2.6 API" width="132"></a>
<a href="https://github.com/tikiapi/wan-3.0-api"><img src="assets/more/wan-3.0-api.webp" alt="Wan 3.0 API" width="132"></a>
<a href="https://github.com/tikiapi/kling-4.5-api"><img src="assets/more/kling-4.5-api.webp" alt="Kling 4.5 API" width="132"></a>
<a href="https://github.com/tikiapi/nano-banana-3-api"><img src="assets/more/nano-banana-3-api.webp" alt="Nano Banana 3 API" width="132"></a>
<a href="https://github.com/tikiapi/gemini-omni-api"><img src="assets/more/gemini-omni-api.webp" alt="Gemini Omni 1.2 Flash API" width="132"></a>
<a href="https://github.com/tikiapi/magi-2-api"><img src="assets/more/magi-2-api.webp" alt="MAGI-2 API" width="132"></a>
<a href="https://github.com/tikiapi/happywan-api"><img src="assets/more/happywan-api.webp" alt="HappyWan API" width="132"></a>
<a href="https://github.com/tikiapi/muse-api"><img src="assets/more/muse-api.webp" alt="Muse Video 2 and Muse Image 2 API" width="132"></a>
<a href="https://github.com/tikiapi/gpt-image-api"><img src="assets/more/gpt-image-api.webp" alt="GPT Image 2.6 API" width="132"></a>
<a href="https://github.com/tikiapi/suno-api"><img src="assets/more/suno-api.webp" alt="Suno V6 API" width="132"></a>
<a href="https://github.com/tikiapi/audio-api"><img src="assets/more/audio-api.webp" alt="Fish Audio, ElevenLabs and Whisper API" width="132"></a>
<a href="https://github.com/tikiapi/llm-api"><img src="assets/more/llm-api.webp" alt="Claude, GPT, Gemini, Kimi, GLM and Grok API" width="132"></a>
</p>

[All models and prices](https://tikiapi.com/models) · [Docs](https://tikiapi.com/docs) · [Skills for AI agents](https://github.com/tikiapi/skills) · [Status](https://status.tikiapi.com) · [support@tikiapi.com](mailto:support@tikiapi.com)

<sub>The code is under the [MIT licence](LICENSE). The models belong to their makers, and so do their names. TikiAPI is an independent service, not affiliated with ByteDance. The golden Tiki was drawn with Nano Banana 3 on TikiAPI.</sub>
