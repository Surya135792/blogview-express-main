import { Heart, MessageCircle, Clock, Eye } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Blog } from '@/types/blog';
import { useBlogStore } from '@/store/blogStore';
import { Link } from 'react-router-dom';

interface BlogCardProps {
  blog: Blog;
}

export function BlogCard({ blog }: BlogCardProps) {
  const { toggleLike } = useBlogStore();

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleLike(blog.id);
  };

  return (
    <Link to={`/blog/${blog.id}`}>
      <Card className="group cursor-pointer hover:shadow-medium transition-spring overflow-hidden">
        {blog.coverImage && (
          <div className="aspect-video overflow-hidden">
            <img
              src={blog.coverImage}
              alt={blog.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-spring"
            />
          </div>
        )}
        
        <CardHeader className="space-y-4">
          <div className="flex items-center space-x-3">
            <Avatar className="w-8 h-8">
              <AvatarImage src={blog.author.avatar} alt={blog.author.name} />
              <AvatarFallback>{blog.author.name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{blog.author.name}</p>
              <p className="text-xs text-muted-foreground">
                {blog.createdAt.toLocaleDateString()}
              </p>
            </div>
          </div>
          
          <h3 className="text-xl font-semibold line-clamp-2 group-hover:text-primary transition-smooth">
            {blog.title}
          </h3>
        </CardHeader>

        <CardContent className="space-y-4">
          <p className="text-muted-foreground line-clamp-3 leading-relaxed">
            {blog.excerpt}
          </p>
          
          <div className="flex flex-wrap gap-2">
            {blog.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>

        <CardFooter className="flex items-center justify-between pt-4">
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{blog.readTime} min read</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className={`hover:text-red-500 transition-smooth ${
                blog.isLiked ? 'text-red-500' : 'text-muted-foreground'
              }`}
            >
              <Heart className={`w-4 h-4 ${blog.isLiked ? 'fill-current' : ''}`} />
              <span className="text-xs">{blog.likes}</span>
            </Button>
            
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              <MessageCircle className="w-4 h-4" />
              <span className="text-xs">{blog.comments.length}</span>
            </Button>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}