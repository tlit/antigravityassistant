from core.memory_manager import memory_manager

def remember_fact(key: str, value: str):
    memory_manager.remember(key, value)
    return f"I have stored: {key} = {value}"

def recall_fact(key: str):
    value = memory_manager.recall(key)
    if value:
        return f"I recall that {key} is {value}."
    else:
        return f"I don't have any memory regarding '{key}'."
