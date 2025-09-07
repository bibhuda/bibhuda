import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';

const Status = ({ isGenerating, audioUrl, selectedLanguage, languages }) => {
  const getStatusText = () => {
    if (isGenerating) return 'Processing...';
    if (audioUrl) return 'System Ready';
    return 'Awaiting Input';
  };
  
  const getStatusColor = () => {
    if (isGenerating) return 'bg-yellow-500 animate-pulse';
    if (audioUrl) return 'bg-green-500';
    return 'bg-gray-500';
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="mt-8"
    >
      <Card className="glass-effect p-4 border-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${getStatusColor()}`}></div>
              <span className="text-sm text-gray-300">{getStatusText()}</span>
            </div>
            <div className="text-sm text-gray-400">
              Language: {languages.find(l => l.value === selectedLanguage)?.label}
            </div>
          </div>
          <div className="text-sm text-gray-400">
            {audioUrl ? 'Audio Ready' : 'No Audio Generated'}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default Status;