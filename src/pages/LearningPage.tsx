import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCourseStore } from '../stores/courseStore';
import { useProgressStore } from '../stores/progressStore';
import { useUserStore } from '../stores/userStore';
import { VocabularyCard, GrammarExercise, ListeningPlayer, SpeakingPractice } from '../components/features';
import { mockVocabulary, mockGrammar, mockListening, mockSpeaking } from '../data/courses';
import { Button, CircularProgress } from '../components/ui';
import { ArrowLeft, ArrowRight, CheckCircle, BookOpen } from 'lucide-react';
import type { ModuleType } from '../types';

const LearningPage: React.FC = () => {
  const { courseId, moduleId } = useParams<{ courseId: string; moduleId: string }>();
  const navigate = useNavigate();
  const { courses } = useCourseStore();
  const { addProgress } = useProgressStore();
  const { isAuthenticated, addExp } = useUserStore();

  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const course = courses.find((c) => c.id === courseId);
  const module = course?.chapters.flatMap((ch) => ch.modules).find((m) => m.id === moduleId);

  useEffect(() => {
    if (module?.completed) {
      setIsCompleted(true);
    }
  }, [module]);

  if (!course || !module) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-medium text-text">模块未找到</h2>
        <Button onClick={() => navigate('/courses')} className="mt-4">
          返回课程中心
        </Button>
      </div>
    );
  }

  const moduleTypeLabels: Record<ModuleType, string> = {
    vocabulary: '词汇记忆',
    grammar: '语法练习',
    speaking: '口语跟读',
    listening: '听力训练',
  };

  const handleComplete = () => {
    setIsCompleted(true);
    addProgress({
      courseId,
      moduleId: module.id,
      score: 85,
      timeSpent: module.duration * 60,
    });
    if (isAuthenticated) {
      addExp(20);
    }
  };

  const handleNext = () => {
    const allModules = course.chapters.flatMap((ch) => ch.modules);
    const currentIndex = allModules.findIndex((m) => m.id === moduleId);
    if (currentIndex < allModules.length - 1) {
      const nextModule = allModules[currentIndex + 1];
      navigate(`/learn/${courseId}/${nextModule.id}`);
      setCurrentStep(0);
      setIsCompleted(false);
    } else {
      navigate(`/courses/${courseId}`);
    }
  };

  const handlePrevious = () => {
    const allModules = course.chapters.flatMap((ch) => ch.modules);
    const currentIndex = allModules.findIndex((m) => m.id === moduleId);
    if (currentIndex > 0) {
      const prevModule = allModules[currentIndex - 1];
      navigate(`/learn/${courseId}/${prevModule.id}`);
      setCurrentStep(0);
      setIsCompleted(false);
    }
  };

  const renderModuleContent = () => {
    switch (module.type) {
      case 'vocabulary':
        const vocabItem = mockVocabulary[currentStep % mockVocabulary.length];
        return (
          <div className="max-w-md mx-auto">
            <VocabularyCard item={vocabItem} />
            <div className="mt-6 text-center">
              <p className="text-text-light mb-4">
                第 {currentStep + 1} / {mockVocabulary.length} 个词汇
              </p>
              <div className="flex justify-center gap-4">
                <Button
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  variant="outline"
                >
                  上一个
                </Button>
                <Button
                  onClick={() => setCurrentStep((s) => (s + 1) % mockVocabulary.length)}
                  variant="accent"
                >
                  下一个
                </Button>
              </div>
            </div>
          </div>
        );

      case 'grammar':
        const grammarItem = mockGrammar[currentStep % mockGrammar.length];
        return (
          <div className="max-w-2xl mx-auto">
            <GrammarExercise rule={grammarItem} />
          </div>
        );

      case 'listening':
        const listeningItem = mockListening[currentStep % mockListening.length];
        return (
          <div className="max-w-2xl mx-auto">
            <ListeningPlayer item={listeningItem} />
          </div>
        );

      case 'speaking':
        const speakingItem = mockSpeaking[currentStep % mockSpeaking.length];
        return (
          <div className="max-w-2xl mx-auto">
            <SpeakingPractice item={speakingItem} />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate(`/courses/${courseId}`)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft size={24} className="text-text" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-serif font-bold text-primary">
            {moduleTypeLabels[module.type]}
          </h1>
          <p className="text-text-light">{course.title} · {module.title}</p>
        </div>
        <CircularProgress value={isCompleted ? 100 : 0} size={48} strokeWidth={4} />
      </div>

      {/* Progress */}
      <div className="bg-white rounded-xl p-4 mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-text-light">学习进度</span>
          <span className="text-sm font-medium text-primary">
            {isCompleted ? '已完成' : '进行中'}
          </span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: isCompleted ? '100%' : '30%' }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="mb-8">{renderModuleContent()}</div>

      {/* Actions */}
      <div className="flex items-center justify-between bg-white rounded-xl p-4">
        <Button
          onClick={handlePrevious}
          variant="outline"
          disabled={course.chapters.flatMap((ch) => ch.modules)[0].id === moduleId}
        >
          <ArrowLeft size={18} className="mr-2" />
          上一个
        </Button>

        {!isCompleted ? (
          <Button onClick={handleComplete} variant="accent">
            <CheckCircle size={18} className="mr-2" />
            完成学习
          </Button>
        ) : (
          <Button onClick={handleNext} variant="accent">
            下一个
            <ArrowRight size={18} className="ml-2" />
          </Button>
        )}
      </div>
    </div>
  );
};

export default LearningPage;
