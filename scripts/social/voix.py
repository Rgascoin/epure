"""voix.py <recette> ... : fait dire à Léa les phrases `dit` de social/contenus/<recette>.json.

Modèle : Qwen/Qwen3-TTS-12Hz-1.7B-Base (Apache 2.0). Carte Nvidia si elle existe, sinon processeur (bien plus lent).
La référence de la voix est dans l'espace privé : node scripts/social/stock.mjs prendre outils/voix-lea.wav .cache/social/voix-lea.wav
"""
import json, os, sys
import soundfile as sf
import torch
from qwen_tts import Qwen3TTSModel

SORTIE = os.environ.get("SOCIAL_SORTIE", ".cache/social")
REF = os.environ.get("VOIX_LEA", f"{SORTIE}/voix-lea.wav")
DIT = "Ta galette fuit au four ? Regarde. Un peu d'eau sur le bord, et tu appuies. Fort. Non, plus fort. Et envoie ça à la personne qui a toujours la fève."
carte = torch.cuda.is_available()
m = Qwen3TTSModel.from_pretrained(
    os.environ.get("VOIX_MODELE", "Qwen/Qwen3-TTS-12Hz-1.7B-Base"),
    device_map="cuda:0" if carte else "cpu",
    dtype=torch.bfloat16 if carte else torch.float32,
    attn_implementation="sdpa",
)
lea = m.create_voice_clone_prompt(ref_audio=REF, ref_text=DIT)
for slug in sys.argv[1:]:
    with open(f"social/contenus/{slug}.json", encoding="utf8") as f:
        phrases = [c["dit"] for c in json.load(f)["court"]]
    os.makedirs(f"{SORTIE}/{slug}/son", exist_ok=True)
    torch.manual_seed(7)
    sons, sr = m.generate_voice_clone(text=phrases, language=["French"] * len(phrases), voice_clone_prompt=lea)
    for i, son in enumerate(sons):
        sf.write(f"{SORTIE}/{slug}/son/{i}.wav", son, sr)
    print(slug, " ".join(f"{len(x) / sr:.1f}" for x in sons), flush=True)
