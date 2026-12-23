"""relire.py <fichier.wav|mp4> ... : écrit ce qu'on entend, pour le comparer au texte (faster-whisper)."""
import subprocess
import sys

import numpy as np
import torch
from faster_whisper import WhisperModel

carte = torch.cuda.is_available()
m = WhisperModel("large-v3-turbo", device="cuda" if carte else "cpu", compute_type="int8_float16" if carte else "int8")
for f in sys.argv[1:]:
    # Décodé par ffmpeg : le décodeur de faster-whisper ne marche pas avec toutes les versions de PyAV.
    brut = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-vn", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    morceaux, info = m.transcribe(np.frombuffer(brut, np.float32), beam_size=5, language="fr")
    print(f, "|", " ".join(x.text.strip() for x in morceaux), flush=True)
