import React, { useState } from 'react';
import type { VocabularyItem } from '../../types';
import { Volume2, Check, RotateCcw } from 'lucide-react';

interface VocabularyCardProps {
  item: VocabularyItem;
  onMaster?: (id: string, mastered: boolean) => void;
}

export const VocabularyCard: React.FC<VocabularyCardProps> = ({ item, onMaster }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleMaster = (e: React.MouseEvent) => {
    e.stopPropagation();
    onMaster?.(item.id, item.mastery >= 80);
  };

  return (
    <div
      onClick={handleFlip}
      className="relative w-full h-64 cursor-pointer perspective-1000"
    >
      <div
        className={`absolute inset-0 transition-transform duration-500 transform-style-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary to-primary-600 rounded-2xl shadow-xl flex flex-col items-center justify-center p-6 backface-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <button className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors">
            <Volume2 size={20} className="text-white" />
          </button>
          <h3 className="text-3xl font-serif font-bold text-white">{item.word}</h3>
          <p className="mt-2 text-white/80 text-sm">{item.pronunciation}</p>
          <p className="mt-4 text-white/60 text-sm">点击查看释义</p>
        </div>

        <div
          className="absolute inset-0 bg-white rounded-2xl shadow-xl flex flex-col items-center justify-center p-6"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <h3 className="text-2xl font-serif font-bold text-primary">{item.word}</h3>
          <p className="mt-3 text-xl text-accent font-medium">{item.translation}</p>
          <div className="mt-4 p-3 bg-gray-50 rounded-xl w-full">
            <p className="text-sm text-text italic">"{item.example}"</p>
            <p className="mt-2 text-sm text-text-light">{item.exampleTranslation}</p>
          </div>
          <div className="mt-auto flex items-center gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsFlipped(false);
              }}
              className="flex items-center gap-2 px-4 py-2 text-sm text-text-light hover:text-primary transition-colors"
            >
              <RotateCcw size={16} />
              继续学习
            </button>
            <button
              onClick={handleMaster}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                item.mastery >= 80
                  ? 'bg-success text-white'
                  : 'bg-gray-100 text-text-light hover:bg-success hover:text-white'
              }`}
            >
              <Check size={16} />
              {item.mastery >= 80 ? '已掌握' : '标记掌握'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
