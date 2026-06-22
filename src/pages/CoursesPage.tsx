import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCourseStore } from '../stores/courseStore';
import { CourseCard } from '../components/features';
import { LanguageBadge, LevelBadge } from '../components/ui/Badge';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import type { Language, Level } from '../types';

const CoursesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { courses, filterCourses } = useCourseStore();

  const languageFilter = searchParams.get('language') as Language | null;
  const levelFilter = searchParams.get('level') as Level | null;
  const searchQuery = searchParams.get('q') || '';

  const [showFilters, setShowFilters] = useState(false);

  const filteredCourses = filterCourses(languageFilter || undefined, levelFilter || undefined)
    .filter((course) =>
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const languages: { value: Language | null; label: string }[] = [
    { value: null, label: '全部语言' },
    { value: 'en', label: '英语' },
    { value: 'ja', label: '日语' },
    { value: 'ko', label: '韩语' },
  ];

  const levels: { value: Level | null; label: string }[] = [
    { value: null, label: '全部级别' },
    { value: 'beginner', label: '初级' },
    { value: 'intermediate', label: '中级' },
    { value: 'advanced', label: '高级' },
  ];

  const updateFilter = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-primary">课程中心</h1>
        <p className="mt-2 text-text-light">浏览我们的多语种课程，找到适合你的学习内容</p>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white rounded-2xl shadow-md p-4 mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-light" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => updateFilter('q', e.target.value || null)}
              placeholder="搜索课程..."
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors lg:hidden"
          >
            <SlidersHorizontal size={20} />
            筛选
          </button>
        </div>

        <div className={`mt-4 pt-4 border-t border-gray-100 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <div className="flex flex-wrap gap-4">
            <div>
              <label className="block text-sm font-medium text-text-light mb-2">语言</label>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.label}
                    onClick={() => updateFilter('language', lang.value)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      languageFilter === lang.value
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-text-light hover:bg-gray-200'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-light mb-2">级别</label>
              <div className="flex flex-wrap gap-2">
                {levels.map((level) => (
                  <button
                    key={level.label}
                    onClick={() => updateFilter('level', level.value)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      levelFilter === level.value
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-text-light hover:bg-gray-200'
                    }`}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mb-4">
        <p className="text-text-light">
          共找到 <span className="font-medium text-text">{filteredCourses.length}</span> 门课程
        </p>
      </div>

      {filteredCourses.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-md p-12 text-center">
          <Filter size={48} className="mx-auto text-text-light mb-4" />
          <h3 className="text-xl font-medium text-text mb-2">未找到匹配的课程</h3>
          <p className="text-text-light">尝试调整筛选条件或搜索关键词</p>
        </div>
      )}
    </div>
  );
};

export default CoursesPage;
