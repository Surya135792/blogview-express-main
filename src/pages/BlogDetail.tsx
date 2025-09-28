import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useBlogStore } from '@/store/blogStore';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Clock, 
  ArrowLeft,
  MoreHorizontal,
  Edit,
  Trash2,
  Send
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { blogs, currentUser, toggleLike, addComment, toggleCommentLike, deleteBlog } = useBlogStore();
  
  const [newComment, setNewComment] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  const blog = blogs.find(b => b.id === id);

  useEffect(() => {
    if (!blog) {
      navigate('/');
      return;
    }
  }, [blog, navigate]);

  if (!blog) {
    return null;
  }

  const isAuthor = blog.author.id === currentUser.id;

  const handleShare = async () => {
    try {
      await navigator.share({
        title: blog.title,
        text: blog.excerpt,
        url: window.location.href,
      });
    } catch (error) {
      // Fallback to copying URL
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied!",
        description: "Blog URL has been copied to clipboard.",
      });
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      deleteBlog(blog.id);
      toast({
        title: "Blog deleted",
        description: "Your blog has been successfully deleted.",
      });
      navigate('/');
    }
  };

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    
    setIsSubmittingComment(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      addComment(blog.id, newComment.trim());
      setNewComment('');
      toast({
        title: "Comment added!",
        description: "Your comment has been posted.",
      });
    } catch (error) {
      toast({
        title: "Failed to add comment",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmittingComment(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        {/* Blog Content */}
        <article className="space-y-8">
          {/* Cover Image */}
          {blog.coverImage && (
            <div className="aspect-video overflow-hidden rounded-xl">
              <img
                src={blog.coverImage}
                alt={blog.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Header */}
          <header className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              {blog.title}
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              {blog.excerpt}
            </p>

            {/* Author Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={blog.author.avatar} alt={blog.author.name} />
                  <AvatarFallback>{blog.author.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <Link 
                    to={`/profile/${blog.author.id}`}
                    className="font-semibold hover:text-primary transition-smooth"
                  >
                    {blog.author.name}
                  </Link>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span>{blog.createdAt.toLocaleDateString()}</span>
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {blog.readTime} min read
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleLike(blog.id)}
                  className={`hover:text-red-500 transition-smooth ${
                    blog.isLiked ? 'text-red-500' : 'text-muted-foreground'
                  }`}
                >
                  <Heart className={`w-5 h-5 mr-1 ${blog.isLiked ? 'fill-current' : ''}`} />
                  {blog.likes}
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleShare}
                >
                  <Share2 className="w-5 h-5" />
                </Button>

                {isAuthor && (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(`/edit/${blog.id}`)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleDelete}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </>
                )}
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {blog.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </header>

          <Separator />

          {/* Content */}
          <div 
            className="prose prose-lg max-w-none leading-relaxed"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          <Separator />

          {/* Comments Section */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center">
              <MessageCircle className="w-6 h-6 mr-2" />
              Comments ({blog.comments.length})
            </h2>

            {/* Add Comment */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex space-x-4">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                    <AvatarFallback>{currentUser.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-3">
                    <Input
                      placeholder="Write a comment..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleAddComment();
                        }
                      }}
                    />
                    <div className="flex justify-end">
                      <Button
                        size="sm"
                        onClick={handleAddComment}
                        disabled={!newComment.trim() || isSubmittingComment}
                      >
                        <Send className="w-4 h-4 mr-2" />
                        {isSubmittingComment ? 'Posting...' : 'Post Comment'}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Comments List */}
            <div className="space-y-4">
              {blog.comments.map((comment) => (
                <Card key={comment.id}>
                  <CardContent className="pt-6">
                    <div className="flex space-x-4">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={comment.author.avatar} alt={comment.author.name} />
                        <AvatarFallback>{comment.author.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold">{comment.author.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {comment.createdAt.toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <p className="leading-relaxed">{comment.content}</p>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleCommentLike(blog.id, comment.id)}
                            className={`hover:text-red-500 transition-smooth ${
                              comment.isLiked ? 'text-red-500' : 'text-muted-foreground'
                            }`}
                          >
                            <Heart className={`w-4 h-4 mr-1 ${comment.isLiked ? 'fill-current' : ''}`} />
                            {comment.likes}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {blog.comments.length === 0 && (
                <div className="text-center py-8">
                  <MessageCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground">No comments yet. Be the first to comment!</p>
                </div>
              )}
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}