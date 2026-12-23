"""relire.py <fichier.wav|mp4> ... : écrit ce qu'on entend, pour le comparer au texte (faster-whisper)."""
import sys
import torch
from faster_whisper import WhisperModel

carte = torch.cuda.is_available()
m = WhisperModel("large-v3-turbo", device="cuda" if carte else "cpu", compute_type="int8_float16" if carte else "int8")
for f in sys.argv[1:]:
    morceaux, info = m.transcribe(f, beam_size=5)
    print(f, info.language, "|", " ".join(x.text.strip() for x in morceaux), flush=True)
