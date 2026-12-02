---
name: ltx-video
description: Upscale a video to 1080p, 4K or 8K, or reframe it to another aspect ratio (9:16, 1:1, 4:5, 5:4, 16:9) with generated fill instead of cropping, through the LTX API. Use when the user wants to sharpen old or blurry footage, turn a widescreen clip into a vertical one, or produce one video in several formats.
---

# LTX video: upscale and reframe

Both jobs are paid, asynchronous calls to `https://api.ltx.io`. They need an API key from the LTX Developer Console in the `LTX_API_KEY` environment variable. If it is not set, stop and say so. State the estimated cost and get a yes before submitting.

## Cost (per second of input video)

| Job | Output | Cost |
|---|---|---|
| Upscale | 1080p | $0.08 |
| Upscale | 4K | $0.30 |
| Upscale | 8K | $1.20 |
| Reframe | 720p | $0.10 |
| Reframe | 1080p | $0.20 |

Prices were read from docs.ltx.io/pricing on 2 December 2026. Recheck that page if the date is old.

## Upscale

```bash
curl -sS -X POST https://api.ltx.io/v2/video-upscale \
  -H "Authorization: Bearer $LTX_API_KEY" -H "Content-Type: application/json" \
  -d '{"video_uri": "https://example.com/in.mp4", "resolution": "4k"}'
```

- `resolution`: `1080p`, `4k` or `8k`. Aspect ratio, audio and frame rate are kept. Portrait input gives portrait output.
- Input: HTTPS URL or base64 data URI, at most 200 MB, short side at least 480 px.

## Reframe

```bash
curl -sS -X POST https://api.ltx.io/v2/video-to-video-reframe \
  -H "Authorization: Bearer $LTX_API_KEY" -H "Content-Type: application/json" \
  -d '{"video_uri": "https://example.com/in.mp4", "resolution": "1080x1920", "placement": {"anchor": "top"}}'
```

- `resolution`: `720x720`, `1080x1080` (1:1); `720x900`, `1080x1350` (4:5); `900x720`, `1350x1080` (5:4); `720x1280`, `1080x1920` (9:16); `1280x720`, `1920x1080` (16:9).
- `placement` is optional. Anchors: `center` (default), `top`, `bottom`, `left`, `right`, `top_left`, `top_right`, `bottom_left`, `bottom_right`. Or a rectangle in fractions of the frame, such as `{"x": 0, "y": 0.35, "width": 1}`.
- Input: at most 60 seconds and 1800 frames, each side 64 to 4096 px. The whole source is kept and never stretched; the model generates the rest.

## Waiting for the result

Each call returns `202` with an `id`. Poll the same path with the id until `status` is `completed` or `failed`, at least 5 seconds apart:

```bash
curl -sS https://api.ltx.io/v2/video-upscale/$ID -H "Authorization: Bearer $LTX_API_KEY"
```

- On `completed`, download `result.video_url` straight away: the link expires after one hour and the job record after about 24 hours.
- On `failed`, report `error.message`. `content_filtered_error` means the content policy blocked it; `insufficient_funds_error` means the account needs credit.
- To avoid paying twice on a retry, send an `Idempotency-Key` header with a unique value per job.

Tested: both endpoints were reached and returned the documented authentication error without a key. No paid job has been run, so the full submit, poll and download loop is unverified.

Full reference: docs.ltx.io (append `.md` to any page for plain text).
