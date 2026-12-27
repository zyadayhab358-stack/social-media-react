import type { postUser } from "./postUsers";
export interface Comment {
  _id: string;
  content: string;
  commentCreator: postUser;
  post: string;
  parentComment: string | null;
  likes: string[];
  createdAt: string;
}