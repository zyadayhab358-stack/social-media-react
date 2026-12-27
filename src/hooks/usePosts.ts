import { useQuery } from "@tanstack/react-query";
import { postServices } from "../services/postsServices";

export function usePosts() {
  const {
    data: posts = [],
    refetch,
    isLoading,
    isFetching,
    isError,
    error,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const response = await postServices.getAllPosts();
      return response.data.posts;
    },
  });

  return {
    posts,
    getPosts: refetch,
    isLoading,
    isFetching,
    isError,
    error,
  };
}