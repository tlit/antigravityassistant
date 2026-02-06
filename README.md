# Antigravity Voice Extension

A local, sentient-like AI assistant that lives in your VS Code sidebar. Features a minimalist "Zen" fractal interface, persistent memory, and self-learning skills.

## 🚀 Setup Guide

### Prerequisites
- **VS Code** (v1.90+)
- **Node.js** (Only for development)
- **Python** (Only for development/building)

*(For end users installing the `.vsix`, no external dependencies are required. It Just Works.)*

### 1. Installation (Development)

Clone the repository and install dependencies:

```bash
# 1. Install Extension Dependencies
npm install
npm run compile

# 2. Setup Frontend (UI)
cd frontend
npm install
npm run build
cd ..

# 3. Setup Backend (Brain)
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
# source venv/bin/activate
pip install -r requirements.txt
```

### 2. Running the Extension

1. **Open in VS Code:**
   Open the `antigravityassistant` folder in VS Code.

2. **Launch Extension Host:**
   Press `F5`. A new VS Code window (Extension Development Host) will open.

3. **Activate Voice Mode:**
   In the new window, open the Command Palette (`Ctrl+Shift+P`) and run:
   > **Antigravity: Start Voice Mode**

4. **Verify:**
   A black "Zen" panel with white fractal particles should appear in the sidebar. Click it to interact.

### 3. Usage

- **Click to Listen:** Click the fractal panel to start listening.
- **Commands:**
    - *"What is time?"* (Basic Skill)
    - *"Remember that my key is 1234."* (Memory)
    - *"What is my key?"* (Memory)
    - *"Learn about [topic]."* (Self-Learning)

## 🛠 Development

- **Frontend:** Located in `frontend/`. Run `npm run dev` for standalone browser testing (requires running backend manually).
- **Backend:** Located in `backend/`. Run `main.py` manually for API testing.
- **Extension:** `src/extension.ts` orchestration logic.

## ⚠️ Troubleshooting

- **"Backend Error":** Ensure Python is installed and `venv` is set up correctly. The extension attempts to run `backend/venv/Scripts/python.exe`.
- **White Screen in Sidebar:** Ensure `npm run build` in `frontend` completed successfully.
