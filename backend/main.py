from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn
import os

# Import Core
from core.skill_manager import skill_manager

app = FastAPI(title="Antigravity Voice Extension")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class InteractionRequest(BaseModel):
    query: str
    context: Optional[dict] = {}

@app.on_event("startup")
async def startup_event():
    print("Booting Antigravity Core...")
    skill_manager.load_skills()

@app.get("/")
def read_root():
    return {"status": "online", "message": "Antigravity Voice Backend Operational"}

@app.get("/skills")
def list_skills():
    """Returns all loaded skills"""
    return skill_manager.skills

@app.post("/agent/interact")
async def interact(request: InteractionRequest):
    """
    Simulates the Agent 'Thinking'.
    In a real internal integration, this would call the internal LLM.
    For now, we check if the query matches a skill keyword.
    """
    query = request.query.lower()
    
    # Simple Keyword Matching for Demo
    response_text = "I heard you, but I don't know how to do that yet."
    active_skill = None

    if "time" in query:
        from skills.time.time_skill import get_current_time
        response_text = f"The time is {get_current_time()}."
        active_skill = "time"
        
    elif "learn" in query:
        # Expected format: "Learn about [topic]" or "Learn [topic]"
        topic = query.replace("learn", "").replace("about", "").strip()
        if topic:
            from skills.learn.learn_skill import learn_new_skill
            response_text = learn_new_skill(topic)
            active_skill = "learn"
            # Trigger reload
            skill_manager.load_skills()
        else:
            response_text = "What should I learn?"

    elif "remember" in query and "that" in query:
        # Format: "Remember that [key] is [value]"
        try:
            _, content = query.split("that", 1)
            if "is" in content:
                key, value = content.split("is", 1)
                key = key.strip()
                value = value.strip()
                from skills.memory.memory_skill import remember_fact
                response_text = remember_fact(key, value)
                active_skill = "memory"
        except:
            response_text = "I couldn't parse what to remember. Say 'Remember that X is Y'."

    elif "what is" in query:
        # Format: "What is [key]?"
        key = query.replace("what is", "").replace("?", "").strip()
        from skills.memory.memory_skill import recall_fact
        response_text = recall_fact(key)
        active_skill = "memory"
    
    return {
        "response": response_text,
        "skill_used": active_skill,
        "thought_process": [f"Analyzed query: '{query}'", f"Matched skill: {active_skill}"]
    }

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
