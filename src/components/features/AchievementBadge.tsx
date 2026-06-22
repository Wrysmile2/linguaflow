import React from 'react';
import type { Achievement } from '../../types';

interface AchievementBadgeProps {
  achievement: Achievement;
  size?: 'sm' | 'md' | 'lg';
  showDetails?: boolean;
}

export const AchievementBadge: React.FC<AchievementBadgeProps> = ({
  achievement,
  size = 'md',
  showDetails = true,
}) => {
  const isUnlocked = !!achievement.unlockedAt;
  const progress = achievement.progress || 0;
  const target = achievement.target || 100;
  const percentage = Math.min((progress / target) * 100, 100);

  const sizeClasses = {
    sm: 'w-16 h-16 text-2xl',
    md: 'w-24 h-24 text-4xl',
    lg: 'w-32 h-32 text-5xl',
  };

  return (
    <div className={`text-center ${showDetails ? 'w-full' : ''}`}>
      <div
        className={`${sizeClasses[size]} mx-auto rounded-2xl flex items-center justify-center transition-all ${
          isUnlocked
            ? 'bg-gradient-to-br from-accent to-accent-500 shadow-lg shadow-accent/30'
            : 'bg-gray-200 opacity-60'
        } ${isUnlocked ? 'animate-bounce-in' : ''}`}
      >
        <span className={isUnlocked ? '' : 'grayscale'}>
          {achievement.icon}
        </span>
      </div>

      {showDetails && (
        <div className="mt-3">
          <h4 className={`font-medium ${isUnlocked ? 'text-text' : 'text-text-light'}`}>
            {achievement.title}
          </h4>
          <p className="text-xs text-text-light mt-1">{achievement.description}</p>

          {!isUnlocked && target > 0 && (
            <div className="mt-2">
              <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <p className="text-xs text-text-light mt-1">
                {progress}/{target}
              </p>
            </div>
          )}

          {isUnlocked && (
            <p className="text-xs text-success mt-1">已解锁</p>
          )}
        </div>
      )}
    </div>
  );
};
