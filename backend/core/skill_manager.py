import os
import glob
import re

import sys

class SkillManager:
    def __init__(self, skills_dir: str = "skills"):
        if getattr(sys, 'frozen', False):
            # If running as compiled exe, look in the same directory as the executable
            base_dir = os.path.dirname(sys.executable)
            self.skills_dir = os.path.join(base_dir, skills_dir)
        else:
            self.skills_dir = skills_dir
            
        self.skills = {}
        self.ensure_skills_dir()

    def ensure_skills_dir(self):
        if not os.path.exists(self.skills_dir):
            os.makedirs(self.skills_dir)

    def load_skills(self):
        """Scans the skills directory for SKILL.md files and parses them."""
        # Assumption: Skills are folders with SKILL.md inside, or just SKILL.md files? 
        # Antigravity structure: Usually a folder per skill. 
        # We will support deep search.
        
        self.skills = {}
        pattern = os.path.join(self.skills_dir, "**", "SKILL.md")
        files = glob.glob(pattern, recursive=True)

        for file_path in files:
            try:
                with open(file_path, "r", encoding="utf-8") as f:
                    content = f.read()
                    name = self._extract_metadata(content, "name")
                    desc = self._extract_metadata(content, "description")
                    if name:
                        self.skills[name] = {
                            "name": name,
                            "description": desc,
                            "path": file_path,
                            "content": content
                        }
                        print(f"Loaded skill: {name}")
            except Exception as e:
                print(f"Failed to load skill at {file_path}: {e}")
        
        return self.skills

    def _extract_metadata(self, content: str, key: str) -> str:
        """Naive yaml frontmatter extractor or regex finder."""
        # Looking for `name: ...` in top metadata
        # or simplified regex for now.
        match = re.search(f"^{key}:\s*(.+)$", content, re.MULTILINE | re.IGNORECASE)
        if match:
            return match.group(1).strip()
        return "Unknown"

    def get_skill_content(self, skill_name: str):
        return self.skills.get(skill_name, {}).get("content")

skill_manager = SkillManager()
