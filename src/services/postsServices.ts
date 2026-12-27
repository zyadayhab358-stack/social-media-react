import axios from "axios";
import type { PostsResponse, SinglePostsResponse } from "../types/responces";
import type { DeletePostResponse } from "../types/responces";

class PostServices {
  async getAllPosts(): Promise<PostsResponse> {
    const { data } = await axios.get("https://route-posts.routemisr.com/posts", {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
    return data;
  }

  async getPostDetails(postId: string): Promise<SinglePostsResponse> {
    const { data } = await axios.get(
      `https://route-posts.routemisr.com/posts/${postId}`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data;
  }

  async createPost(caption: string, file: File | null) {
    const formData = new FormData();
    formData.set("body", caption);
    if (file) formData.set("image", file);

    const { data } = await axios.post(
      "https://route-posts.routemisr.com/posts",
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    return data;
  }

  // axios (unlike fetch) throws on 4xx/5xx, so callers can show a real error
  async deletePost(postId: string): Promise<DeletePostResponse> {
    const { data } = await axios.delete(
      `https://route-posts.routemisr.com/posts/${postId}`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data;
  }
}

export const postServices = new PostServices();