import type { Blog } from "../types";
import { BlogCard } from "./BlogCard";
import { Loader2 } from "lucide-react";

interface BlogListProps {
  blogs: Blog[];
  selectedBlogId: string | null;
  onSelectBlog: (id: string) => void;
  loading?: boolean;
  error?: Error | null;
}

export const BlogList: React.FC<BlogListProps> = ({
  blogs,
  selectedBlogId,
  onSelectBlog,
  loading = false,
  error = null,
}) => {
  if (error) {
    return (
      <div className="h-full flex items-center justify-center p-8">
        <div className="text-center">
          <p className="text-red-600 font-semibold mb-2">Error Loading Blogs</p>
          <p className="text-gray-600 text-sm">{error.message}</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center p-8">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-blue-600 mx-auto mb-3" />
          <p className="text-gray-600 text-sm">Loading articles...</p>
        </div>
      </div>
    );
  }

  if (blogs.length === 0) {
    return (
      <div className="h-full flex items-center justify-center p-8">
        <div className="text-center">
          <p className="text-gray-500 text-sm">No blogs available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto scrollbar-smooth px-6 py-5">
        <div className="space-y-4">
          {blogs.map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
              isSelected={selectedBlogId === blog.id}
              onClick={() => onSelectBlog(blog.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
