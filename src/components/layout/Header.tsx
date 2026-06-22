import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useUserStore } from '../../stores/userStore';
import {
  Home,
  BookOpen,
  BarChart3,
  Sparkles,
  Users,
  Award,
  User,
  LogOut,
  Menu,
  X,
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

export const Header: React.FC = () => {
  const location = useLocation();
  const { user, isAuthenticated, logout } = useUserStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <span className="font-serif font-bold text-xl text-primary hidden sm:block">
                LinguaFlow
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-primary/10 text-primary font-medium'
                        : 'text-text-light hover:bg-gray-100 hover:text-text'
                    }`}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated && user ? (
              <>
                <div className="hidden sm:flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-medium text-text">{user.nickname}</p>
                    <p className="text-xs text-text-light">Lv.{user.level}</p>
                  </div>
                  <Link
                    to="/profile"
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-accent-500 flex items-center justify-center text-white font-medium hover:shadow-lg hover:shadow-accent/30 transition-all"
                  >
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.nickname}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      user.nickname.charAt(0).toUpperCase()
                    )}
                  </Link>
                </div>
                <button
                  onClick={logout}
                  className="p-2 text-text-light hover:text-primary transition-colors"
                  title="退出登录"
                >
                  <LogOut size={20} />
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-outline py-2 px-4 text-sm">
                  登录
                </Link>
                <Link to="/register" className="btn-primary py-2 px-4 text-sm">
                  注册
                </Link>
              </div>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-text-light"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-slide-down">
          <nav className="px-4 py-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-primary/10 text-primary font-medium'
                      : 'text-text-light hover:bg-gray-100'
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            {isAuthenticated && (
              <Link
                to="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-text-light hover:bg-gray-100"
              >
                <User size={20} />
                <span>个人中心</span>
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};
