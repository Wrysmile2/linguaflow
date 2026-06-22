import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CommunityPost, Comment } from '../types';
import { mockPosts, mockComments } from '../data/community';

interface CommunityState {
  posts: CommunityPost[];
  comments: Comment[];
  selectedTag: string | null;
  addPost: (post: Omit<CommunityPost, 'id' | 'createdAt' | 'likes' | 'comments'>) => void;
  likePost: (postId: string) => void;
  addComment: (comment: Omit<Comment, 'id' | 'createdAt'>) => void;
  setSelectedTag: (tag: string | null) => void;
  getPostById: (postId: string) => CommunityPost | undefined;
  getCommentsByPostId: (postId: string) => Comment[];
}

export const useCommunityStore = create<CommunityState>()(
  persist(
    (set, get) => ({
      posts: mockPosts,
      comments: mockComments,
      selectedTag: null,

      addPost: (postData) => {
        const newPost: CommunityPost = {
          ...postData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          likes: 0,
          comments: 0,
        };
        set((state) => ({
          posts: [newPost, ...state.posts],
        }));
      },

      likePost: (postId: string) => {
        const { posts } = get();
        set({
          posts: posts.map((p) =>
            p.id === postId
              ? {
                  ...p,
                  likes: p.liked ? p.likes - 1 : p.likes + 1,
                  liked: !p.liked,
                }
              : p
          ),
        });
      },

      addComment: (commentData) => {
        const newComment: Comment = {
          ...commentData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          comments: [...state.comments, newComment],
          posts: state.posts.map((p) =>
            p.id === commentData.postId
              ? { ...p, comments: p.comments + 1 }
              : p
          ),
        }));
      },

      setSelectedTag: (tag: string | null) => {
        set({ selectedTag: tag });
      },

      getPostById: (postId: string) => {
        return get().posts.find((p) => p.id === postId);
      },

      getCommentsByPostId: (postId: string) => {
        return get().comments.filter((c) => c.postId === postId);
      },
    }),
    {
      name: 'community-storage',
    }
  )
);
