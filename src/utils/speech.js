// Speech utilities using Web Speech API (Synthesis & Recognition)

export const speakText = (text, lang = "en", onEndCallback = null) => {
  if (!("speechSynthesis" in window)) {
    console.warn("Speech synthesis not supported in this browser environment.");
    if (onEndCallback) onEndCallback();
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  if (!text) return;

  const utterance = new SpeechSynthesisUtterance(text);
  
  // Set language tag
  if (lang === "hi") {
    utterance.lang = "hi-IN";
  } else if (lang === "as") {
    // Assamese: fall back to hi-IN or bn-IN or en-IN if as-IN unavailable
    utterance.lang = "hi-IN"; 
  } else {
    utterance.lang = "en-IN";
  }

  utterance.rate = 0.85; // Slightly slower, clear voice for elderly accessibility
  utterance.pitch = 1.0;

  utterance.onend = () => {
    if (onEndCallback) onEndCallback();
  };

  utterance.onerror = (e) => {
    console.warn("Speech utterance error:", e);
    if (onEndCallback) onEndCallback();
  };

  window.speechSynthesis.speak(utterance);
};

export const stopSpeaking = () => {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
};

export const createSpeechRecognizer = (lang = "en", onResult, onError, onEnd) => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  if (!SpeechRecognition) {
    if (onError) onError("Browser does not support Speech Recognition. Please use text input.");
    return null;
  }

  const recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;
  
  if (lang === "hi") recognition.lang = "hi-IN";
  else if (lang === "as") recognition.lang = "as-IN";
  else recognition.lang = "en-IN";

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    if (onResult) onResult(transcript);
  };

  recognition.onerror = (event) => {
    if (onError) onError(event.error);
  };

  recognition.onend = () => {
    if (onEnd) onEnd();
  };

  return recognition;
};
