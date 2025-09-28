import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { BlogCard } from '@/components/blog/BlogCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useBlogStore } from '@/store/blogStore';
import { 
  User, 
  Calendar, 
  Heart, 
  FileText, 
  Edit2, 
  Save,
  X 
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Profile() {
  const { currentUser, blogs, updateUser } = useBlogStore();
  const { toast } = useToast();
  
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(currentUser);

  // Get user's blogs
  const userBlogs = blogs.filter(blog => blog.author.id === currentUser.id);

  const handleSave = () => {
    updateUser(editedUser);
    setIsEditing(false);
    toast({
      title: "Profile updated!",
      description: "Your profile has been successfully updated.",
    });
  };

  const handleCancel = () => {
    setEditedUser(currentUser);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader className="text-center">
                <div className="relative inline-block">
                  <Avatar className="w-24 h-24 mx-auto mb-4">
                    <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                    <AvatarFallback className="text-2xl">
                      <User className="w-8 h-8" />
                    </AvatarFallback>
                  </Avatar>
                </div>
                
                {!isEditing ? (
                  <>
                    <CardTitle className="text-2xl">{currentUser.name}</CardTitle>
                    <p className="text-muted-foreground">{currentUser.email}</p>
                    {currentUser.bio && (
                      <p className="text-sm leading-relaxed mt-2">{currentUser.bio}</p>
                    )}
                  </>
                ) : (
                  <div className="space-y-4 text-left">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        value={editedUser.name}
                        onChange={(e) => setEditedUser({...editedUser, name: e.target.value})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={editedUser.email}
                        onChange={(e) => setEditedUser({...editedUser, email: e.target.value})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="avatar">Avatar URL</Label>
                      <Input
                        id="avatar"
                        value={editedUser.avatar || ''}
                        onChange={(e) => setEditedUser({...editedUser, avatar: e.target.value})}
                        placeholder="https://example.com/avatar.jpg"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        value={editedUser.bio || ''}
                        onChange={(e) => setEditedUser({...editedUser, bio: e.target.value})}
                        placeholder="Tell us about yourself..."
                        rows={3}
                      />
                    </div>
                  </div>
                )}
              </CardHeader>
              
              <CardContent className="space-y-4">
                {!isEditing ? (
                  <Button
                    variant="outline"
                    onClick={() => setIsEditing(true)}
                    className="w-full"
                  >
                    <Edit2 className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                ) : (
                  <div className="flex space-x-2">
                    <Button
                      variant="default"
                      onClick={handleSave}
                      className="flex-1"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                    <Button
                      variant="outline"
                      onClick={handleCancel}
                      className="flex-1"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                )}

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <FileText className="w-4 h-4 mr-1 text-primary" />
                    </div>
                    <p className="text-2xl font-bold">{currentUser.blogCount}</p>
                    <p className="text-xs text-muted-foreground">Blogs</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Heart className="w-4 h-4 mr-1 text-red-500" />
                    </div>
                    <p className="text-2xl font-bold">{currentUser.totalLikes}</p>
                    <p className="text-xs text-muted-foreground">Total Likes</p>
                  </div>
                </div>

                <div className="flex items-center justify-center text-sm text-muted-foreground pt-2 border-t">
                  <Calendar className="w-4 h-4 mr-2" />
                  Joined {currentUser.joinedAt.toLocaleDateString()}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="blogs" className="space-y-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="blogs">My Blogs</TabsTrigger>
                <TabsTrigger value="liked">Liked Blogs</TabsTrigger>
              </TabsList>
              
              <TabsContent value="blogs" className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">My Blogs ({userBlogs.length})</h2>
                  <Button 
                    variant="gradient"
                    onClick={() => window.location.href = '/create'}
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Write New Blog
                  </Button>
                </div>

                {userBlogs.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {userBlogs.map((blog) => (
                      <div key={blog.id} className="animate-fade-in">
                        <BlogCard blog={blog} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="text-center py-12">
                      <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                      <h3 className="text-lg font-semibold mb-2">No blogs yet</h3>
                      <p className="text-muted-foreground mb-4">
                        Start sharing your thoughts and ideas with the world!
                      </p>
                      <Button 
                        variant="gradient"
                        onClick={() => window.location.href = '/create'}
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        Write Your First Blog
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="liked" className="space-y-6">
                <h2 className="text-2xl font-bold">Liked Blogs</h2>
                
                {(() => {
                  const likedBlogs = blogs.filter(blog => blog.isLiked);
                  
                  return likedBlogs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {likedBlogs.map((blog) => (
                        <div key={blog.id} className="animate-fade-in">
                          <BlogCard blog={blog} />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <Card>
                      <CardContent className="text-center py-12">
                        <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                        <h3 className="text-lg font-semibold mb-2">No liked blogs yet</h3>
                        <p className="text-muted-foreground mb-4">
                          Explore blogs and like the ones you enjoy!
                        </p>
                        <Button 
                          variant="outline"
                          onClick={() => window.location.href = '/'}
                        >
                          Explore Blogs
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })()}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}