import os

import sys

def learn_new_skill(topic: str, description: str = "Auto-generated skill"):
    """
    Generates a new skill folder and files.
    In a real scenario, this would use an LLM to write the code.
    Here, we generate a stub.
    """
    if getattr(sys, 'frozen', False):
        base_dir = os.path.join(os.path.dirname(sys.executable), "skills")
    else:
        base_dir = os.path.join(os.path.dirname(__file__), "..", "..", "skills")

    sanitized_name = topic.lower().replace(" ", "_")
    skill_dir = os.path.join(base_dir, sanitized_name)
    
    if not os.path.exists(skill_dir):
        os.makedirs(skill_dir)
        
        # Write SKILL.md
        skill_md = f"""---
name: {sanitized_name}
description: {description}
---

# {topic.title()} Skill

Auto-generated skill for {topic}.
"""
        with open(os.path.join(skill_dir, "SKILL.md"), "w") as f:
            f.write(skill_md)

        # Write Python Stub
        py_content = f"""
def execute_{sanitized_name}():
    return "I am the {topic} skill, and I am now alive."
"""
        with open(os.path.join(skill_dir, f"{sanitized_name}.py"), "w") as f:
            f.write(py_content)
            
        return f"Successfully learned skill: {topic}. You may need to reload my brain."
    else:
        return f"I already know how to {topic}."
