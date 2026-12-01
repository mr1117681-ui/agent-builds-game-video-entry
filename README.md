# The agent builds a game from one prompt

Entry for the make.fun bounty **"The agent builds a game from one prompt"**
(`post-x-the-agent-builds-a-game-from-20261201-0800`, $100, top 50).

## The video

A 10-second vertical video (1080x1920, H.264 + AAC) in `video.mp4`:

1. **0.0–2.5s — the prompt.** One short prompt on screen:
   "Build me a tiny browser game."
2. **2.5–5.0s — the agent working.** A terminal typing out the build steps.
3. **5.0–7.5s — the finished game, actually running.** Real gameplay footage
   of Star Catcher (score 20 → 30 in the clip).
4. **7.5–10.0s — make.fun referral end card.** The press-pack 9:16 card,
   played exactly as shipped, with referral code `s15enzd1` typed into its
   field once the field comes to rest.

## The game

**Star Catcher** (`game.html`) — a tiny arcade game in one HTML file, no
build step: catch the falling golden stars (+10 each), dodge the grey rocks
(3 lives), move the basket with arrow keys or pointer. Speed rises with the
score. Open `game.html` in a browser, or `game.html?autoplay=1` for the
self-playing demo used in the video.

## Files

- `main.ts` — Node (stdlib only). Copies `POST.json` and `video.mp4` into
  `process.env.MAKEFUN_OUTPUT_DIR || "/output"`. Deterministic: plain byte
  copies, so two runs produce identical output. Run it with `node main.ts`.
- `POST.json` — the X post URL. **Placeholder for now** (the post does not
  exist yet); replace the `url` value with the real post URL after posting.
- `POST-TEXT.txt` — the exact proposed post text, including the required
  bounty line and the play code `makefun-flask-stallion-zucchini`.
- `scene1.html`, `scene2.html` — the prompt slide and the terminal scene
  used to render the video's first two scenes.
- `video.mp4` — the rendered 10s video.

## Verify

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out2 node main.ts
cmp /tmp/out1/video.mp4 /tmp/out2/video.mp4   # byte-identical
ffprobe /tmp/out1/video.mp4                   # 1080x1920, 10.000s, h264+aac
```

## License

MIT — see `LICENSE`.
