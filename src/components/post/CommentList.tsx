import { Divider } from "@heroui/react";
import type { Comment } from "../../interfaces/comment";
import CommentItem from "./CommentItem";

interface CommentListProps {
  comments?: Comment[];
  topComment: Comment | null;
  onEdit: (commentId: string, content: string) => Promise<void>;
  onDelete: (commentId: string) => Promise<void>;
}

export default function CommentList({
  comments,
  topComment,
  onEdit,
  onDelete,
}: CommentListProps) {
  // On the details page we receive the full list; in the feed we only show the top comment.
  const items =
    comments && comments.length > 0 ? comments : topComment ? [topComment] : [];

  if (items.length === 0) return null;

  return (
    <>
      <Divider />
      <ul className="flex flex-col gap-3">
        {items.map((comment) => (
          <li key={comment._id}>
            <CommentItem comment={comment} onEdit={onEdit} onDelete={onDelete} />
          </li>
        ))}
      </ul>
    </>
  );
}