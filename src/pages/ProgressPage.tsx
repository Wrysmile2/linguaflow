import React from 'react';
import { useProgressStore } from '../stores/progressStore';
import { useUserStore } from '../stores/userStore';
import { ProgressChart, CourseCard } from '../components/features';
import { useCourseStore } from '../stores/courseStore';
import { CircularProgress } from '../components/ui';
import { Flame, Clock, BookOpen, Target, TrendingUp } from 'lucide-react';

const ProgressPage: React.FC = () => {
  const { dailyProgress, totalWordsLearned, totalExercisesCompleted, totalMinutesLearned } =
    useProgressStore();
  const { user } = useUserStore();
  const { courses } = useCourseStore();

  const enrolledCourses = courses.filter((c) => c.progress !== undefined && c.progress > 0);

  const weeklyData = dailyProgress.slice(-7);
  const weeklyMinutes = weeklyData.reduce((sum, d) => sum + d.minutes, 0);
  const weeklyWords = weeklyData.reduce((sum, d) => sum + d.wordsLearned, 0);

  const stats = [
    { label: '连续学习', value: `${user?.streak || 0}天`, icon: Flame, color: 'text-orange-500', bgColor: 'bg-orange-50' },
    { label: '累计学习', value: `${Math.floor((totalMinutesLearned || 0) / 60)}小时`, icon: Clock, color: 'text-blue-500', bgColor: 'bg-blue-50' },
    { label: '掌握单词', value: totalWordsLearned, icon: BookOpen, color: 'text-success', bgColor: 'bg-green-50' },
    { label: '完成练习', value: totalExercisesCompleted, icon: Target, color: 'text-purple-500', bgColor: 'bg-purple-50' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-primary">学习进度</h1>
        <p className="mt-2 text-text-light">追踪你的学习旅程，庆祝每一个进步</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-2xl shadow-md p-6">
              <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center mb-4`}>
                <Icon size={24} className={stat.color} />
              </div>
              <p className="text-2xl font-bold text-text">{stat.value}</p>
              <p className="text-sm text-text-light">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Weekly Summary */}
      <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="text-primary" size={24} />
          <h2 className="text-xl font-serif font-bold text-text">本周学习概览</h2>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-primary/5 rounded-xl">
            <p className="text-sm text-text-light">学习时长</p>
            <p className="text-2xl font-bold text-primary">{weeklyMinutes}分钟</p>
          </div>
          <div className="p-4 bg-accent/10 rounded-xl">
            <p className="text-sm text-text-light">学习单词</p>
            <p className="text-2xl font-bold text-accent">{weeklyWords}个</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <ProgressChart
          data={dailyProgress}
          type="area"
          dataKey="minutes"
          title="每日学习时长趋势"
        />
        <ProgressChart
          data={dailyProgress}
          type="bar"
          dataKey="wordsLearned"
          title="每日学习单词数"
        />
      </div>

      {/* Learning Streak */}
      <div className="bg-gradient-to-br from-primary to-primary-600 rounded-2xl shadow-lg p-8 mb-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-serif font-bold">当前连续学习</h3>
            <p className="mt-2 text-white/80">保持学习习惯，解锁更多成就</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-6xl">🔥</span>
            <div>
              <p className="text-5xl font-bold">{user?.streak || 0}</p>
              <p className="text-center">天</p>
            </div>
          </div>
        </div>
      </div>

      {/* My Courses */}
      {enrolledCourses.length > 0 && (
        <div>
          <h2 className="section-title">我的课程</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressPage;
