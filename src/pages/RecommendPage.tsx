import React from 'react';
import { Link } from 'react-router-dom';
import { useCourseStore } from '../stores/courseStore';
import { useProgressStore } from '../stores/progressStore';
import { CourseCard } from '../components/features';
import { Card, CardContent } from '../components/ui';
import { CircularProgress } from '../components/ui';
import { Sparkles, TrendingUp, Target, BookOpen, ArrowRight } from 'lucide-react';

const RecommendPage: React.FC = () => {
  const { courses } = useCourseStore();
  const { totalWordsLearned, totalExercisesCompleted } = useProgressStore();

  const weaknesses = [
    { type: 'vocabulary', label: '词汇', score: 65, suggestion: '建议加强词汇记忆训练' },
    { type: 'grammar', label: '语法', score: 45, suggestion: '语法基础需要加强' },
    { type: 'speaking', label: '口语', score: 30, suggestion: '多进行跟读练习' },
    { type: 'listening', label: '听力', score: 55, suggestion: '增加听力输入量' },
  ];

  const recommendedCourses = courses.filter((c) => c.language === 'en').slice(0, 2);

  const sortedWeaknesses = [...weaknesses].sort((a, b) => a.score - b.score);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-primary">个性化推荐</h1>
        <p className="mt-2 text-text-light">基于你的学习数据，定制专属学习路径</p>
      </div>

      {/* AI Analysis */}
      <Card className="mb-8 overflow-hidden">
        <div className="bg-gradient-to-r from-primary to-primary-600 p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles size={28} />
            <h2 className="text-xl font-serif font-bold">AI 学习诊断</h2>
          </div>
          <p className="text-white/80 leading-relaxed">
            通过分析你的学习数据，我们发现你的<span className="text-accent font-medium">语法</span>和<span className="text-accent font-medium">口语</span>
            是当前最需要加强的部分。建议优先进行针对性的强化训练。
          </p>
        </div>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            {sortedWeaknesses.map((weak) => (
              <div key={weak.type} className="p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-text">{weak.label}</span>
                  <span className="text-sm text-text-light">{weak.score}%</span>
                </div>
                <CircularProgress value={weak.score} size={60} strokeWidth={5} color="accent" />
                <p className="mt-3 text-xs text-text-light">{weak.suggestion}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Learning Path */}
      <div className="mb-8">
        <h2 className="section-title">推荐学习路径</h2>
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />
          <div className="space-y-6">
            {[
              { step: 1, title: '夯实语法基础', desc: '完成基础语法模块学习', icon: BookOpen, color: 'bg-blue-500' },
              { step: 2, title: '强化口语练习', desc: '每天进行15分钟跟读训练', icon: Target, color: 'bg-green-500' },
              { step: 3, title: '提升听力理解', desc: '完成听力强化系列课程', icon: TrendingUp, color: 'bg-purple-500' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="relative flex items-center gap-6">
                  <div
                    className={`relative z-10 w-12 h-12 ${item.color} rounded-full flex items-center justify-center text-white shadow-lg`}
                  >
                    <Icon size={24} />
                  </div>
                  <div className="flex-1 bg-white rounded-xl shadow-md p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-text">第{item.step}步：{item.title}</h3>
                        <p className="text-sm text-text-light mt-1">{item.desc}</p>
                      </div>
                      <Link
                        to="/courses"
                        className="text-primary hover:text-primary-600 transition-colors"
                      >
                        开始 →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recommended Courses */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="section-title mb-0">根据你的目标推荐</h2>
          <Link
            to="/courses"
            className="flex items-center gap-2 text-primary hover:text-primary-600 transition-colors"
          >
            查看全部
            <ArrowRight size={18} />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {recommendedCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecommendPage;
