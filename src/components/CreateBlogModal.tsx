import { useState } from "react";
import { useCreateBlog } from "../hooks";
import type { CreateBlogPayload } from "../types";
import { X } from "lucide-react";

interface CreateBlogModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const CreateBlogModal: React.FC<CreateBlogModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { mutate: createBlog, isPending } = useCreateBlog();
  const [formData, setFormData] = useState<CreateBlogPayload>({
    title: "",
    category: [],
    description: "",
    date: new Date().toISOString(),
    coverImage: "",
    content: "",
  });

  const [categoryInput, setCategoryInput] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddCategory = () => {
    if (
      categoryInput.trim() &&
      !formData.category.includes(categoryInput.trim())
    ) {
      setFormData((prev) => ({
        ...prev,
        category: [...prev.category, categoryInput.trim().toUpperCase()],
      }));
      setCategoryInput("");
    }
  };

  const handleRemoveCategory = (cat: string) => {
    setFormData((prev) => ({
      ...prev,
      category: prev.category.filter((c) => c !== cat),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.category.length && formData.content) {
      createBlog(formData, {
        onSuccess: () => {
          setFormData({
            title: "",
            category: [],
            description: "",
            date: new Date().toISOString(),
            coverImage: "",
            content: "",
          });
          onSuccess?.();
          onClose();
        },
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
        <div className="sticky top-0 flex justify-between items-center px-10 py-8 border-b bg-gradient-to-r from-gray-50 to-indigo-50 rounded-t-2xl">
          <h2 className="text-3xl font-bold text-gray-900">Create New Blog</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 hover:bg-gray-200 p-3 rounded-lg transition-colors"
            disabled={isPending}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-8">
          <div>
            <label className="block text-base font-semibold text-gray-700 mb-3">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter an engaging blog title"
              className="w-full px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-base"
              required
            />
          </div>

          <div>
            <label className="block text-base font-semibold text-gray-700 mb-3">
              Categories <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-3 mb-4">
              <input
                type="text"
                value={categoryInput}
                onChange={(e) => setCategoryInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddCategory();
                  }
                }}
                placeholder="Enter category and press Enter"
                className="flex-1 px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-base"
              />
              <button
                type="button"
                onClick={handleAddCategory}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold active:scale-95 transition-all"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              {formData.category.map((cat) => (
                <span
                  key={cat}
                  className="bg-indigo-50 text-indigo-700 px-5 py-2.5 rounded-full text-base flex items-center gap-3 font-medium border border-indigo-100"
                >
                  {cat}
                  <button
                    type="button"
                    onClick={() => handleRemoveCategory(cat)}
                    className="hover:text-indigo-900 font-bold hover:scale-110 transition-transform text-lg"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-base font-semibold text-gray-700 mb-3">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Write a brief description of your blog"
              rows={4}
              className="w-full px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none text-base"
            />
          </div>

          <div>
            <label className="block text-base font-semibold text-gray-700 mb-3">
              Cover Image URL
            </label>
            <input
              type="url"
              name="coverImage"
              value={formData.coverImage}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="w-full px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-base"
            />
          </div>

          <div>
            <label className="block text-base font-semibold text-gray-700 mb-3">
              Content <span className="text-red-500">*</span>
            </label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your blog content here..."
              rows={10}
              className="w-full px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none text-base"
              required
            />
          </div>

          <div className="flex gap-4 justify-end pt-8 border-t-2 border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-8 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-semibold transition-all text-base"
              disabled={isPending}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-lg hover:from-indigo-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-all active:scale-95 shadow-lg text-base"
              disabled={isPending}
            >
              {isPending ? "Creating..." : "Create Blog"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
