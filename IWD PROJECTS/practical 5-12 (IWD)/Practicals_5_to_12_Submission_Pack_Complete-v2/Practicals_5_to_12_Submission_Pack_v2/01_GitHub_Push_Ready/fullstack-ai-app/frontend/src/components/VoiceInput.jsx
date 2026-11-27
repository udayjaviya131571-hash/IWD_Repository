import { useRef, useState } from 'react';

export default function VoiceInput({ onTranscript }) {
  const [listening, setListening] = useState(false);
  const [speechError, setSpeechError] = useState('');
  const recognitionRef = useRef(null);

  const SpeechRecognition =
    typeof window !== 'undefined'
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null;

  function toggleListening() {
    setSpeechError('');

    if (!SpeechRecognition) {
      setSpeechError('Web Speech API is not supported in this browser. Use Chrome or Edge, or type below.');
      return;
    }

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onstart = () => setListening(true);
    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((res) => res[0].transcript)
        .join('');
      onTranscript(transcript);
    };
    recognition.onerror = (event) => {
      setSpeechError(`Speech recognition error: ${event.error}`);
      setListening(false);
    };
    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
    recognition.start();
  }

  return (
    <div className="voice-box">
      <button
        type="button"
        onClick={toggleListening}
        className={`btn ${listening ? 'btn-danger' : 'btn-secondary'}`}
      >
        {listening ? 'Stop Listening...' : 'Voice Input (Mic)'}
      </button>
      {listening && <span className="listening-hint">Speak now (en-IN)...</span>}
      {speechError && <p className="error-text">{speechError}</p>}
    </div>
  );
}
