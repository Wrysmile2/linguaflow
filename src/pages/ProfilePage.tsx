import React from 'react';
import { useUserStore } from '../stores/userStore';
import { Button, Card, CardContent } from '../components/ui';
import { CircularProgress } from '../components/ui/Progress';
import { User, Mail, Globe, Calendar, Award, Edit2 } from 'lucide-react';

const ProfilePage: React.FC = () => {
  const { user } = useUserStore();

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <p className="text-text-light">请先登录</p>
      </div>
    );
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const languageLabels = {
    en: '英语',
    ja: '日语',
    ko: '韩语',
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-primary">个人中心</h1>
        <p className="mt-2 text-text-light">管理你的个人信息和设置</p>
      </div>

      {/* Profile Header */}
      <Card className="mb-8 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-primary to-primary-600" />
        <CardContent className="relative -mt-16">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-32 h-32 rounded-2xl bg-white shadow-lg overflow-hidden border-4 border-white">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.nickname}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-accent to-accent-500 flex items-center justify-center text-5xl font-bold text-white">
                  {user.nickname.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-2xl font-serif font-bold text-text">{user.nickname}</h2>
              <p className="text-text-light">{languageLabels[user.targetLanguage]}学习者</p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-4 mt-4">
                <div className="flex items-center gap-2 text-sm text-text-light">
                  <Award size={16} />
                  <span>等级 {user.level}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-text-light">
                  <Calendar size={16} />
                  <span>加入于 {formatDate(user.createdAt)}</span>
                </div>
              </div>
            </div>
            <Button variant="outline">
              <Edit2 size={18} className="mr-2" />
              编辑资料
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="text-center py-6">
            <p className="text-3xl font-bold text-primary">{user.level}</p>
            <p className="text-sm text-text-light mt-1">当前等级</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center py-6">
            <p className="text-3xl font-bold text-accent">{user.exp}</p>
            <p className="text-sm text-text-light mt-1">经验值</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center py-6">
            <p className="text-3xl font-bold text-success">{user.streak}</p>
            <p className="text-sm text-text-light mt-1">连续天数</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center py-6">
            <p className="text-3xl font-bold text-purple-500">
              {Math.floor(user.exp / 500)}/{user.level + 1}
            </p>
            <p className="text-sm text-text-light mt-1">升级进度</p>
          </CardContent>
        </Card>
      </div>

      {/* Account Settings */}
      <Card>
        <CardContent>
          <h3 className="font-serif font-bold text-lg text-text mb-6">账号设置</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-4">
                <User size={20} className="text-text-light" />
                <span className="text-text">昵称</span>
              </div>
              <span className="text-text-light">{user.nickname}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-4">
                <Mail size={20} className="text-text-light" />
                <span className="text-text">邮箱</span>
              </div>
              <span className="text-text-light">{user.email}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-4">
                <Globe size={20} className="text-text-light" />
                <span className="text-text">目标语言</span>
              </div>
              <span className="text-text-light">{languageLabels[user.targetLanguage]}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfilePage;
