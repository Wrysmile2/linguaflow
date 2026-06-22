import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  BookOpen,
  BarChart3,
  Sparkles,
  Users,
  Award,
  Settings,
  ChevronLeft,
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { path: '/', label: '首页', icon: Home },
  { path: '/courses', label: '课程中心', icon: BookOpen },
  { path: '/progress', label: '学习进度', icon: BarChart3 },
  { path: '/recommend', label: '推荐学习', icon: Sparkles },
  { path: '/community', label: '社区', icon: Users },
  { path: '/achievements', label: '成就', icon: Award },
];

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed = false, onToggle }) => {
  const location = useLocation();

  return (
    <aside
      className={`fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white border-r border-gray-100 transition-all duration-300 z-40 ${
        collapsed ? 'w-16' : 'w-56'
      }`}
    >
      <div className="flex flex-col h-full">
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'text-text-light hover:bg-gray-100 hover:text-text'
                }`}
              >
                <Icon size={20} className={isActive ? '' : 'group-hover:scale-110 transition-transform'} />
                {!collapsed && (
                  <span className={`font-medium ${isActive ? '' : ''}`}>{item.label}</span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="px-3 py-4 border-t border-gray-100">
          <Link
            to="/profile"
            className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
              location.pathname === '/profile'
                ? 'bg-primary text-white'
                : 'text-text-light hover:bg-gray-100 hover:text-text'
            }`}
          >
            <Settings size={20} />
            {!collapsed && <span className="font-medium">设置</span>}
          </Link>
        </div>

        <button
          onClick={onToggle}
          className="absolute -right-3 top-20 w-6 h-6 bg-white border border-gray-200 rounded-full shadow-sm flex items-center justify-center hover:shadow-md transition-shadow"
        >
          <ChevronLeft
            size={14}
            className={`transition-transform ${collapsed ? 'rotate-180' : ''}`}
          />
        </button>
      </div>
    </aside>
  );
};
