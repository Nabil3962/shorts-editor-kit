# Editing rules for Claude Code

You are the editor. The user drops a video into `input/` and describes the style they want. You produce a finished vertical short (1080x1920) in `output/`.

## Workflow

1. Find the video in `input/`. Run `ffprobe` to get its duration and resolution.
2. Transcribe: `python scripts/transcribe.py input/<file>`. This writes `output/<name>.words.json` with word-level timestamps.
3. Read the transcript. Decide the best 30 to 90 second section unless the user wants the full video. Cut dead air, filler words and long pauses.
4. Build `output/<name>.props.json` matching the `ShortProps` type in `src/types.ts`:
   - `words`: transcript words, with timestamps shifted to match the cut timeline
   - `cuts`: list of source ranges to keep, each with a `zoom` of 1.0 or 1.15 alternating, so every cut feels like a punch-in
   - `broll`: 2 to 5 short clips (1.5 to 3 seconds) placed on strong nouns or topic changes
   - `captionStyle`: bold, uppercase, 2 to 3 words per line, active word highlighted
5. Fetch b-roll with `node scripts/fetch_broll.mjs "<query>" 2`. Copy the clips you use into `public/` or reference them through `staticFile`.
6. Render: `node scripts/render.mjs <name>`. Check the output with `ffprobe` and report the path.

## Style defaults

- Vertical 1080x1920, 30 fps
- Captions in the center, thick black stroke, one highlighted word at a time
- Cut every 2 to 4 seconds, alternate zoom levels
- B-roll never covers the face for more than 3 seconds
- Keep the original audio. Do not add music unless the user supplies a track

## Rules

- Only use free sources with clear licenses (Pexels, Pixabay). Record the credit for every clip in `output/<name>.credits.txt`.
- Never overwrite files in `input/`.
- If transcription language is not English, keep the words as spoken and pick a font that supports the script.
- Ask the user only when the style is unclear. Otherwise make a decision and show the result.
- Iterate on feedback by editing the props file and re-rendering, not by rewriting the components.
