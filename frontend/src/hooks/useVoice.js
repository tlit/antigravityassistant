"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useVoice = useVoice;
const react_1 = require("react");
function useVoice() {
    const [isListening, setIsListening] = (0, react_1.useState)(false);
    const [transcript, setTranscript] = (0, react_1.useState)('');
    const [lastSpeech, setLastSpeech] = (0, react_1.useState)('');
    const [recognition, setRecognition] = (0, react_1.useState)(null);
    (0, react_1.useEffect)(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            const recog = new SpeechRecognition();
            recog.continuous = false; // Interact then stop
            recog.interimResults = true;
            recog.lang = 'en-US';
            recog.onresult = (event) => {
                let interimTranscript = '';
                let finalTranscript = '';
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                    }
                    else {
                        interimTranscript += event.results[i][0].transcript;
                    }
                }
                setTranscript(finalTranscript || interimTranscript);
                if (finalTranscript) {
                    setLastSpeech(finalTranscript);
                }
            };
            recog.onend = () => {
                setIsListening(false);
            };
            setRecognition(recog);
        }
    }, []);
    const speak = (0, react_1.useCallback)((text) => {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            // Optional: Select a specific voice here
            window.speechSynthesis.speak(utterance);
        }
    }, []);
    const listen = (0, react_1.useCallback)(() => {
        if (recognition && !isListening) {
            try {
                recognition.start();
                setIsListening(true);
                setTranscript('');
            }
            catch (e) {
                console.error("Speech recognition error:", e);
            }
        }
    }, [recognition, isListening]);
    const stop = (0, react_1.useCallback)(() => {
        if (recognition && isListening) {
            recognition.stop();
            setIsListening(false);
        }
    }, [recognition, isListening]);
    return {
        isListening,
        transcript,
        lastSpeech,
        speak,
        listen,
        stop
    };
}
//# sourceMappingURL=useVoice.js.map