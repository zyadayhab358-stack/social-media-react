import type { Post } from "../interfaces/post";
import type { Pagination } from "./Pagination";
import type { Comment } from "../interfaces/comment";
import type { CreatedComment } from "../interfaces/createComment";

export type PostsResponse= {
  success: boolean;
  message: string;
  data: {
    posts: Post[];
    pagination: Pagination;
  };
}
export type SinglePostsResponse= {
  success: boolean;
  message: string;
  data: {
    post: Post;
  };
}


export interface CommentsResponse {
  success: boolean;
  message: string;
  data: {
    comments: Comment[];
  };
  meta: {
    pagination: Pagination;
  };
}



export interface CommentCreator {
  _id: string;
  name: string;
  username: string;
  photo: string;
}


export interface DeletePostResponse {
  success: boolean;
  message: string;
}

export interface CreateCommentResponse {
  success: boolean;
  message: string;
  data: {
    comment: CreatedComment;
  };
}