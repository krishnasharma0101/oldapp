import base64
import os
import tempfile
import uuid
import uvicorn
from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Optional
from transformers import AutoProcessor, AutoModelForMultimodalLM
import torch

app = FastAPI()

# As established by huggingface snippet, utilizing AutoModelForMultimodalLM precisely for E4B
MODEL_ID = "google/gemma-4-E2B-it"
print(f"Loading processor and model {MODEL_ID}... (This will download weights if not cached)")

processor = AutoProcessor.from_pretrained(MODEL_ID)

# Enable automatic distribution across local GPU/CPU hardware
model = AutoModelForMultimodalLM.from_pretrained(
    MODEL_ID, 
    torch_dtype=torch.float16, # Slices memory allocation in half (~5gb instead of 10gb) allowing it to load fully on your GPU VRAM without spilling into CPU disk space!
    device_map="auto"
)
print("Multimodal Gemma Model loaded successfully!")

class MediaItem(BaseModel):
    type: str # 'audio' | 'image'
    data: str # base64 payload

class ChatRequest(BaseModel):
    prompt: Optional[str] = "What is shown in this media?"
    media: Optional[List[MediaItem]] = None

@app.post("/api/generate")
async def generate(req: ChatRequest):
    content_list = []
    temp_files = []

    try:
        # Load Media into Temporary local files that HF native processors can handle
        if req.media:
            for m in req.media:
                media_type = m.type
                b64_data = m.data
                
                if not b64_data:
                    continue
                
                raw_data = base64.b64decode(b64_data)
                
                # Use .wav natively now that the web application correctly encodes true PCM WAV
                ext = ".png" if media_type == "image" else ".wav"
                tmp_path = os.path.join(tempfile.gettempdir(), f"gemma_{uuid.uuid4().hex}{ext}")
                
                with open(tmp_path, "wb") as f:
                    f.write(raw_data)
                
                temp_files.append(tmp_path)
                
                # Append formatted blocks leveraging native HuggingFace Processor requirements dict
                if media_type == "image":
                    content_list.append({"type": "image", "url": tmp_path})
                elif media_type == "audio":
                    content_list.append({"type": "audio", "audio": tmp_path})
        
        # Append text payload correctly trailing multimodalities 
        if req.prompt:
            content_list.append({"type": "text", "text": req.prompt})

        # Assemble the user instruction block mapping
        messages = [
            {"role": "user", "content": content_list}
        ]

        print("Executing template generation...")

        # Process input payload matching transformers gemma4 documentation rules
        inputs = processor.apply_chat_template(
            messages,
            tokenize=True,
            return_dict=True,
            return_tensors="pt",
            add_generation_prompt=True,
        ).to(model.device)
        
        input_len = inputs["input_ids"].shape[-1]

        # Generate standard limits 
        print("Generating response...")
        outputs = model.generate(**inputs, max_new_tokens=1024)
        response_text = processor.decode(outputs[0][input_len:], skip_special_tokens=False)

        # Basic parser to strip remaining EOS padding generated natively by Gemma mapping wrappers
        final_answer = response_text.replace("<eos>", "").replace("<|im_end|>", "").replace("<turn|>", "").replace("<end_of_turn>", "").strip()
        print("Model generated successfully!")

        return {"response": final_answer}

    except Exception as e:
        import traceback
        traceback.print_exc()
        return {"error": str(e)}
        
    finally:
        # Erase disk footprint after answering to prevent tempfile bloat
        for f in temp_files:
            if os.path.exists(f):
                try:
                    os.remove(f)
                except Exception:
                    pass

if __name__ == "__main__":
    print("Starting custom Gemma 4 E4B Multimodal API Server on port 11435")
    uvicorn.run(app, host="127.0.0.1", port=11435)
