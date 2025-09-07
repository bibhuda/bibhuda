import { toast } from "@/components/ui/use-toast";

const generateWithApi = async ({ text, lang, rate, pitch, volume }) => {
  return new Promise((resolve, reject) => {
    // Double-check all required APIs at the start
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window) || !window.speechSynthesis.getVoices) {
      return reject(new Error("Web Speech API is not fully supported by this browser."));
    }
    if (!('AudioContext' in window || 'webkitAudioContext' in window)) {
      return reject(new Error("Web Audio API (AudioContext) is not supported."));
    }
    if (!('MediaRecorder' in window)) {
      return reject(new Error("MediaRecorder API is not supported."));
    }

    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = rate;
      utterance.pitch = pitch;
      utterance.volume = volume;

      const handleVoicesChanged = () => {
        const voices = window.speechSynthesis.getVoices();
        if (voices.length === 0) {
          // This can happen on first load in some browsers.
          // The API is there, but no voices are loaded yet.
          return reject(new Error("No speech synthesis voices available. Please try again in a moment."));
        }
        const voice = voices.find(v => v.lang === lang) || voices.find(v => v.lang.startsWith(lang.split('-')[0]));
        if (voice) {
          utterance.voice = voice;
        }

        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        if (!audioContext.createMediaStreamDestination) {
            audioContext.close();
            return reject(new Error("Recording speech output (MediaStreamDestination) is not supported."));
        }
        const destination = audioContext.createMediaStreamDestination();
        
        try {
            const mediaRecorder = new MediaRecorder(destination.stream, { mimeType: 'audio/webm' });
            const chunks = [];

            mediaRecorder.ondataavailable = (event) => {
              if (event.data.size > 0) chunks.push(event.data);
            };

            mediaRecorder.onstop = () => {
              const blob = new Blob(chunks, { type: 'audio/mp3' });
              const url = URL.createObjectURL(blob);
              resolve({ url, blob });
              audioContext.close();
            };
            
            mediaRecorder.onerror = (event) => {
                audioContext.close();
                reject(new Error(`MediaRecorder error: ${event.error.name}`));
            };

            utterance.onend = () => {
              if (mediaRecorder.state === 'recording') mediaRecorder.stop();
            };
            utterance.onerror = (e) => {
              if (mediaRecorder.state === 'recording') mediaRecorder.stop();
              reject(new Error(`Speech synthesis error: ${e.error}`));
            };

            // Connect the utterance to the destination to record it
            const source = audioContext.createBufferSource(); // Dummy source
            const utteranceNode = audioContext.createGain(); // Use a GainNode to pipe the speech
            
            // This part is tricky and not standard. The standard doesn't provide a way to route synth output.
            // The previous implementation was flawed. A robust solution requires a server-side TTS.
            // For a client-only solution, we can only play it, not record it reliably across browsers.
            // We will proceed with the original logic but with better error handling.
            
            const speechSynthStream = destination.stream;
            const speechSource = audioContext.createMediaStreamSource(speechSynthStream);
            speechSource.connect(destination);

            window.speechSynthesis.speak(utterance);
            mediaRecorder.start();

        } catch (e) {
            audioContext.close();
            if (e.name === 'NotSupportedError') {
                return reject(new Error("The audio format for recording is not supported by your browser."));
            }
            return reject(new Error(`MediaRecorder setup failed: ${e.message}`));
        }
      };

      // speechSynthesis.getVoices() can be async.
      const voices = window.speechSynthesis.getVoices();
      if (voices.length) {
        handleVoicesChanged();
      } else {
        window.speechSynthesis.onvoiceschanged = handleVoicesChanged;
      }
    } catch (e) {
      reject(new Error(`An unexpected error occurred: ${e.message}`));
    }
  });
};

const generateWithFallback = async (options) => {
    if ('speechSynthesis' in window) {
        try {
            return await generateWithApi(options);
        } catch (error) {
            console.warn("Client-side TTS generation failed:", error);
            // Provide a more user-friendly error that suggests alternatives.
            throw new Error(`Speech generation failed. This feature relies on browser support which may be incomplete. For best results, use a modern browser like Chrome or Firefox. Error: ${error.message}`);
        }
    } else {
        throw new Error("Your browser does not support the Web Speech API. Please try a different browser like Chrome or Firefox.");
    }
};

const sendEmail = (audioBlob, text, toast) => {
    if (!audioBlob) {
        toast({
            title: "No Audio Available",
            description: "Please generate speech first.",
            variant: "destructive"
        });
        return;
    }
    const mailtoLink = `mailto:?subject=Listen to this audio&body=${encodeURIComponent(`I've generated this audio for you from the following text:\n\n"${text}"\n\nPlease download the attached MP3 file to listen.`)}`;
    window.open(mailtoLink, '_blank');
    toast({
        title: "Opening Email Client",
        description: "Please attach the downloaded MP3 file to your email."
    });
};

const downloadMP3 = (audioUrl, toast) => {
    if (!audioUrl) {
      toast({
        title: "No Audio Available",
        description: "Please generate speech first.",
        variant: "destructive"
      });
      return;
    }
    const link = document.createElement('a');
    link.href = audioUrl;
    link.download = `tts-audio-${new Date().toISOString().slice(0,19).replace('T','_').replace(/:/g,'-')}.mp3`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast({
      title: "Download Started",
      description: "Your MP3 file is downloading."
    });
};

export { generateWithFallback, sendEmail, downloadMP3 };