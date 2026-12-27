import { useQuery } from "@tanstack/react-query";
import { postServices } from "../services/postsServices";

export function usePost(postId: string | undefined) {
  return useQuery({
    queryKey: ["post", postId],
    queryFn: async () => {
      if (!postId) throw new Error("Missing post id");
      const response = await postServices.getPostDetails(postId);
      return response.data.post;
    },
    enabled: !!postId,
  });
}