import { useState } from "react";
import { addToast, Card, CardBody, Divider } from "@heroui/react";
import type { Post } from "../interfaces/post";
import type { Comment } from "../interfaces/comment";
import { postServices } from "../services/postsServices";
import { commentsService } from "../services/commentsService";
import { getErrorMessage } from "../helpers/getErrorMessage";
import ConfirmDialog from "./ConfirmDialog";
import PostHeader from "./post/PostHeader";
import PostActions from "./post/PostActions";
import CommentForm from "./post/CommentForm";
import CommentList from "./post/CommentList";

interface PostCardProps {
  post: Post;
  comments?: Comment[];
  // called after the post is deleted (feed: refetch, details page: go back to the feed)
  onDeleted?: () => unknown;
  // called after a comment is created, edited or deleted so the screen can refresh
  getPosts?: () => unknown;
}

export default function PostCard({ post, comments, onDeleted, getPosts }: PostCardProps) {
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  async function confirmDeletePost() {
    try {
      setIsDeleting(true);
      await postServices.deletePost(post._id);
      setIsDeleteOpen(false);
      addToast({ title: "Post deleted", color: "success" });
      await onDeleted?.();
    } catch (error) {
      addToast({
        title: "Couldn't delete the post",
        description: getErrorMessage(error),
        color: "danger",
      });
    } finally {
      setIsDeleting(false);
    }
  }

  // The three comment handlers throw on failure; CommentForm / CommentItem show the toast.
  async function handleCreateComment(content: string) {
    await commentsService.createComment(post._id, content);
    await getPosts?.();
  }

  async function handleEditComment(commentId: string, content: string) {
    await commentsService.editComment(post._id, commentId, content);
    await getPosts?.();
  }

  async function handleDeleteComment(commentId: string) {
    await commentsService.deleteComment(post._id, commentId);
    await getPosts?.();
  }

  return (
    <Card className="w-full max-w-2xl mx-auto bg-content1 border border-divider shadow-sm rounded-2xl overflow-hidden">
      <PostHeader post={post} onDelete={() => setIsDeleteOpen(true)} />

      <CardBody className="px-5 pt-0 pb-4 gap-4">
        {post.body && (
          <p className="text-[15px] text-foreground leading-7 whitespace-pre-wrap break-words">
            {post.body}
          </p>
        )}

        {post.image && (
          <div className="rounded-xl overflow-hidden border border-divider">
            <img
              src={post.image}
              alt={`Image shared by ${post.user.name}`}
              loading="lazy"
              className="w-full max-h-[500px] object-cover"
            />
          </div>
        )}

        <PostActions post={post} />

        <Divider />

        <CommentForm onSubmit={handleCreateComment} />

        <CommentList
          comments={comments}
          topComment={post.topComment}
          onEdit={handleEditComment}
          onDelete={handleDeleteComment}
        />
      </CardBody>

      <ConfirmDialog
        isOpen={isDeleteOpen}
        title="Delete post?"
        message="This post and its comments will be permanently removed."
        isLoading={isDeleting}
        onConfirm={confirmDeletePost}
        onClose={() => setIsDeleteOpen(false)}
      />
    </Card>
  );
}