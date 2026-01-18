import axios from "axios";
import type { Blog, CreateBlogPayload } from "../types";

const API_BASE_URL = "http://localhost:3001";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
export const fetchBlogs = async (): Promise<Blog[]> => {
  try {
    const response = await apiClient.get<Blog[]>("/blogs");
    return response.data;
  } catch (error) {
    console.error("Error fetching blogs:", error);
    throw error;
  }
};
export const fetchBlogById = async (id: string): Promise<Blog> => {
  try {
    const response = await apiClient.get<Blog>(`/blogs/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching blog with ID ${id}:`, error);
    throw error;
  }
};
export const createBlog = async (blog: CreateBlogPayload): Promise<Blog> => {
  try {
    const response = await apiClient.post<Blog>("/blogs", blog);
    return response.data;
  } catch (error) {
    console.error("Error creating blog:", error);
    throw error;
  }
};
