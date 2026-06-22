import React from 'react';
import { Link } from 'react-router-dom';
import type { Language } from '../../types';
import { Users } from 'lucide-react';

interface LanguageCardProps {
  language: Language;
  enrolledCount: number;
  description: string;
}

const languageConfig = {
  en: {
    label: '英语',
    flag: '🇺🇸',
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
    hoverBg: 'hover:bg-blue-100',
  },
  ja: {
    label: '日语',
    flag: '🇯🇵',
    color: 'from-pink-500 to-pink-600',
    bgColor: 'bg-pink-50',
    hoverBg: 'hover:bg-pink-100',
  },
  ko: {
    label: '韩语',
    flag: '🇰🇷',
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50',
    hoverBg: 'hover:bg-purple-100',
  },
};

export const LanguageCard: React.FC<LanguageCardProps> = ({
  language,
  enrolledCount,
  description,
}) => {
  const config = languageConfig[language];

  return (
    <Link
      to={`/courses?language=${language}`}
      className={`block p-6 rounded-2xl ${config.bgColor} ${config.hoverBg} transition-all duration-300 hover:shadow-lg group`}
    >
      <div className="flex items-center gap-4 mb-4">
        <div
          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${config.color} flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
        >
          {config.flag}
        </div>
        <div>
          <h3 className="text-xl font-serif font-bold text-text">{config.label}</h3>
          <div className="flex items-center gap-1 text-sm text-text-light mt-1">
            <Users size={14} />
            <span>{enrolledCount.toLocaleString()} 人在学</span>
          </div>
        </div>
      </div>
      <p className="text-text-light text-sm leading-relaxed">{description}</p>
      <div className="mt-4 flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
        <span>开始学习</span>
        <span>→</span>
      </div>
    </Link>
  );
};
