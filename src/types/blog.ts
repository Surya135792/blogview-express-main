export interface Blog {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: User;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
  likes: number;
  isLiked: boolean;
  comments: Comment[];
  readTime: number;
  coverImage?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  joinedAt: Date;
  blogCount: number;
  totalLikes: number;
}

export interface Comment {
  id: string;
  content: string;
  author: User;
  createdAt: Date;
  likes: number;
  isLiked: boolean;
}