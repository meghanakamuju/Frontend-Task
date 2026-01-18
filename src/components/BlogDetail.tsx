import type { Blog } from "../types";
import { Share2 } from "lucide-react";

interface BlogDetailProps {
  blog: Blog | null;
  loading?: boolean;
}

export const BlogDetail: React.FC<BlogDetailProps> = ({
  blog,
  loading = false,
}) => {
  if (loading) {
    return (
      <div className="h-full flex items-center justify-center bg-gradient-to-br from-gray-50 to-white">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600 mb-4"></div>
          <p className="text-gray-600 font-medium">Loading article...</p>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="h-full flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-indigo-50/20">
        <div className="text-center max-w-md mx-auto p-12">
          <div className="text-8xl mb-8">📰</div>
          <p className="text-gray-800 text-2xl font-bold mb-4">
            Select an article to read
          </p>
          <p className="text-gray-500 text-base leading-relaxed">
            Choose from the articles on the left to start reading
          </p>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(blog.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const readTime = Math.ceil(blog.content.split(" ").length / 200);

  return (
    <div className="h-full overflow-y-auto bg-gradient-to-b from-white to-indigo-50/10">
      <div className="w-full h-96 overflow-hidden bg-gradient-to-br from-indigo-200 via-blue-200 to-cyan-200 shadow-lg">
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>

      <div className="max-w-3xl mx-auto px-8 py-14">
        <div className="flex items-center gap-4 mb-8 pb-8 border-b-2 border-gray-100">
          <span className="inline-block text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-blue-600 uppercase tracking-wider px-5 py-2 rounded-lg shadow-md">
            📌 {blog.category[0]}
          </span>
          <span className="text-gray-400">•</span>
          <span className="text-sm text-gray-700 font-semibold">
            {readTime} min read
          </span>
        </div>

        <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-8 leading-tight tracking-tight">
          {blog.title}
        </h1>

        <div className="flex items-center gap-6 mb-12 pb-10 border-b-2 border-gray-100">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-600 flex items-center justify-center text-white font-bold text-lg shadow-lg transform hover:scale-110 transition-transform">
              {blog.category[0][0]}
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">Arjun Mehta</p>
              <p className="text-xs text-gray-600 font-medium mt-0.5">
                Senior Financial Analyst
              </p>
            </div>
          </div>
          <span className="text-gray-400">•</span>
          <span className="text-sm text-gray-700 font-semibold">
            {formattedDate}
          </span>
        </div>

        <div className="mb-12">
          <p className="text-lg text-gray-800 leading-relaxed italic border-l-4 border-indigo-600 pl-6 py-5 bg-gradient-to-r from-indigo-50/50 via-blue-50/30 to-transparent rounded-r-xl shadow-sm">
            {blog.description}
          </p>
        </div>

        <div className="flex items-center gap-4 mb-12 pb-10 border-b-2 border-gray-100">
          <button className="flex items-center gap-3 px-8 py-3 text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg hover:from-indigo-700 hover:to-blue-700 active:scale-95 transition-all shadow-lg hover:shadow-xl border border-indigo-500">
            <Share2 className="w-5 h-5" />
            Share Article
          </button>
        </div>

        <div className="prose prose-lg max-w-none space-y-6">
          {blog.content.split("\n\n").map((paragraph, index) => {
            if (!paragraph.trim()) return null;

            if (paragraph.length < 100 && !paragraph.includes(".")) {
              return (
                <h2
                  key={index}
                  className="text-3xl font-bold text-gray-900 mt-12 mb-6 pb-3 border-b-2 border-indigo-200"
                >
                  {paragraph}
                </h2>
              );
            }

            return (
              <p
                key={index}
                className="text-gray-700 text-base leading-relaxed mb-6"
              >
                {paragraph}
              </p>
            );
          })}
        </div>

        <div className="mt-16 pt-12 border-t-2 border-gray-100">
          <h3 className="text-sm font-bold text-gray-900 mb-6 uppercase tracking-wider">
            Tags
          </h3>
          <div className="flex flex-wrap gap-3">
            {blog.category.map((cat) => (
              <span
                key={cat}
                className="inline-block px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg hover:from-indigo-700 hover:to-blue-700 transition-all cursor-pointer shadow-md hover:shadow-lg transform hover:scale-105"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
