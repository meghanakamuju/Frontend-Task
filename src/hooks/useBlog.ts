import { useQuery } from "@tanstack/react-query";
import { fetchBlogById } from "../services/api";

export const useBlog = (id: string) => {
  return useQuery({
    queryKey: ["blog", id],
    queryFn: () => fetchBlogById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
};
