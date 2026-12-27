import CreatePost from "../components/CreatePost";
import PostCard from "../components/postCard";
import PostSkeleton from "../components/post/PostSkeleton";
import StateMessage from "../components/StateMessage";
import { AlertIcon, CommentIcon } from "../components/icons/PostIcons";
import { getErrorMessage } from "../helpers/getErrorMessage";
import { usePosts } from "../hooks/usePosts";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
export default function Feed() {
    useDocumentTitle("Feed");
  const { posts, getPosts, isLoading, isFetching, isError, error } = usePosts();

  // If a background refresh fails but we already have posts, keep showing them.
  const showError = isError && posts.length === 0;
  const showEmpty = !isLoading && !isError && posts.length === 0;

  return (
    <div className="flex flex-col gap-5 max-w-2xl mx-auto py-6 px-4">
      <CreatePost onPostCreated={getPosts} />

      {isLoading && (
        <div role="status" aria-live="polite" className="flex flex-col gap-5">
          <span className="sr-only">Loading posts...</span>
          {[0, 1, 2].map((i) => (
            <PostSkeleton key={i} />
          ))}
        </div>
      )}

      {showError && (
        <StateMessage
          icon={<AlertIcon />}
          title="Couldn't load your feed"
          description={getErrorMessage(error)}
          actionLabel="Try again"
          onAction={() => getPosts()}
          isActionLoading={isFetching}
        />
      )}

      {showEmpty && (
        <StateMessage
          icon={<CommentIcon />}
          title="No posts yet"
          description="Be the first to share something with your circle."
        />
      )}

      {posts.map((post) => (
        <PostCard key={post._id} post={post} onDeleted={getPosts} getPosts={getPosts} />
      ))}
    </div>
  );
}