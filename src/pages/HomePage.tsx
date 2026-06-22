import React from 'react';
import { Link } from 'react-router-dom';
import { useUserStore } from '../stores/userStore';
import { LanguageCard, CourseCard, AchievementBadge } from '../components/features';
import { useCourseStore } from '../stores/courseStore';
import { useAchievementStore } from '../stores/achievementStore';
import { ArrowRight, Sparkles, TrendingUp, Award, Users, BookOpen } from 'lucide-react';

const HomePage: React.FC = () => {
  const { user, isAuthenticated } = useUserStore();
  const { courses } = useCourseStore();
  const { achievements } = useAchievementStore();

  const featuredCourses = courses.slice(0, 3);
  const recentAchievements = achievements.filter((a) => a.unlockedAt).slice(0, 4);

  const stats = [
    { label: '在读学员', value: '50,000+', icon: Users, color: 'text-blue-500' },
    { label: '课程总数', value: '120+', icon: BookOpen, color: 'text-accent' },
    { label: '学习时长', value: '1,200,000小时', icon: TrendingUp, color: 'text-success' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-600 to-primary-700">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full blur-3xl animate-float" />
          <div className="absolute top-40 right-20 w-48 h-48 bg-accent rounded-full blur-3xl animate-float animate-delay-200" />
          <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-success rounded-full blur-3xl animate-float animate-delay-400" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-6xl font-serif font-bold text-white leading-tight">
              开启你的
              <span className="block text-accent">多语种学习之旅</span>
            </h1>
            <p className="mt-6 text-xl text-white/80 leading-relaxed">
              沉浸式语言学习体验，涵盖英语、日语、韩语等主流语言。通过AI驱动的个性化学习路径，让语言学习变得有趣、个性化且可量化追踪。
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              {isAuthenticated ? (
                <Link to="/courses" className="btn-accent text-lg px-8 py-4">
                  继续学习
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              ) : (
                <>
                  <Link to="/register" className="btn-accent text-lg px-8 py-4">
                    免费开始学习
                    <ArrowRight className="ml-2" size={20} />
                  </Link>
                  <Link to="/courses" className="btn-outline border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-4">
                    浏览课程
                  </Link>
                </>
              )}
            </div>
          </div>

          {isAuthenticated && user && (
            <div className="mt-12 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-accent-500 flex items-center justify-center text-2xl font-bold text-white">
                  {user.nickname.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-white/60 text-sm">欢迎回来，</p>
                  <p className="text-white text-xl font-medium">{user.nickname}</p>
                </div>
                <div className="ml-auto text-right">
                  <p className="text-accent text-2xl font-bold">🔥 {user.streak}天</p>
                  <p className="text-white/60 text-sm">连续学习</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <Icon size={32} className={`mx-auto ${stat.color}`} />
                  <p className="mt-2 text-2xl lg:text-3xl font-bold text-text">{stat.value}</p>
                  <p className="text-sm text-text-light">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Language Selection */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="section-title">选择你的学习语言</h2>
              <p className="text-text-light">从英语、日语、韩语开始，开启语言学习之旅</p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <LanguageCard
              language="en"
              enrolledCount={28500}
              description="全球通用语言，商务、留学、旅行必备。从日常会话到商务英语全面覆盖。"
            />
            <LanguageCard
              language="ja"
              enrolledCount={19800}
              description="日语能力考试(JLPT)备考首选，动漫、日剧、日本旅游日语一网打尽。"
            />
            <LanguageCard
              language="ko"
              enrolledCount={15600}
              description="韩语能力考试(TOPIK)备考资料，K-pop、韩国文化、韩剧字幕组速成。"
            />
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="section-title">精选课程</h2>
              <p className="text-text-light">由专业语言教育团队打造的优质课程</p>
            </div>
            <Link
              to="/courses"
              className="flex items-center gap-2 text-primary hover:text-primary-600 transition-colors"
            >
              查看全部
              <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">为什么选择 LinguaFlow？</h2>
            <p className="text-text-light max-w-2xl mx-auto">
              我们融合了先进的教育科技和科学的语言学习方法，为你打造最佳学习体验
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '📚', title: '分级课程体系', desc: '从零基础到精通，循序渐进的学习路径' },
              { icon: '🎯', title: '互动式学习', desc: '词汇记忆、语法练习、口语跟读、听力训练' },
              { icon: '📊', title: '进度追踪', desc: '可视化学习数据，实时掌握学习状态' },
              { icon: '🏆', title: '成就激励', desc: '徽章、排行榜、连续学习奖励' },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="font-serif font-bold text-lg text-text mb-2">{feature.title}</h3>
                <p className="text-sm text-text-light">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Achievements */}
      {isAuthenticated && recentAchievements.length > 0 && (
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="section-title">最近成就</h2>
                <p className="text-text-light">继续加油，解锁更多成就</p>
              </div>
              <Link
                to="/achievements"
                className="flex items-center gap-2 text-primary hover:text-primary-600 transition-colors"
              >
                查看全部
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {recentAchievements.map((achievement) => (
                <AchievementBadge key={achievement.id} achievement={achievement} size="lg" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      {!isAuthenticated && (
        <section className="py-16 lg:py-24 bg-primary">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Sparkles size={48} className="text-accent mx-auto mb-6" />
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white mb-4">
              准备好开始学习了吗？
            </h2>
            <p className="text-white/80 text-lg mb-8">
              加入超过50,000名学习者，开始你的多语种学习之旅
            </p>
            <Link to="/register" className="btn-accent text-lg px-10 py-4">
              立即免费注册
            </Link>
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;
