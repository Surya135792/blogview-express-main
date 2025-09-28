import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { RichTextEditor } from '@/components/editor/RichTextEditor';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useBlogStore } from '@/store/blogStore';
import { X, Plus, Save, Eye } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function CreateBlog() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { blogs, addBlog, updateBlog } = useBlogStore();
  
  const editId = searchParams.get('edit');
  const isEditing = !!editId;
  const blogToEdit = isEditing ? blogs.find(b => b.id === editId) : null;
  const { toast } = useToast();
  
  const [title, setTitle] = useState(blogToEdit?.title || '');
  const [excerpt, setExcerpt] = useState(blogToEdit?.excerpt || '');
  const [content, setContent] = useState(blogToEdit?.content || '');
  const [coverImage, setCoverImage] = useState(blogToEdit?.coverImage || '');
  const [tags, setTags] = useState<string[]>(blogToEdit?.tags || []);
  const [newTag, setNewTag] = useState('');
  const [isPreview, setIsPreview] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  useEffect(() => {
    if (blogToEdit) {
      setTitle(blogToEdit.title);
      setExcerpt(blogToEdit.excerpt);
      setContent(blogToEdit.content);
      setTags(blogToEdit.tags);
      setCoverImage(blogToEdit.coverImage || '');
    }
  }, [blogToEdit]);

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim()) && tags.length < 5) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const calculateReadTime = (content: string) => {
    const wordsPerMinute = 200;
    const textContent = content.replace(/<[^>]*>/g, '');
    const wordCount = textContent.split(/\s+/).length;
    return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
  };

  const handlePublish = async () => {
    if (!title.trim() || !content.trim() || !excerpt.trim()) {
      toast({
        title: "Missing required fields",
        description: "Please fill in title, excerpt, and content.",
        variant: "destructive",
      });
      return;
    }

    setIsPublishing(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (isEditing && editId) {
        updateBlog(editId, {
          title: title.trim(),
          excerpt: excerpt.trim(),
          content,
          tags,
          readTime: calculateReadTime(content),
          coverImage: coverImage.trim() || undefined,
        });
        toast({
          title: "Blog updated successfully!",
          description: "Your changes have been saved.",
        });
      } else {
        addBlog({
          title: title.trim(),
          excerpt: excerpt.trim(),
          content,
          author: useBlogStore.getState().currentUser,
          tags,
          readTime: calculateReadTime(content),
          coverImage: coverImage.trim() || undefined,
        });
        toast({
          title: "Blog published successfully!",
          description: "Your blog is now live and visible to everyone.",
        });
      }

      navigate('/');
    } catch (error) {
      toast({
        title: "Failed to publish blog",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsPublishing(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            {isPreview ? 'Preview Blog' : (isEditing ? 'Edit Blog Post' : 'Create New Blog')}
          </h1>
          <p className="text-muted-foreground">
            {isEditing ? 'Update your blog post' : 'Share your thoughts and insights with the world'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {!isPreview ? (
              <>
                {/* Title */}
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    placeholder="Enter your blog title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="text-lg font-medium"
                  />
                </div>

                {/* Excerpt */}
                <div className="space-y-2">
                  <Label htmlFor="excerpt">Excerpt *</Label>
                  <Textarea
                    id="excerpt"
                    placeholder="Brief description of your blog (shown in blog cards)..."
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    rows={3}
                  />
                </div>

                {/* Cover Image */}
                <div className="space-y-2">
                  <Label htmlFor="coverImage">Cover Image URL</Label>
                  <Input
                    id="coverImage"
                    placeholder="https://example.com/image.jpg"
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                  />
                  {coverImage && (
                    <div className="mt-2">
                      <img
                        src={coverImage}
                        alt="Cover preview"
                        className="w-full h-40 object-cover rounded-lg"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Content Editor */}
                <div className="space-y-2">
                  <Label>Content *</Label>
                  <RichTextEditor
                    content={content}
                    onChange={setContent}
                    placeholder="Start writing your amazing blog post..."
                  />
                </div>
              </>
            ) : (
              /* Preview Mode */
              <Card>
                <CardHeader>
                  {coverImage && (
                    <div className="aspect-video overflow-hidden rounded-lg mb-4">
                      <img
                        src={coverImage}
                        alt="Cover"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <CardTitle className="text-3xl">{title}</CardTitle>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-4">
                    {tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <div 
                    className="prose prose-lg max-w-none"
                    dangerouslySetInnerHTML={{ __html: content }}
                  />
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant="outline"
                  onClick={() => setIsPreview(!isPreview)}
                  className="w-full"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  {isPreview ? 'Edit' : 'Preview'}
                </Button>
                
                <Button
                  variant="gradient"
                  onClick={handlePublish}
                  disabled={isPublishing || !title.trim() || !content.trim() || !excerpt.trim()}
                  className="w-full"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {isPublishing ? (isEditing ? 'Updating...' : 'Publishing...') : (isEditing ? 'Update Blog' : 'Publish Blog')}
                </Button>
              </CardContent>
            </Card>

            {/* Tags */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tags</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex gap-2">
                  <Input
                    placeholder="Add tag..."
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={handleKeyPress}
                    disabled={tags.length >= 5}
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={addTag}
                    disabled={!newTag.trim() || tags.includes(newTag.trim()) || tags.length >= 5}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground"
                      onClick={() => removeTag(tag)}
                    >
                      {tag}
                      <X className="w-3 h-3 ml-1" />
                    </Badge>
                  ))}
                </div>
                
                {tags.length >= 5 && (
                  <p className="text-xs text-muted-foreground">
                    Maximum 5 tags allowed
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Read time:</span>
                  <span>{calculateReadTime(content)} min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Word count:</span>
                  <span>{content.replace(/<[^>]*>/g, '').split(/\s+/).length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tags:</span>
                  <span>{tags.length}/5</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}