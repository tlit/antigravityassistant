import { useState, useEffect } from 'react';
import { useVoice } from './hooks/useVoice';
import { VoiceVisualizer } from './components/VoiceVisualizer';

type AppState = 'idle' | 'listening' | 'thinking' | 'speaking';

function App() {
    const { isListening, lastSpeech, listen, stop, speak } = useVoice();
    const [appState, setAppState] = useState<AppState>('idle');

    // State Management
    useEffect(() => {
        if (isListening) {
            setAppState('listening');
        } else {
            setAppState('idle');
        }
    }, [isListening]);

    // Backend Interaction
    useEffect(() => {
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
        if (isListening) stop();
        else listen();
    };

    return (
        <div
            onClick={toggleInteraction}
            className="fixed inset-0 cursor-pointer"
            title="Click to Toggle Voice"
        >
            <VoiceVisualizer state={appState} />
        </div>
    );
}

export default App;
