import React from 'react';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';

const TextInput = ({ text, setText }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 }}
      className="lg:col-span-2"
    >
      <Card className="glass-effect p-6 border-0">
        <div className="flex items-center mb-4">
          <FileText className="w-5 h-5 mr-2 text-blue-400" />
          <h2 className="text-xl font-semibold text-white">Text Input</h2>
        </div>
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter your text here (up to 30,000 characters)..."
          className="min-h-[488px] bg-white/5 border-white/20 text-white placeholder-gray-400 resize-none"
          maxLength={30000}
        />
        <div className="flex justify-between items-center mt-4 text-sm text-gray-400">
          <span>{text.length} / 30,000 characters</span>
          <div className="flex space-x-2">
            <span className={`px-2 py-1 rounded ${text.length > 25000 ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
              {text.length > 25000 ? 'Near Limit' : 'Good'}
            </span>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default TextInput;