import React, { useState, useRef } from 'react';
import type { SpeakingItem } from '../../types';
import { Mic, Square, Star, Volume2 } from 'lucide-react';

interface SpeakingPracticeProps {
  item: SpeakingItem;
}

export const SpeakingPractice: React.FC<SpeakingPracticeProps> = ({ item }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecording, setHasRecording] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        setHasRecording(true);
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });
        console.log('Recording complete:', audioBlob);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const submitRecording = () => {
    const mockScore = Math.floor(Math.random() * 20) + 80;
    setScore(mockScore);
  };

  const resetRecording = () => {
    setHasRecording(false);
    setScore(null);
    chunksRef.current = [];
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      <div className="p-6">
        <h3 className="font-serif font-bold text-xl text-primary mb-2">口语练习</h3>
        <p className="text-lg text-text mb-4">{item.prompt}</p>
        <p className="text-text-light">{item.translation}</p>

        <div className="mt-6 p-6 bg-gray-50 rounded-xl">
          {!isRecording && !hasRecording && (
            <div className="flex flex-col items-center">
              <button
                onClick={startRecording}
                className="w-20 h-20 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/30 transition-all animate-pulse"
              >
                <Mic size={36} />
              </button>
              <p className="mt-4 text-sm text-text-light">点击开始录音</p>
            </div>
          )}

          {isRecording && (
            <div className="flex flex-col items-center">
              <button
                onClick={stopRecording}
                className="w-20 h-20 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-all"
              >
                <Square size={32} />
              </button>
              <p className="mt-4 text-sm text-red-500 font-medium animate-pulse">
                录音中...
              </p>
            </div>
          )}

          {hasRecording && !score && (
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-success text-white rounded-full flex items-center justify-center">
                <Volume2 size={36} />
              </div>
              <p className="mt-4 text-sm text-text">录音完成</p>
              <div className="flex gap-3 mt-4">
                <button onClick={resetRecording} className="btn-outline py-2 px-4 text-sm">
                  重新录音
                </button>
                <button onClick={submitRecording} className="btn-accent py-2 px-4 text-sm">
                  提交评分
                </button>
              </div>
            </div>
          )}

          {score !== null && (
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent to-accent-500 flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">{score}</span>
                </div>
                <div className="absolute -top-1 -right-1">
                  <Star size={24} className="text-accent fill-current" />
                </div>
              </div>
              <p className="mt-4 text-lg font-medium text-text">
                {score >= 90 ? '优秀！' : score >= 80 ? '很好！' : score >= 70 ? '不错！' : '继续加油！'}
              </p>
              <div className="flex gap-3 mt-4">
                <button onClick={resetRecording} className="btn-outline py-2 px-4 text-sm">
                  重新练习
                </button>
                <button onClick={() => setShowHint(true)} className="btn-primary py-2 px-4 text-sm">
                  查看示范
                </button>
              </div>
            </div>
          )}
        </div>

        {showHint && (
          <div className="mt-4 p-4 bg-primary/5 rounded-xl border border-primary/20">
            <h4 className="font-medium text-primary mb-2">示范音频</h4>
            <p className="text-sm text-text-light mb-3">
              这是一个示例回答，用于参考发音和语调。
            </p>
            <div className="flex items-center gap-3">
              <button className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Volume2 size={18} />
              </button>
              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-primary rounded-full" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
