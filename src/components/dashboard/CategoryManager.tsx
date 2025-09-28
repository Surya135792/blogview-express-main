import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useBlogStore } from '@/store/blogStore';
import { Plus, X, Tag, TrendingUp } from 'lucide-react';

export function CategoryManager() {
  const { blogs } = useBlogStore();
  const [newCategory, setNewCategory] = useState('');

  // Get all unique tags and their usage count
  const categoryStats = blogs.reduce((acc, blog) => {
    blog.tags.forEach(tag => {
      acc[tag] = (acc[tag] || 0) + 1;
    });
    return acc;
  }, {} as Record<string, number>);

  const sortedCategories = Object.entries(categoryStats)
    .sort(([,a], [,b]) => b - a);

  const handleAddCategory = () => {
    if (newCategory.trim() && !categoryStats[newCategory.trim()]) {
      // In a real app, you'd save this to a categories store/database
      setNewCategory('');
    }
  };

  const getMostPopularPosts = (tag: string) => {
    return blogs
      .filter(blog => blog.tags.includes(tag))
      .sort((a, b) => b.likes - a.likes)
      .slice(0, 3);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Tag className="w-5 h-5" />
            Category Management
          </CardTitle>
          <CardDescription>
            Manage blog categories and view usage statistics
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Add New Category */}
          <div className="flex gap-2">
            <Input
              placeholder="Add new category..."
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddCategory()}
            />
            <Button onClick={handleAddCategory} disabled={!newCategory.trim()}>
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>

          {/* Category Statistics */}
          <div>
            <h4 className="font-medium mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Category Usage Statistics
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sortedCategories.map(([category, count]) => {
                const popularPosts = getMostPopularPosts(category);
                const totalLikes = popularPosts.reduce((sum, post) => sum + post.likes, 0);
                
                return (
                  <Card key={category} className="relative group">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-sm">
                          {category}
                        </Badge>
                        <div className="text-sm text-muted-foreground">
                          {count} post{count !== 1 ? 's' : ''}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-3">
                        <div className="text-sm">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-muted-foreground">Total likes:</span>
                            <span className="font-medium">{totalLikes}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Avg. likes/post:</span>
                            <span className="font-medium">
                              {count > 0 ? Math.round(totalLikes / count) : 0}
                            </span>
                          </div>
                        </div>
                        
                        {popularPosts.length > 0 && (
                          <div>
                            <div className="text-xs text-muted-foreground mb-2">Top posts:</div>
                            <div className="space-y-1">
                              {popularPosts.map((post) => (
                                <div key={post.id} className="text-xs">
                                  <div className="truncate font-medium">{post.title}</div>
                                  <div className="text-muted-foreground">
                                    {post.likes} likes
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {sortedCategories.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Tag className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No categories found. Create some blog posts with tags to see them here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}