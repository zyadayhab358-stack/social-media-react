import { useQuery } from "@tanstack/react-query";
import { commentsService } from "../services/commentsService";

export function usePostComments(postId: string | undefined) {
  return useQuery({
    queryKey: ["post", postId, "comments"],
    queryFn: async () => {
      if (!postId) throw new Error("Missing post id");
      const response = await commentsService.getPostComments(postId);
      return response.data.comments;
    },
    enabled: !!postId,
  });
}