import { Button } from "@heroui/react";
import { Link } from "react-router-dom";
import type { Post } from "../../interfaces/post";
import { CommentIcon, HeartIcon, ShareIcon } from "../icons/PostIcons";

interface PostActionsProps {
  post: Post;
}

export default function PostActions({ post }: PostActionsProps) {
  return (
    <div className="flex flex-col gap-3">
      {/* Statistics */}
      <div className="flex items-center justify-between text-xs text-default-500">
        <span className="inline-flex items-center gap-1">
          <HeartIcon className="text-sm text-danger" />
          {post.likesCount} Likes
        </span>

        <div className="flex items-center gap-3">
          <span>{post.commentsCount} Comments</span>
          <span>{post.sharesCount} Shares</span>
        </div>
      </div>

      {/* Actions: on very small screens only the icons are shown (aria-label keeps them accessible) */}
      <div className="grid grid-cols-3 gap-2">
        {/* TODO: connect to PUT /posts/:postId/like */}
        <Button
          variant="light"
          aria-label="Like"
          className="min-w-0 px-2 font-medium text-default-600"
          startContent={<HeartIcon className="text-lg" />}
        >
          <span className="hidden min-[400px]:inline">Like</span>
        </Button>

        <Button
          as={Link}
          to={`/post/${post._id}`}
          variant="light"
          aria-label="Comment"
          className="min-w-0 px-2 font-medium text-default-600"
          startContent={<CommentIcon className="text-lg" />}
        >
          <span className="hidden min-[400px]:inline">Comment</span>
        </Button>

        {/* TODO: connect to POST /posts/:postId/share */}
        <Button
          variant="light"
          aria-label="Share"
          className="min-w-0 px-2 font-medium text-default-600"
          startContent={<ShareIcon className="text-lg" />}
        >
          <span className="hidden min-[400px]:inline">Share</span>
        </Button>
      </div>
    </div>
  );
}