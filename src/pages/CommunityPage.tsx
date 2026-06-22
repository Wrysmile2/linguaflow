import React, { useState } from 'react';
import { useCommunityStore } from '../stores/communityStore';
import { useUserStore } from '../stores/userStore';
import { LanguageBadge, TagBadge, Button } from '../components/ui';
import { Card, CardContent } from '../components/ui/Card';
import { Heart, MessageCircle, Share2, MoreHorizontal, Send } from 'lucide-react';
import type { Language } from '../types';

const CommunityPage: React.FC = () => {
  const { posts, likePost, selectedTag, setSelectedTag } = useCommunityStore();
  const { user, isAuthenticated } = useUserStore();

  const [newPostLanguage, setNewPostLanguage] = useState<Language>('en');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [showNewPost, setShowNewPost] = useState(false);

  const allTags = Array.from(new Set(posts.flatMap((p) => p.tags)));

  const filteredPosts = selectedTag
    ? posts.filter((p) => p.tags.includes(selectedTag))
    : posts;

  const handleSubmitPost = () => {
    if (!isAuthenticated || !user || !newPostTitle || !newPostContent) return;

    const { addPost } = useCommunityStore.getState();
    addPost({
      userId: user.id,
      userNickname: user.nickname,
      userAvatar: user.avatar,
      language: newPostLanguage,
      title: newPostTitle,
      content: newPostContent,
      tags: [newPostLanguage === 'en' ? '英语' : newPostLanguage === 'ja' ? '日语' : '韩语'],
    });

    setNewPostTitle('');
    setNewPostContent('');
    setShowNewPost(false);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return '刚刚';
    if (hours < 24) return `${hours}小时前`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}天前`;
    return `${date.getMonth() + 1}/${date.getDate()}`;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-primary">社区中心</h1>
          <p className="mt-2 text-text-light">与学习伙伴交流，分享学习心得</p>
        </div>
        {isAuthenticated && (
          <Button onClick={() => setShowNewPost(!showNewPost)} variant="accent">
            {showNewPost ? '取消' : '发布帖子'}
          </Button>
        )}
      </div>

      {/* New Post Form */}
      {showNewPost && isAuthenticated && (
        <Card className="mb-8">
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-4">
                {(['en', 'ja', 'ko'] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setNewPostLanguage(lang)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      newPostLanguage === lang
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-text-light hover:bg-gray-200'
                    }`}
                  >
                    <LanguageBadge language={lang} />
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={newPostTitle}
                onChange={(e) => setNewPostTitle(e.target.value)}
                placeholder="帖子标题..."
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
              <textarea
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="分享你的学习心得..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
              />
              <Button onClick={handleSubmitPost} className="w-full" variant="accent">
                <Send size={18} className="mr-2" />
                发布
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tags Filter */}
      <div className="bg-white rounded-xl p-4 mb-6 overflow-x-auto">
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedTag(null)}
            className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              selectedTag === null
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-text-light hover:bg-gray-200'
            }`}
          >
            全部
          </button>
          {allTags.map((tag) => (
            <TagBadge key={tag} tag={tag} onClick={() => setSelectedTag(tag)} selected={selectedTag === tag} />
          ))}
        </div>
      </div>

      {/* Posts */}
      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <Card key={post.id} className="hover:shadow-lg transition-shadow">
            <CardContent>
              <div className="flex items-start gap-4">
                <img
                  src={post.userAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${post.userId}`}
                  alt={post.userNickname}
                  className="w-12 h-12 rounded-full bg-gray-100"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-text">{post.userNickname}</span>
                    <LanguageBadge language={post.language} size="sm" />
                    <span className="text-sm text-text-light">{formatDate(post.createdAt)}</span>
                  </div>
                  <h3 className="font-serif font-bold text-lg text-text mb-2">{post.title}</h3>
                  <p className="text-text-light whitespace-pre-wrap">{post.content}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {post.tags.map((tag) => (
                      <TagBadge key={tag} tag={tag} />
                    ))}
                  </div>
                  <div className="flex items-center gap-6 mt-4 pt-4 border-t border-gray-100">
                    <button
                      onClick={() => likePost(post.id)}
                      className={`flex items-center gap-2 transition-colors ${
                        post.liked ? 'text-red-500' : 'text-text-light hover:text-red-500'
                      }`}
                    >
                      <Heart size={18} fill={post.liked ? 'currentColor' : 'none'} />
                      <span>{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-2 text-text-light hover:text-primary transition-colors">
                      <MessageCircle size={18} />
                      <span>{post.comments}</span>
                    </button>
                    <button className="flex items-center gap-2 text-text-light hover:text-primary transition-colors ml-auto">
                      <Share2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl shadow-md">
          <MessageCircle size={48} className="mx-auto text-text-light mb-4" />
          <p className="text-text-light">暂无帖子</p>
        </div>
      )}
    </div>
  );
};

export default CommunityPage;
