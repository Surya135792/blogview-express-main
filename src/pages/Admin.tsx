import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { useBlogStore } from '@/store/blogStore';
import { 
  BarChart3, 
  Users, 
  FileText, 
  Settings, 
  Search,
  Edit3,
  Trash2,
  Eye,
  Heart,
  MessageCircle,
  TrendingUp
} from 'lucide-react';
import { format } from 'date-fns';
import { useNavigate } from 'react-router-dom';

export default function Admin() {
  const { blogs, currentUser, deleteBlog } = useBlogStore();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  // Filter blogs based on search
  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    blog.author.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate stats
  const totalBlogs = blogs.length;
  const totalLikes = blogs.reduce((sum, blog) => sum + blog.likes, 0);
  const totalComments = blogs.reduce((sum, blog) => sum + blog.comments.length, 0);
  const avgLikesPerBlog = totalBlogs > 0 ? Math.round(totalLikes / totalBlogs) : 0;

  const handleEdit = (blogId: string) => {
    navigate(`/create?edit=${blogId}`);
  };

  const handleView = (blogId: string) => {
    navigate(`/blog/${blogId}`);
  };

  const handleDelete = (blogId: string) => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      deleteBlog(blogId);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage your blog posts and monitor analytics</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="posts">Posts</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className="gradient-border">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalBlogs}</div>
                  <p className="text-xs text-muted-foreground">Published blogs</p>
                </CardContent>
              </Card>

              <Card className="gradient-border">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Likes</CardTitle>
                  <Heart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalLikes}</div>
                  <p className="text-xs text-muted-foreground">Across all posts</p>
                </CardContent>
              </Card>

              <Card className="gradient-border">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Comments</CardTitle>
                  <MessageCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalComments}</div>
                  <p className="text-xs text-muted-foreground">User engagement</p>
                </CardContent>
              </Card>

              <Card className="gradient-border">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Avg. Likes</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{avgLikesPerBlog}</div>
                  <p className="text-xs text-muted-foreground">Per blog post</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest blog posts and their performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {blogs.slice(0, 5).map((blog) => (
                    <div key={blog.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium truncate">{blog.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {format(blog.createdAt, 'MMM dd, yyyy')} • {blog.readTime} min read
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          {blog.likes}
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageCircle className="w-4 h-4" />
                          {blog.comments.length}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="posts">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Manage Posts</CardTitle>
                    <CardDescription>Edit, delete, or view your blog posts</CardDescription>
                  </div>
                  <Button onClick={() => navigate('/create')}>
                    <Edit3 className="w-4 h-4 mr-2" />
                    New Post
                  </Button>
                </div>
                <div className="flex items-center gap-4">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search posts..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredBlogs.map((blog) => (
                    <div key={blog.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-smooth">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-medium">{blog.title}</h4>
                          <div className="flex gap-1">
                            {blog.tags.slice(0, 2).map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                            {blog.tags.length > 2 && (
                              <Badge variant="secondary" className="text-xs">
                                +{blog.tags.length - 2}
                              </Badge>
                            )}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{blog.excerpt}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{format(blog.createdAt, 'MMM dd, yyyy')}</span>
                          <div className="flex items-center gap-1">
                            <Heart className="w-3 h-3" />
                            {blog.likes}
                          </div>
                          <div className="flex items-center gap-1">
                            <MessageCircle className="w-3 h-3" />
                            {blog.comments.length}
                          </div>
                          <span>{blog.readTime} min read</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleView(blog.id)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(blog.id)}
                        >
                          <Edit3 className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(blog.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Top Performing Posts</CardTitle>
                  <CardDescription>Posts with the most engagement</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {blogs
                      .sort((a, b) => (b.likes + b.comments.length) - (a.likes + a.comments.length))
                      .slice(0, 5)
                      .map((blog, index) => (
                        <div key={blog.id} className="flex items-center gap-4">
                          <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-white text-sm font-bold">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium truncate">{blog.title}</h4>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                              <span>{blog.likes} likes</span>
                              <span>{blog.comments.length} comments</span>
                            </div>
                          </div>
                        </div>
                      ))
                    }
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Popular Tags</CardTitle>
                  <CardDescription>Most used tags across your posts</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {(() => {
                      const tagCount = blogs.reduce((acc, blog) => {
                        blog.tags.forEach(tag => {
                          acc[tag] = (acc[tag] || 0) + 1;
                        });
                        return acc;
                      }, {} as Record<string, number>);

                      return Object.entries(tagCount)
                        .sort(([,a], [,b]) => b - a)
                        .slice(0, 8)
                        .map(([tag, count]) => (
                          <div key={tag} className="flex items-center justify-between">
                            <Badge variant="outline">{tag}</Badge>
                            <span className="text-sm text-muted-foreground">{count} posts</span>
                          </div>
                        ));
                    })()}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}