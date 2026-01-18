import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog } from "../services/api";
import { CreateBlogPayload } from "../types";

export const useCreateBlog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (blog: CreateBlogPayload) => createBlog(blog),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
  });
};
