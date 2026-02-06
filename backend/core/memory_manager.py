import json
import os
from typing import Dict, Any

class MemoryManager:
    def __init__(self, memory_file: str = "memory.json"):
        self.memory_file = memory_file
        self.memory: Dict[str, Any] = {}
        self.load_memory()

    def load_memory(self):
        if os.path.exists(self.memory_file):
            try:
                with open(self.memory_file, "r") as f:
                    self.memory = json.load(f)
            except Exception as e:
                print(f"Error loading memory: {e}")
                self.memory = {}
        else:
            self.memory = {}

    def save_memory(self):
        try:
            with open(self.memory_file, "w") as f:
                json.dump(self.memory, f, indent=4)
        except Exception as e:
            print(f"Error saving memory: {e}")

    def remember(self, key: str, value: Any):
        self.memory[key] = value
        self.save_memory()

    def recall(self, key: str) -> Any:
        return self.memory.get(key)

    def forget(self, key: str):
        if key in self.memory:
            del self.memory[key]
            self.save_memory()

memory_manager = MemoryManager()
