import { create } from 'zustand';
import { Blog, User, Comment } from '@/types/blog';

interface BlogStore {
  blogs: Blog[];
  currentUser: User;
  searchQuery: string;
  selectedTags: string[];
  
  // Actions
  addBlog: (blog: Omit<Blog, 'id' | 'createdAt' | 'updatedAt' | 'likes' | 'isLiked' | 'comments'>) => void;
  updateBlog: (id: string, updates: Partial<Blog>) => void;
  deleteBlog: (id: string) => void;
  toggleLike: (blogId: string) => void;
  addComment: (blogId: string, content: string) => void;
  toggleCommentLike: (blogId: string, commentId: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedTags: (tags: string[]) => void;
  updateUser: (updates: Partial<User>) => void;
}

// Mock data
const mockUser: User = {
  id: '1',
  name: 'Alex Johnson',
  email: 'alex@blogview.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
  bio: 'Passionate writer and tech enthusiast. Love sharing insights about web development and design.',
  joinedAt: new Date('2023-01-15'),
  blogCount: 12,
  totalLikes: 234
};

const mockBlogs: Blog[] = [
  {
    id: '1',
    title: 'Building Modern Web Applications with React and TypeScript',
    content: '<p>React and TypeScript together create a powerful combination for building robust web applications. In this comprehensive guide, we\'ll explore...</p>',
    excerpt: 'Learn how to leverage React and TypeScript to build scalable, type-safe web applications with better developer experience.',
    author: mockUser,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    tags: ['React', 'TypeScript', 'Web Development'],
    likes: 42,
    isLiked: false,
    comments: [],
    readTime: 8,
    coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop'
  },
  {
    id: '2',
    title: 'The Future of CSS: New Features and Best Practices',
    content: '<p>CSS continues to evolve with exciting new features that make styling more powerful and intuitive. Let\'s dive into the latest...</p>',
    excerpt: 'Explore the latest CSS features including container queries, CSS Grid improvements, and modern layout techniques.',
    author: mockUser,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    tags: ['CSS', 'Web Design', 'Frontend'],
    likes: 28,
    isLiked: true,
    comments: [],
    readTime: 6,
    coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop'
  }
];

export const useBlogStore = create<BlogStore>((set, get) => ({
  blogs: mockBlogs,
  currentUser: mockUser,
  searchQuery: '',
  selectedTags: [],

  addBlog: (blogData) => set((state) => {
    const newBlog: Blog = {
      ...blogData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
      likes: 0,
      isLiked: false,
      comments: [],
    };
    
    return {
      blogs: [newBlog, ...state.blogs],
      currentUser: {
        ...state.currentUser,
        blogCount: state.currentUser.blogCount + 1
      }
    };
  }),

  updateBlog: (id, updates) => set((state) => ({
    blogs: state.blogs.map(blog => 
      blog.id === id 
        ? { ...blog, ...updates, updatedAt: new Date() }
        : blog
    )
  })),

  deleteBlog: (id) => set((state) => ({
    blogs: state.blogs.filter(blog => blog.id !== id),
    currentUser: {
      ...state.currentUser,
      blogCount: Math.max(0, state.currentUser.blogCount - 1)
    }
  })),

  toggleLike: (blogId) => set((state) => ({
    blogs: state.blogs.map(blog => 
      blog.id === blogId 
        ? { 
            ...blog, 
            likes: blog.isLiked ? blog.likes - 1 : blog.likes + 1,
            isLiked: !blog.isLiked 
          }
        : blog
    )
  })),

  addComment: (blogId, content) => set((state) => {
    const newComment: Comment = {
      id: Date.now().toString(),
      content,
      author: state.currentUser,
      createdAt: new Date(),
      likes: 0,
      isLiked: false
    };

    return {
      blogs: state.blogs.map(blog => 
        blog.id === blogId 
          ? { ...blog, comments: [newComment, ...blog.comments] }
          : blog
      )
    };
  }),

  toggleCommentLike: (blogId, commentId) => set((state) => ({
    blogs: state.blogs.map(blog => 
      blog.id === blogId 
        ? {
            ...blog,
            comments: blog.comments.map(comment =>
              comment.id === commentId
                ? {
                    ...comment,
                    likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1,
                    isLiked: !comment.isLiked
                  }
                : comment
            )
          }
        : blog
    )
  })),

  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setSelectedTags: (tags) => set({ selectedTags: tags }),

  updateUser: (updates) => set((state) => ({
    currentUser: { ...state.currentUser, ...updates }
  })),
}));