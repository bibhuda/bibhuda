import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Download, Mail, Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const Player = ({ onGenerate, onPlayPause, onDownload, onEmail, isGenerating, isPlaying, audioUrl, hasText }) => {
  return (
    <Card className="glass-effect p-6 border-0">
      <div className="space-y-3">
        <Button
          onClick={onGenerate}
          disabled={isGenerating || !hasText}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3"
        >
          {isGenerating ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
            />
          ) : (
            <Mic className="w-5 h-5 mr-2" />
          )}
          {isGenerating ? 'Generating...' : 'Generate Speech'}
        </Button>
        <Button
          onClick={onPlayPause}
          disabled={!audioUrl || isGenerating}
          variant="outline"
          className="w-full border-green-500 text-green-500 hover:bg-green-500 hover:text-white"
        >
          {isPlaying ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
          {isPlaying ? 'Pause' : 'Play'}
        </Button>
        <Button
          onClick={onDownload}
          disabled={!audioUrl || isGenerating}
          variant="outline"
          className="w-full border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white"
        >
          <Download className="w-5 h-5 mr-2" />
          Download MP3
        </Button>
        <Button
          onClick={onEmail}
          disabled={!audioUrl || isGenerating}
          variant="outline"
          className="w-full border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white"
        >
          <Mail className="w-5 h-5 mr-2" />
          Send via Gmail
        </Button>
      </div>
    </Card>
  );
};

export default Player;