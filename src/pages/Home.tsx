import { useState, useMemo } from 'react';
import { Header } from '@/components/layout/Header';
import { BlogCard } from '@/components/blog/BlogCard';
import { SearchAndFilter } from '@/components/search/SearchAndFilter';
import { useBlogStore } from '@/store/blogStore';
import { Filter } from 'lucide-react';

export default function Home() {
  const { blogs, searchQuery, selectedTags } = useBlogStore();
  const [sortBy, setSortBy] = useState<'newest' | 'popular'>('newest');

  // Get all unique tags
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    blogs.forEach(blog => blog.tags.forEach(tag => tags.add(tag)));
    return Array.from(tags);
  }, [blogs]);

  // Filter and sort blogs
  const filteredBlogs = useMemo(() => {
    let filtered = blogs;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(blog =>
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Filter by selected tags
    if (selectedTags.length > 0) {
      filtered = filtered.filter(blog =>
        selectedTags.some(tag => blog.tags.includes(tag))
      );
    }

    // Sort blogs
    if (sortBy === 'newest') {
      filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    } else {
      filtered.sort((a, b) => b.likes - a.likes);
    }

    return filtered;
  }, [blogs, searchQuery, selectedTags, sortBy]);


  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center py-12 mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Welcome to BlogView
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Discover amazing stories, insights, and ideas from writers around the world. 
            Join our community of passionate storytellers.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <SearchAndFilter 
            allTags={allTags}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        </div>

        {/* Results Info */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            Showing {filteredBlogs.length} {filteredBlogs.length === 1 ? 'blog' : 'blogs'}
            {searchQuery && (
              <span> for "<span className="text-foreground font-medium">{searchQuery}</span>"</span>
            )}
          </p>
        </div>

        {/* Blog Grid */}
        {filteredBlogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBlogs.map((blog) => (
              <div key={blog.id} className="animate-fade-in">
                <BlogCard blog={blog} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 opacity-50">
              <Filter className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No blogs found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </main>
    </div>
  );
}