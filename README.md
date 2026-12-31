# shorts-editor-kit

Turn podcast clips and conversation videos into punchy vertical shorts with animated captions, zoom cuts and free stock b-roll. You describe the style, Claude Code does the editing.

## What it does

- Word-level auto transcription with Whisper, runs locally and free
- Animated captions with a highlighted active word
- Cuts with alternating punch-in zooms
- Free b-roll from Pexels placed on key moments
- Renders with Remotion to a 1080x1920 MP4

## Requirements

- Node.js 18 or newer
- Python 3.9 or newer
- FFmpeg on your PATH
- Claude Code
- A free Pexels API key from pexels.com/api

## Setup

Mac or Linux:

    git clone https://github.com/<your-username>/shorts-editor-kit.git
    cd shorts-editor-kit
    bash setup.sh

Windows (PowerShell):

    git clone https://github.com/<your-username>/shorts-editor-kit.git
    cd shorts-editor-kit
    .\setup.ps1

Then open `.env` and paste your Pexels key.

## Use

1. Put your video in the `input/` folder.
2. Open Claude Code in the repo folder.
3. Say something like: "Edit input/podcast.mp4 into a 60 second short. Bold yellow captions, fast cuts, add b-roll when I mention places."
4. Find the result in `output/`.

To tweak by hand, run `npm run studio` and open the Remotion preview.

## How it works

Claude Code reads `CLAUDE.md`, runs the transcription script, decides the cuts and b-roll, writes a props file, and renders it with Remotion. You can change the editing rules by editing `CLAUDE.md`.

## Licensing and credits

The code is MIT licensed. Stock footage from Pexels and Pixabay has its own licenses, so check them before publishing, and keep the credits file that the kit writes next to each render. Do not use music or footage you do not have rights to. Always make sure you have permission to edit and post the source video.

## Limits

The first result will not be perfect. Give feedback like "captions smaller" or "cut slower" and it will re-render. Long videos take a while to render on a laptop.
