import React from 'react';
import type { Language, Level } from '../../types';

interface LanguageBadgeProps {
  language: Language;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

const languageConfig = {
  en: { label: '英语', flag: '🇺🇸', color: 'bg-blue-100 text-blue-700' },
  ja: { label: '日语', flag: '🇯🇵', color: 'bg-pink-100 text-pink-700' },
  ko: { label: '韩语', flag: '🇰🇷', color: 'bg-purple-100 text-purple-700' },
};

export const LanguageBadge: React.FC<LanguageBadgeProps> = ({
  language,
  showLabel = true,
  size = 'md',
}) => {
  const config = languageConfig[language];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium ${config.color} ${
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'
      }`}
    >
      <span>{config.flag}</span>
      {showLabel && <span>{config.label}</span>}
    </span>
  );
};

interface LevelBadgeProps {
  level: Level;
  size?: 'sm' | 'md';
}

const levelConfig = {
  beginner: { label: '初级', color: 'bg-green-100 text-green-700', stars: 1 },
  intermediate: { label: '中级', color: 'bg-yellow-100 text-yellow-700', stars: 2 },
  advanced: { label: '高级', color: 'bg-red-100 text-red-700', stars: 3 },
};

export const LevelBadge: React.FC<LevelBadgeProps> = ({ level, size = 'md' }) => {
  const config = levelConfig[level];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium ${config.color} ${
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'
      }`}
    >
      <span>{'★'.repeat(config.stars)}</span>
      <span>{config.label}</span>
    </span>
  );
};

interface TagBadgeProps {
  tag: string;
  onClick?: () => void;
  selected?: boolean;
}

export const TagBadge: React.FC<TagBadgeProps> = ({ tag, onClick, selected = false }) => {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium transition-all ${
        selected
          ? 'bg-primary text-white'
          : 'bg-gray-100 text-text-light hover:bg-primary/10 hover:text-primary'
      }`}
    >
      #{tag}
    </button>
  );
};
