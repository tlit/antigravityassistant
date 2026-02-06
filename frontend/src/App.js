"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = require("react");
const useVoice_1 = require("./hooks/useVoice");
const VoiceVisualizer_1 = require("./components/VoiceVisualizer");
function App() {
    const { isListening, lastSpeech, listen, stop, speak } = (0, useVoice_1.useVoice)();
    const [appState, setAppState] = (0, react_1.useState)('idle');
    // State Management
    (0, react_1.useEffect)(() => {
        if (isListening) {
            setAppState('listening');
        }
        else {
            setAppState('idle');
        }
    }, [isListening]);
    // Backend Interaction
    (0, react_1.useEffect)(() => {
        if (lastSpeech && !isListening) {
            setAppState('thinking');
            fetch('http://localhost:8000/agent/interact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query: lastSpeech })
            })
                .then(res => res.json())
                .then(data => {
                setAppState('speaking');
                speak(data.response);
                // Reset to idle after speaking (estimation)
                setTimeout(() => setAppState('idle'), 3000);
            })
                .catch(err => {
                console.error("Backend Error:", err);
                setAppState('idle');
            });
        }
    }, [lastSpeech, isListening, speak]);
    const toggleInteraction = () => {
        if (isListening)
            stop();
        else
            listen();
    };
    return (<div onClick={toggleInteraction} className="fixed inset-0 cursor-pointer" title="Click to Toggle Voice">
            <VoiceVisualizer_1.VoiceVisualizer state={appState}/>
        </div>);
}
exports.default = App;
//# sourceMappingURL=App.js.map