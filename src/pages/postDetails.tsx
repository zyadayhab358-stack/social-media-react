import { Link, useNavigate, useParams } from "react-router-dom";
import { Button, Spinner } from "@heroui/react";
import PostCard from "../components/postCard";
import { ArrowLeftIcon } from "../components/icons/PostIcons";
import { usePost } from "../hooks/usePost";
import { usePostComments } from "../hooks/usePostComments";
import { getErrorMessage } from "../helpers/getErrorMessage";

export default function PostDetails() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const postQuery = usePost(postId);
  const commentsQuery = usePostComments(postId);

  // After any comment change we refresh BOTH the post (counters) and the comments list
  async function refresh() {
    await Promise.all([postQuery.refetch(), commentsQuery.refetch()]);
  }

  if (postQuery.isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner label="Loading post..." />
      </div>
    );
  }

  if (postQuery.isError || !postQuery.data) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center flex flex-col items-center gap-4">
        <p className="text-default-500">
          {getErrorMessage(postQuery.error, "This post could not be loaded.")}
        </p>
        <div className="flex gap-2">
          <Button color="primary" onPress={() => postQuery.refetch()}>
            Try again
          </Button>
          <Button as={Link} to="/" variant="light">
            Back to feed
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-4 py-6 px-4">
      <Button
        as={Link}
        to="/"
        variant="light"
        size="sm"
        className="self-start text-default-600"
        startContent={<ArrowLeftIcon className="text-base" />}
      >
        Back to feed
      </Button>

      <PostCard
        post={postQuery.data}
        comments={commentsQuery.data}
        getPosts={refresh}
        onDeleted={() => navigate("/")}
      />
    </div>
  );
}