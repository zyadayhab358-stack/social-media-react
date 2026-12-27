
import axios from "axios";
import type {
  CommentsResponse,
  CreateCommentResponse,
} from "../types/responces";

class CommentsService {
  // Get Post Comments
  async getPostComments(postId: string): Promise<CommentsResponse> {
    const { data } = await axios.get(
      `https://route-posts.routemisr.com/posts/${postId}/comments`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    return data;
  }

  // Create Comment
  async createComment(
    postId: string,
    commentContent: string
  ): Promise<CreateCommentResponse> {
    const formData = new FormData();
    formData.set("content", commentContent);

    const { data } = await axios.post(
      `https://route-posts.routemisr.com/posts/${postId}/comments`,
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    return data;
  }

  // Delete Comment
  async deleteComment(
    postId: string,
    commentId: string
  ) {
    const { data } = await axios.delete(
      `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    return data;
  }
  // Edit Comment
async editComment(
  postId: string,
  commentId: string,
  content: string
) {
  const formData = new FormData();
  formData.set("content", content);

  const { data } = await axios.put(
    `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
    formData,
    {
      headers: {
        token: localStorage.getItem("token"),
      },
    }
  );

  return data;
}
  






}

export const commentsService = new CommentsService();
