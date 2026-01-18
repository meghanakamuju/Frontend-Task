import { useState } from "react";
import { useBlogs, useBlog } from "./hooks";
import { BlogList, BlogDetail, CreateBlogModal } from "./components";
import { Plus, BookOpen, TrendingUp, Users, Award } from "lucide-react";

function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const {
    data: blogs = [],
    isLoading: blogsLoading,
    error: blogsError,
  } = useBlogs();
  const { data: selectedBlog, isLoading: blogLoading } = useBlog(
    selectedBlogId || ""
  );

  const handleSelectBlog = (id: string) => {
    setSelectedBlogId(id);
  };

  const handleCreateSuccess = () => {
    setIsCreateModalOpen(false);
    if (blogs.length > 0 && !selectedBlogId) {
      setSelectedBlogId(blogs[0].id);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
      <header className="bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8 py-5">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4 group cursor-pointer transition-all duration-300">
              <div className="relative w-12 h-12 bg-gradient-to-br from-indigo-600 via-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:shadow-xl transition-all duration-300">
                <span className="text-white font-bold text-xl">CM</span>
              </div>
              <div className="transition-all duration-300">
                <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
                  CA MONK
                </h1>
                <p className="text-xs text-gray-500 font-medium mt-1">
                  Financial Excellence
                </p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-600">
              <a
                href="#"
                className="hover:text-indigo-600 transition-colors duration-200 relative group py-2"
              >
                Tools
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-blue-600 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a
                href="#"
                className="hover:text-indigo-600 transition-colors duration-200 relative group py-2"
              >
                Practice
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-blue-600 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a
                href="#"
                className="hover:text-indigo-600 transition-colors duration-200 relative group py-2"
              >
                Events
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-blue-600 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a
                href="#"
                className="hover:text-indigo-600 transition-colors duration-200 relative group py-2"
              >
                Job Board
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-blue-600 group-hover:w-full transition-all duration-300"></span>
              </a>
            </nav>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-7 py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-blue-700 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <Plus className="w-5 h-5" />
              <span>Create Post</span>
            </button>
          </div>
        </div>
      </header>

      <div className="bg-gradient-to-r from-white via-indigo-50/30 to-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-24 text-center">
          <div className="hero-badge inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold mb-8">
            <Award className="w-5 h-5" />
            <span>Trusted by 10,000+ CA Professionals</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-gray-900 via-indigo-600 to-gray-900 bg-clip-text text-transparent mb-6 leading-tight tracking-tight">
            Insights, Articles & Updates
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed mb-12">
            Stay ahead with expert insights on finance, accounting, taxation and
            career growth
          </p>

          <div className="flex items-center justify-center gap-12 mt-16">
            <div className="flex items-center gap-3 text-base text-gray-700">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              <span className="font-bold text-lg">{blogs.length}</span>
              <span>Articles</span>
            </div>
            <div className="w-1.5 h-6 bg-gray-300"></div>
            <div className="flex items-center gap-3 text-base text-gray-700">
              <Users className="w-5 h-5 text-indigo-600" />
              <span className="font-bold text-lg">10K+</span>
              <span>Readers</span>
            </div>
            <div className="w-1.5 h-6 bg-gray-300"></div>
            <div className="flex items-center gap-3 text-base text-gray-700">
              <TrendingUp className="w-5 h-5 text-indigo-600" />
              <span className="font-bold text-lg">Daily</span>
              <span>Updates</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 w-full px-4 md:px-8 py-12 flex items-center justify-center">
        <div className="w-full max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-420px)] min-h-[600px]">
            <div className="sidebar-card lg:col-span-4 bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col relative hover:shadow-2xl transition-all duration-300">
              <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-indigo-50/60 via-blue-50/40 to-transparent flex-shrink-0">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-lg shadow-sm">
                    <BookOpen className="w-5 h-5 text-indigo-600" />
                  </div>
                  Latest Articles
                </h2>
                <p className="text-xs text-gray-600 mt-2 font-medium">
                  {blogs.length} articles curated
                </p>
              </div>
              <div className="flex-1 overflow-hidden">
                <BlogList
                  blogs={blogs}
                  selectedBlogId={selectedBlogId}
                  onSelectBlog={handleSelectBlog}
                  loading={blogsLoading}
                  error={blogsError}
                />
              </div>
            </div>
            <div className="content-card lg:col-span-8 bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden relative hover:shadow-2xl transition-all duration-300">
              <BlogDetail blog={selectedBlog || null} loading={blogLoading} />
            </div>
          </div>
        </div>
      </div>
      <footer className="text-white mt-auto border-t border-gray-800 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="footer-logo w-10 h-10 bg-gradient-to-br from-indigo-500 via-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-bold text-sm">CM</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">
                    CA MONK
                  </h3>
                  <p className="text-xs text-gray-400">Financial Excellence</p>
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
                Empowering financial professionals with expert insights and
                resources for career growth and excellence.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-white uppercase tracking-wider">
                Resources
              </h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>
                  <a
                    href="#"
                    className="hover:text-indigo-300 transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-indigo-300 transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    Webinars
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-indigo-300 transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    Case Studies
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-white uppercase tracking-wider">
                Platform
              </h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>
                  <a
                    href="#"
                    className="hover:text-blue-300 transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    Job Board
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-blue-300 transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    Practice Tests
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-blue-300 transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    Mentorship
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-white uppercase tracking-wider">
                Connect
              </h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>
                  <a
                    href="#"
                    className="hover:text-cyan-300 transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-cyan-300 transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-cyan-300 transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <p className="text-gray-300 text-sm">
                &copy; 2026 CA Monk. All rights reserved. | Built with passion
                for excellence
              </p>
              <div className="flex gap-8">
                <a
                  href="#"
                  className="text-gray-300 hover:text-indigo-400 transition-colors text-sm font-medium"
                >
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className="text-gray-300 hover:text-indigo-400 transition-colors text-sm font-medium"
                >
                  Terms of Service
                </a>
                <a
                  href="#"
                  className="text-gray-300 hover:text-indigo-400 transition-colors text-sm font-medium"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <CreateBlogModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={handleCreateSuccess}
      />
    </div>
  );
}

export default App;
