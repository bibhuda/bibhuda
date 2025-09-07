import React from 'react';
import { Languages, Volume2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Select } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';

const Controls = ({
  languages,
  selectedLanguage,
  setSelectedLanguage,
  speed,
  setSpeed,
  pitch,
  setPitch,
  volume,
  setVolume,
}) => {
  return (
    <>
      <Card className="glass-effect p-6 border-0">
        <div className="flex items-center mb-4">
          <Languages className="w-5 h-5 mr-2 text-purple-400" />
          <h3 className="text-lg font-semibold text-white">Language</h3>
        </div>
        <Select
          value={selectedLanguage}
          onChange={(e) => setSelectedLanguage(e.target.value)}
          className="w-full"
        >
          {languages.map((lang) => (
            <option key={lang.value} value={lang.value} className="bg-slate-800 text-white">
              {lang.flag} {lang.label}
            </option>
          ))}
        </Select>
      </Card>
      
      <Card className="glass-effect p-6 border-0">
        <div className="flex items-center mb-4">
          <Volume2 className="w-5 h-5 mr-2 text-green-400" />
          <h3 className="text-lg font-semibold text-white">Voice Settings</h3>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-300 mb-2 block">Speed: {speed[0]}x</label>
            <Slider value={speed} onValueChange={setSpeed} max={2} min={0.5} step={0.1} className="w-full" />
          </div>
          <div>
            <label className="text-sm text-gray-300 mb-2 block">Pitch: {pitch[0]}x</label>
            <Slider value={pitch} onValueChange={setPitch} max={2} min={0.5} step={0.1} className="w-full" />
          </div>
          <div>
            <label className="text-sm text-gray-300 mb-2 block">Volume: {Math.round(volume[0] * 100)}%</label>
            <Slider value={volume} onValueChange={setVolume} max={1} min={0} step={0.1} className="w-full" />
          </div>
        </div>
      </Card>
    </>
  );
};

export default Controls;