import json
import sys
from pathlib import Path
from faster_whisper import WhisperModel

if len(sys.argv) < 2:
    print("usage: python scripts/transcribe.py input/video.mp4 [model]")
    sys.exit(1)

source = Path(sys.argv[1])
model_name = sys.argv[2] if len(sys.argv) > 2 else "small"

model = WhisperModel(model_name, compute_type="int8")
segments, info = model.transcribe(str(source), word_timestamps=True, vad_filter=True)

words = []
for segment in segments:
    for w in segment.words:
        words.append({
            "text": w.word.strip(),
            "start": round(w.start, 3),
            "end": round(w.end, 3),
        })

out = Path("output") / (source.stem + ".words.json")
out.parent.mkdir(exist_ok=True)
out.write_text(json.dumps({"language": info.language, "words": words}, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"wrote {out} ({len(words)} words, language {info.language})")
