import React from 'react';
import { Link } from 'react-router-dom';
import type { Course } from '../../types';
import { Clock, Users, BookOpen } from 'lucide-react';
import { LanguageBadge, LevelBadge } from '../ui/Badge';
import { Progress, CircularProgress } from '../ui/Progress';

interface CourseCardProps {
  course: Course;
  compact?: boolean;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, compact = false }) => {
  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    return hours > 0 ? `${hours}小时` : `${minutes}分钟`;
  };

  if (compact) {
    return (
      <Link
        to={`/courses/${course.id}`}
        className="flex items-center gap-4 p-4 bg-white rounded-xl hover:shadow-md transition-all duration-200 group"
      >
        <img
          src={course.imageUrl}
          alt={course.title}
          className="w-20 h-20 rounded-lg object-cover"
        />
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-text truncate group-hover:text-primary transition-colors">
            {course.title}
          </h4>
          <div className="flex items-center gap-2 mt-1">
            <LanguageBadge language={course.language} size="sm" />
            <LevelBadge level={course.level} size="sm" />
          </div>
        </div>
        {course.progress !== undefined && course.progress > 0 && (
          <CircularProgress value={course.progress} size={48} strokeWidth={4} />
        )}
      </Link>
    );
  }

  return (
    <Link
      to={`/courses/${course.id}`}
      className="block bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={course.imageUrl}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <LanguageBadge language={course.language} />
        </div>
        <div className="absolute top-3 right-3">
          <LevelBadge level={course.level} />
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-serif font-bold text-lg text-text group-hover:text-primary transition-colors line-clamp-2">
          {course.title}
        </h3>
        <p className="mt-2 text-sm text-text-light line-clamp-2">{course.description}</p>

        <div className="flex items-center gap-4 mt-4 text-sm text-text-light">
          <div className="flex items-center gap-1">
            <Clock size={14} />
            <span>{formatDuration(course.totalDuration)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users size={14} />
            <span>{course.enrolledCount.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1">
            <BookOpen size={14} />
            <span>{course.chapters.length}章节</span>
          </div>
        </div>

        {course.progress !== undefined && course.progress > 0 && (
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-text-light">学习进度</span>
              <span className="font-medium text-primary">{course.progress}%</span>
            </div>
            <Progress value={course.progress} size="sm" />
          </div>
        )}
      </div>
    </Link>
  );
};
