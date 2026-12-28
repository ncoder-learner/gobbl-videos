import sherpa_onnx as so,soundfile as sf,numpy as np
import os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','tts','sherpa-onnx-supertonic-tts-int8-2026-03-06/')
c=so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=D+'duration_predictor.int8.onnx',text_encoder=D+'text_encoder.int8.onnx',vector_estimator=D+'vector_estimator.int8.onnx',vocoder=D+'vocoder.int8.onnx',tts_json=D+'tts.json',unicode_indexer=D+'unicode_indexer.bin',voice_style=D+'voice.bin'),num_threads=2))
T=so.OfflineTts(c)
def say(t,sid,speed=1.05,steps=12):
    g=so.GenerationConfig();g.sid=sid;g.speed=speed;g.num_steps=steps;g.extra={'lang':'en'};a=T.generate(t,g);return np.array(a.samples),a.sample_rate
