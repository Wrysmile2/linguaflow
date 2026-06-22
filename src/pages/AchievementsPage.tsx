import React, { useState } from 'react';
import { useAchievementStore } from '../stores/achievementStore';
import { AchievementBadge } from '../components/features';
import { Award, Flame, Users, Star, Filter } from 'lucide-react';
import type { Achievement } from '../types';

const AchievementsPage: React.FC = () => {
  const { achievements, unlockedCount } = useAchievementStore();
  const [selectedCategory, setSelectedCategory] = useState<Achievement['category'] | 'all'>('all');

  const categories: { value: Achievement['category'] | 'all'; label: string; icon: React.ElementType }[] = [
    { value: 'all', label: '全部', icon: Award },
    { value: 'streak', label: '连续学习', icon: Flame },
    { value: 'progress', label: '学习进度', icon: Star },
    { value: 'mastery', label: '技能掌握', icon: Award },
    { value: 'social', label: '社交互动', icon: Users },
  ];

  const filteredAchievements =
    selectedCategory === 'all'
      ? achievements
      : achievements.filter((a) => a.category === selectedCategory);

  const unlockedAchievements = achievements.filter((a) => a.unlockedAt);
  const lockedAchievements = achievements.filter((a) => !a.unlockedAt);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-primary">成就中心</h1>
        <p className="mt-2 text-text-light">解锁成就徽章，庆祝你的每一个里程碑</p>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-br from-accent to-accent-500 rounded-2xl shadow-lg p-8 mb-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-serif font-bold">已解锁成就</h3>
            <p className="mt-2 text-white/80">继续努力，解锁更多成就</p>
          </div>
          <div className="flex items-center gap-4">
            <Award size={48} />
            <div>
              <p className="text-5xl font-bold">{unlockedCount}</p>
              <p className="text-center">/ {achievements.length}</p>
            </div>
          </div>
        </div>
        <div className="mt-6 h-2 bg-white/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all duration-500"
            style={{ width: `${(unlockedCount / achievements.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white rounded-2xl shadow-md p-4 mb-8">
        <div className="flex items-center gap-2 overflow-x-auto">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                  selectedCategory === cat.value
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-text-light hover:bg-gray-200'
                }`}
              >
                <Icon size={18} />
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Unlocked Achievements */}
      {unlockedAchievements.length > 0 && selectedCategory === 'all' && (
        <div className="mb-8">
          <h2 className="text-xl font-serif font-bold text-text mb-4">已解锁</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {unlockedAchievements.map((achievement) => (
              <AchievementBadge key={achievement.id} achievement={achievement} size="lg" />
            ))}
          </div>
        </div>
      )}

      {/* Locked Achievements */}
      {filteredAchievements.filter((a) => !a.unlockedAt).length > 0 && (
        <div>
          <h2 className="text-xl font-serif font-bold text-text mb-4">
            {selectedCategory === 'all' ? '锁定中' : '进行中'}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {filteredAchievements
              .filter((a) => !a.unlockedAt)
              .map((achievement) => (
                <AchievementBadge key={achievement.id} achievement={achievement} size="lg" />
              ))}
          </div>
        </div>
      )}

      {filteredAchievements.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl shadow-md">
          <Award size={48} className="mx-auto text-text-light mb-4" />
          <p className="text-text-light">该分类暂无成就</p>
        </div>
      )}
    </div>
  );
};

export default AchievementsPage;
