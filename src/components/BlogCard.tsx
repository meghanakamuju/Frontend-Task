import type { Blog } from "../types";
import { TrendingUp, User, BookOpen, Scale } from "lucide-react";

interface BlogCardProps {
  blog: Blog;
  isSelected?: boolean;
  onClick: () => void;
}

const getTimeAgo = (date: string) => {
  const now = new Date();
  const blogDate = new Date(date);
  const diffInMs = now.getTime() - blogDate.getTime();
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
  const diffInWeeks = Math.floor(diffInDays / 7);

  if (diffInDays === 0) return "today";
  if (diffInDays === 1) return "1 day ago";
  if (diffInDays < 7) return `${diffInDays} days ago`;
  if (diffInWeeks === 1) return "1 week ago";
  if (diffInWeeks < 4) return `${diffInWeeks} weeks ago`;
  return blogDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const getTagLabel = (categories: string[]) => {
  if (categories.some((c) => c.toLowerCase().includes("finance")))
    return "Featured";
  if (categories.some((c) => c.toLowerCase().includes("education")))
    return "Study Tips";
  if (categories.some((c) => c.toLowerCase().includes("regulations")))
    return "Taxation";
  if (categories.some((c) => c.toLowerCase().includes("career")))
    return "Development";
  return "Article";
};

export const BlogCard: React.FC<BlogCardProps> = ({
  blog,
  isSelected = false,
  onClick,
}) => {
  const timeAgo = getTimeAgo(blog.date);
  const tagLabel = getTagLabel(blog.category);
  const categoryIconType = blog.category[0]?.toLowerCase() || "";

  const renderIcon = () => {
    if (
      categoryIconType.includes("finance") ||
      categoryIconType.includes("tech")
    ) {
      return <TrendingUp className="w-3.5 h-3.5" />;
    }
    if (
      categoryIconType.includes("career") ||
      categoryIconType.includes("education")
    ) {
      return <User className="w-3.5 h-3.5" />;
    }
    if (categoryIconType.includes("regulations")) {
      return <Scale className="w-3.5 h-3.5" />;
    }
    return <BookOpen className="w-3.5 h-3.5" />;
  };

  return (
    <div
      onClick={onClick}
      className={`px-6 py-7 cursor-pointer transition-all duration-300 rounded-2xl border-2 group will-change-transform ${
        isSelected
          ? "bg-gradient-to-br from-indigo-50 via-blue-50/60 to-purple-50/40 border-indigo-300 shadow-md"
          : "bg-white border-gray-100 hover:border-indigo-300 hover:shadow-md hover:bg-gradient-to-br hover:from-indigo-50/50 hover:to-blue-50/30"
      }`}
    >
      <div className="flex items-center justify-between mb-4 min-h-6">
        <div className="flex items-center gap-2 text-xs text-indigo-600 uppercase tracking-wide font-bold">
          {renderIcon()}
          <span className="text-indigo-700 truncate">{blog.category[0]}</span>
        </div>
        <span className="text-xs text-gray-500 font-medium whitespace-nowrap ml-2 group-hover:text-indigo-600 transition-colors">
          {timeAgo}
        </span>
      </div>
      <h3 className="font-bold text-gray-900 mb-3 text-sm leading-snug group-hover:text-indigo-600 transition-colors duration-200 line-clamp-2">
        {blog.title}
      </h3>
      <p className="text-gray-600 text-xs line-clamp-2 mb-4 leading-relaxed">
        {blog.description}
      </p>
      <div>
        <span className="inline-block text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-blue-600 px-3 py-1.5 rounded-lg hover:from-indigo-700 hover:to-blue-700 transition-all duration-200 shadow-sm group-hover:shadow-md">
          {tagLabel}
        </span>
      </div>
    </div>
  );
};
