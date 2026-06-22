import React, { useState, useRef } from 'react';
import type { ListeningItem } from '../../types';
import { Play, Pause, Volume2, ChevronDown, ChevronUp } from 'lucide-react';

interface ListeningPlayerProps {
  item: ListeningItem;
}

export const ListeningPlayer: React.FC<ListeningPlayerProps> = ({ item }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const audioRef = useRef<HTMLAudioElement>(null);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const speeds = [0.5, 0.75, 1, 1.25, 1.5];

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      <div className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
            <Volume2 className="text-primary" size={24} />
          </div>
          <div>
            <h3 className="font-serif font-bold text-lg text-text">{item.title}</h3>
            <p className="text-sm text-text-light">时长: {formatTime(item.duration)}</p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-4 mb-4">
          <div className="flex items-center gap-4">
            <button
              onClick={togglePlay}
              className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary-600 hover:shadow-lg hover:shadow-primary/30 transition-all"
            >
              {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
            </button>
            <div className="flex-1">
              <input
                type="range"
                min="0"
                max={item.duration}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-xs text-text-light mt-1">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(item.duration)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm text-text-light">倍速:</span>
            <div className="flex gap-1">
              {speeds.map((speed) => (
                <button
                  key={speed}
                  onClick={() => setPlaybackSpeed(speed)}
                  className={`px-2 py-1 text-xs rounded-lg transition-all ${
                    playbackSpeed === speed
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-text-light hover:bg-gray-200'
                  }`}
                >
                  {speed}x
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => setShowTranscript(!showTranscript)}
            className="flex items-center gap-1 text-sm text-primary hover:text-primary-600 transition-colors"
          >
            {showTranscript ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            {showTranscript ? '隐藏原文' : '显示原文'}
          </button>
        </div>
      </div>

      {showTranscript && (
        <div className="border-t border-gray-100 p-6 bg-gray-50">
          <div className="mb-4">
            <h4 className="font-medium text-text mb-2">英文原文</h4>
            <p className="text-text leading-relaxed">{item.transcript}</p>
          </div>
          <div>
            <h4 className="font-medium text-text mb-2">中文翻译</h4>
            <p className="text-text-light leading-relaxed">{item.translation}</p>
          </div>
        </div>
      )}
    </div>
  );
};
