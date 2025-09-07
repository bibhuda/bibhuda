import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { generateSpeechWithFallback, sendEmail, downloadMP3 } from '@/lib/tts-helpers';
import TextInput from '@/components/Dashboard/TextInput';
import Controls from '@/components/Dashboard/Controls';
import Player from '@/components/Dashboard/Player';
import Status from '@/components/Dashboard/Status';

const Dashboard = ({ onLogout }) => {
  const [text, setText] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('en-US');
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [audioBlob, setAudioBlob] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [speed, setSpeed] = useState([1]);
  const [pitch, setPitch] = useState([1]);
  const [volume, setVolume] = useState([0.8]);
  const audioRef = useRef(null);

  const { toast } = useToast();

  const languages = [
    { value: 'en-US', label: 'English', flag: '🇺🇸' },
    { value: 'hi-IN', label: 'Hindi', flag: '🇮🇳' },
    { value: 'ta-IN', label: 'Tamil', flag: '🇮🇳' }
  ];

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = volume[0];
      audio.playbackRate = speed[0];
    }
  }, [volume, speed]);

  const handleGenerateSpeech = async () => {
    if (!text.trim()) {
      toast({
        title: "No Text Provided",
        description: "Please enter some text to convert to speech.",
        variant: "destructive"
      });
      return;
    }

    if (text.length > 30000) {
      toast({
        title: "Text Too Long",
        description: "Please limit your text to 30,000 characters.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    if(audioRef.current && audioRef.current.src) {
        audioRef.current.pause();
        URL.revokeObjectURL(audioRef.current.src);
    }
    setIsPlaying(false);
    setAudioUrl(null);
    setAudioBlob(null);

    try {
      const { url, blob } = await generateSpeechWithFallback({
        text,
        lang: selectedLanguage,
        rate: speed[0],
        pitch: pitch[0],
        volume: volume[0],
      });
      setAudioUrl(url);
      setAudioBlob(blob);
      if (audioRef.current) {
        audioRef.current.src = url;
      }
      toast({
        title: "Speech Generated! 🎉",
        description: `Successfully converted text to ${languages.find(l => l.value === selectedLanguage)?.label} speech.`,
      });
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePlayPause = () => {
    if (!audioRef.current || !audioRef.current.src) {
      toast({
        title: "No Audio Available",
        description: "Please generate speech first.",
        variant: "destructive"
      });
      return;
    }
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.error("Play error:", e));
    }
  };
  
  const handleDownload = () => downloadMP3(audioUrl, toast);
  const handleEmail = () => sendEmail(audioBlob, text, toast);

  useEffect(() => {
    const audio = audioRef.current;
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);

    if (audio) {
      audio.addEventListener('play', handlePlay);
      audio.addEventListener('pause', handlePause);
      audio.addEventListener('ended', handleEnded);
    }

    return () => {
      if (audio) {
        audio.removeEventListener('play', handlePlay);
        audio.removeEventListener('pause', handlePause);
        audio.removeEventListener('ended', handleEnded);
      }
    };
  }, [audioRef]);

  return (
    <div className="min-h-screen p-4">
      <audio ref={audioRef} />
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center mb-8"
      >
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <h1 className="text-2xl font-bold gradient-text">TTS</h1>
          </div>
          <div>
            <h1 className="text-2xl font-bold gradient-text">Analysis Studio</h1>
            <p className="text-gray-400">Multi-Language Speech Synthesis</p>
          </div>
        </div>
        
        <Button
          onClick={onLogout}
          variant="outline"
          className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </motion.header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <TextInput text={text} setText={setText} />
        
        <div className="space-y-6">
          <Controls 
            languages={languages}
            selectedLanguage={selectedLanguage}
            setSelectedLanguage={setSelectedLanguage}
            speed={speed} setSpeed={setSpeed}
            pitch={pitch} setPitch={setPitch}
            volume={volume} setVolume={setVolume}
          />
          <Player
            onGenerate={handleGenerateSpeech}
            onPlayPause={handlePlayPause}
            onDownload={handleDownload}
            onEmail={handleEmail}
            isGenerating={isGenerating}
            isPlaying={isPlaying}
            audioUrl={audioUrl}
            hasText={!!text.trim()}
          />
        </div>
      </div>
      
      <Status 
        isGenerating={isGenerating} 
        audioUrl={audioUrl} 
        selectedLanguage={selectedLanguage}
        languages={languages}
      />
    </div>
  );
};

export default Dashboard;