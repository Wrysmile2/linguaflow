# 多语种在线学习平台 - 技术架构文档

## 1. 架构设计

```mermaid
flowchart TB
    subgraph Frontend["前端层"]
        A[React 18 SPA]
        B[Zustand 状态管理]
        C[React Router 路由]
    end

    subgraph Services["服务层"]
        D[用户服务]
        E[课程服务]
        F[学习服务]
        G[社区服务]
        H[成就服务]
    end

    subgraph Data["数据层"]
        I[LocalStorage 本地存储]
        J[Session Storage]
    end

    Frontend --> Services
    Services --> Data
```

## 2. 技术选型

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 18.x | UI框架 |
| TypeScript | 5.x | 类型安全 |
| Vite | 5.x | 构建工具 |
| Tailwind CSS | 3.x | 样式方案 |
| Zustand | 4.x | 状态管理 |
| React Router | 6.x | 路由管理 |
| Recharts | 2.x | 图表可视化 |
| Lucide React | 最新 | 图标库 |
| React i18next | 最新 | 国际化 |

## 3. 路由定义

| 路由 | 用途 | 组件 |
|------|------|------|
| `/` | 首页 | HomePage |
| `/courses` | 课程中心 | CoursesPage |
| `/courses/:id` | 课程详情 | CourseDetailPage |
| `/learn/:courseId/:moduleId` | 学习模块 | LearningPage |
| `/progress` | 学习进度 | ProgressPage |
| `/recommend` | 个性化推荐 | RecommendPage |
| `/community` | 社区中心 | CommunityPage |
| `/achievements` | 成就系统 | AchievementsPage |
| `/profile` | 个人中心 | ProfilePage |
| `/login` | 登录页 | LoginPage |
| `/register` | 注册页 | RegisterPage |

## 4. 数据模型

### 4.1 用户数据

```typescript
interface User {
  id: string;
  email: string;
  nickname: string;
  avatar?: string;
  targetLanguage: 'en' | 'ja' | 'ko';
  level: number;
  exp: number;
  streak: number;
  createdAt: string;
}
```

### 4.2 课程数据

```typescript
interface Course {
  id: string;
  language: 'en' | 'ja' | 'ko';
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  chapters: Chapter[];
  totalDuration: number;
  enrolledCount: number;
  imageUrl: string;
}

interface Chapter {
  id: string;
  title: string;
  modules: Module[];
}

interface Module {
  id: string;
  type: 'vocabulary' | 'grammar' | 'speaking' | 'listening';
  title: string;
  duration: number;
  completed: boolean;
}
```

### 4.3 学习进度

```typescript
interface LearningProgress {
  userId: string;
  courseId: string;
  moduleId: string;
  score: number;
  completedAt?: string;
  timeSpent: number;
}
```

### 4.4 成就数据

```typescript
interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  progress?: number;
}
```

## 5. 状态管理

使用 Zustand 进行状态管理，分离以下 store：

- **userStore**: 用户信息、登录状态
- **courseStore**: 课程列表、当前课程
- **progressStore**: 学习进度、统计数据
- **achievementStore**: 成就状态、徽章
- **communityStore**: 社区帖子、评论

## 6. Mock 数据

所有数据使用本地 Mock 数据存储在 `/src/data/` 目录：

- `users.ts`: 用户数据
- `courses.ts`: 课程数据
- `achievements.ts`: 成就数据
- `community.ts`: 社区数据

## 7. 页面组件结构

```
src/
├── pages/
│   ├── HomePage.tsx
│   ├── CoursesPage.tsx
│   ├── CourseDetailPage.tsx
│   ├── LearningPage.tsx
│   ├── ProgressPage.tsx
│   ├── RecommendPage.tsx
│   ├── CommunityPage.tsx
│   ├── AchievementsPage.tsx
│   ├── ProfilePage.tsx
│   ├── LoginPage.tsx
│   └── RegisterPage.tsx
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   └── Progress.tsx
│   └── features/
│       ├── LanguageCard.tsx
│       ├── CourseCard.tsx
│       ├── ModuleCard.tsx
│       ├── VocabularyCard.tsx
│       ├── GrammarExercise.tsx
│       ├── SpeakingPractice.tsx
│       ├── ListeningPlayer.tsx
│       ├── AchievementBadge.tsx
│       └── ProgressChart.tsx
```
