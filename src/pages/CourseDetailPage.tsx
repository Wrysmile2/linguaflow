import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCourseStore } from '../stores/courseStore';
import { useUserStore } from '../stores/userStore';
import { LanguageBadge, LevelBadge } from '../components/ui/Badge';
import { Button, CircularProgress } from '../components/ui';
import { Clock, Users, BookOpen, PlayCircle, CheckCircle, Lock } from 'lucide-react';

const CourseDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { courses, enrollCourse } = useCourseStore();
  const { isAuthenticated } = useUserStore();

  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-medium text-text">课程未找到</h2>
        <Link to="/courses" className="btn-primary mt-4">
          返回课程中心
        </Link>
      </div>
    );
  }

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    return hours > 0 ? `${hours}小时` : `${minutes}分钟`;
  };

  const completedModules = course.chapters.reduce(
    (acc, ch) => acc + ch.modules.filter((m) => m.completed).length,
    0
  );
  const totalModules = course.chapters.reduce((acc, ch) => acc + ch.modules.length, 0);

  const handleEnroll = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    enrollCourse(course.id);
  };

  const handleStartModule = (courseId: string, moduleId: string) => {
    navigate(`/learn/${courseId}/${moduleId}`);
  };

  const moduleTypeLabels = {
    vocabulary: '词汇记忆',
    grammar: '语法练习',
    speaking: '口语跟读',
    listening: '听力训练',
  };

  const moduleTypeIcons = {
    vocabulary: '📚',
    grammar: '✍️',
    speaking: '🎤',
    listening: '👂',
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Hero */}
      <div className="relative h-64 lg:h-80 rounded-2xl overflow-hidden mb-8">
        <img
          src={course.imageUrl}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
          <div className="flex flex-wrap gap-2 mb-3">
            <LanguageBadge language={course.language} />
            <LevelBadge level={course.level} />
          </div>
          <h1 className="text-2xl lg:text-4xl font-serif font-bold text-white">
            {course.title}
          </h1>
          <p className="mt-2 text-white/80 max-w-2xl">{course.description}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Course Info */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="font-serif font-bold text-xl text-text mb-4">课程信息</h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <Clock className="mx-auto text-primary mb-2" size={24} />
                <p className="font-medium text-text">{formatDuration(course.totalDuration)}</p>
                <p className="text-sm text-text-light">总时长</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <Users className="mx-auto text-accent mb-2" size={24} />
                <p className="font-medium text-text">{course.enrolledCount.toLocaleString()}</p>
                <p className="text-sm text-text-light">在学人数</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <BookOpen className="mx-auto text-success mb-2" size={24} />
                <p className="font-medium text-text">{course.chapters.length}</p>
                <p className="text-sm text-text-light">章节数</p>
              </div>
            </div>
          </div>

          {/* Chapters */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="font-serif font-bold text-xl text-text">课程章节</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {course.chapters.map((chapter, chIndex) => (
                <div key={chapter.id} className="p-6">
                  <h3 className="font-medium text-text mb-4">
                    第{chIndex + 1}章：{chapter.title}
                  </h3>
                  <div className="space-y-2">
                    {chapter.modules.map((module) => (
                      <button
                        key={module.id}
                        onClick={() => handleStartModule(course.id, module.id)}
                        className="w-full flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left"
                      >
                        <span className="text-2xl">{moduleTypeIcons[module.type]}</span>
                        <div className="flex-1">
                          <p className="font-medium text-text">{module.title}</p>
                          <p className="text-sm text-text-light">
                            {moduleTypeLabels[module.type]} · {module.duration}分钟
                          </p>
                        </div>
                        {module.completed ? (
                          <CheckCircle size={24} className="text-success" />
                        ) : (
                          <PlayCircle size={24} className="text-primary" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-md p-6 sticky top-24">
            {course.progress !== undefined && course.progress > 0 ? (
              <>
                <div className="text-center mb-6">
                  <CircularProgress value={course.progress} size={100} strokeWidth={8} />
                  <p className="mt-4 font-medium text-text">学习进度</p>
                  <p className="text-sm text-text-light">
                    已完成 {completedModules}/{totalModules} 个模块
                  </p>
                </div>
                <Button
                  onClick={() => {
                    const nextModule = course.chapters
                      .flatMap((ch) => ch.modules)
                      .find((m) => !m.completed);
                    if (nextModule) {
                      handleStartModule(course.id, nextModule.id);
                    }
                  }}
                  className="w-full"
                  variant="accent"
                >
                  继续学习
                </Button>
              </>
            ) : (
              <>
                <div className="text-center mb-6">
                  <p className="text-4xl font-bold text-primary">免费</p>
                  <p className="text-sm text-text-light mt-1">课程可免费加入学习</p>
                </div>
                <Button onClick={handleEnroll} className="w-full" variant="accent">
                  加入学习
                </Button>
              </>
            )}

            <div className="mt-6 pt-6 border-t border-gray-100">
              <p className="text-sm text-text-light mb-3">你将学到：</p>
              <ul className="space-y-2">
                {[
                  '系统化的语言知识体系',
                  '实用的日常对话技巧',
                  '科学的记忆学习方法',
                  '沉浸式听说读写的训练',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-text">
                    <CheckCircle size={16} className="text-success flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;
