import type { CommunityPost, Comment, DailyProgress } from '../types';

export const mockPosts: CommunityPost[] = [
  {
    id: 'p1',
    userId: '2',
    userNickname: 'Alice学习小站',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice',
    language: 'ja',
    title: '日语学习3个月心得分享',
    content: '学习日语已经三个月了，从零基础到现在能够进行简单对话，总结一下我的学习经验希望能帮助到大家...\n\n1. 五十音图一定要扎实，我花了整整两周才完全掌握\n2. 不要害怕开口说，哪怕说错了也没人笑话你\n3. 看动漫真的有帮助，但要选择有日语字幕的\n\n大家一起加油！💪',
    likes: 128,
    comments: 45,
    tags: ['日语', '学习心得', '经验分享'],
    createdAt: '2024-03-15T14:30:00Z',
    liked: false,
  },
  {
    id: 'p2',
    userId: '3',
    userNickname: '韩语达人Bob',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bob',
    language: 'ko',
    title: '韩语TOPIK备考资料分享',
    content: '准备TOPIK考试的同学看过来！我整理了一套高频词汇和语法点，需要的可以留言~\n\n主要是针对初级和中级的内容，希望能帮到大家。',
    likes: 256,
    comments: 89,
    tags: ['韩语', 'TOPIK', '备考资料'],
    createdAt: '2024-03-14T09:15:00Z',
    liked: true,
  },
  {
    id: 'p3',
    userId: '1',
    userNickname: '语言爱好者',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1',
    language: 'en',
    title: '推荐一个英语听力练习网站',
    content: '发现了一个特别棒的英语听力练习网站，素材非常丰富，从初级到高级都有。配合LinguaFlow的课程一起使用效果更好！',
    likes: 89,
    comments: 23,
    tags: ['英语', '听力', '工具推荐'],
    createdAt: '2024-03-13T18:45:00Z',
    liked: false,
  },
];

export const mockComments: Comment[] = [
  {
    id: 'c1',
    postId: 'p1',
    userId: '1',
    userNickname: '语言爱好者',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1',
    content: '写得真好！请问你用的教材是哪一本？',
    createdAt: '2024-03-15T15:00:00Z',
  },
  {
    id: 'c2',
    postId: 'p1',
    userId: '2',
    userNickname: 'Alice学习小站',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice',
    content: '用的是《大家的日本语》，配合网课效果不错！',
    createdAt: '2024-03-15T15:30:00Z',
  },
];

export const mockDailyProgress: DailyProgress[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  return {
    date: date.toISOString().split('T')[0],
    minutes: Math.floor(Math.random() * 60) + 10,
    wordsLearned: Math.floor(Math.random() * 20) + 3,
    exercisesCompleted: Math.floor(Math.random() * 10) + 1,
  };
});
