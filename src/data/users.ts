import type { User } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'user@example.com',
    nickname: '语言爱好者',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1',
    targetLanguage: 'en',
    level: 3,
    exp: 1250,
    streak: 7,
    createdAt: '2024-01-15T08:00:00Z',
  },
  {
    id: '2',
    email: 'alice@example.com',
    nickname: 'Alice学习小站',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice',
    targetLanguage: 'ja',
    level: 5,
    exp: 3200,
    streak: 21,
    createdAt: '2023-11-20T08:00:00Z',
  },
  {
    id: '3',
    email: 'bob@example.com',
    nickname: '韩语达人Bob',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bob',
    targetLanguage: 'ko',
    level: 2,
    exp: 580,
    streak: 3,
    createdAt: '2024-03-01T08:00:00Z',
  },
];

export const currentUser: User = mockUsers[0];
