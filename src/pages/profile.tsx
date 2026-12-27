import { useContext } from "react";
import { format, isValid } from "date-fns";
import { Avatar, Skeleton } from "@heroui/react";
import { authContext } from "../contexts/authContext";
import { usePosts } from "../hooks/usePosts";
import PostCard from "../components/postCard";
import PostSkeleton from "../components/post/PostSkeleton";
import StateMessage from "../components/StateMessage";
import { CommentIcon } from "../components/icons/PostIcons";

function formatDate(value: string | undefined, pattern: string) {
  if (!value) return "—";
  const date = new Date(value);
  return isValid(date) ? format(date, pattern) : "—";
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl bg-default-100 px-3 py-3 text-center">
      <p className="text-lg font-bold text-foreground">{value}</p>
      <p className="text-xs text-default-500">{label}</p>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="text-default-500">{label}</span>
      <span className="truncate text-foreground">{value}</span>
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <section
      aria-hidden="true"
      className="overflow-hidden rounded-2xl border border-divider bg-content1 shadow-sm"
    >
      <Skeleton className="h-36 w-full sm:h-52" />
      <div className="px-5 pb-5">
        <Skeleton className="-mt-12 h-24 w-24 rounded-full" />
        <Skeleton className="mt-3 h-5 w-40 rounded-lg" />
        <Skeleton className="mt-2 h-4 w-28 rounded-lg" />
        <div className="mt-5 grid grid-cols-3 gap-3">
          <Skeleton className="h-16 rounded-xl" />
          <Skeleton className="h-16 rounded-xl" />
          <Skeleton className="h-16 rounded-xl" />
        </div>
      </div>
    </section>
  );
}

export default function Profile() {
  const { user } = useContext(authContext);
  const { posts, getPosts, isLoading } = usePosts();

  if (!user) {
    return (
      <div className="mx-auto w-full max-w-2xl px-4 py-6">
        <ProfileSkeleton />
      </div>
    );
  }

  // NOTE: there is no "posts of one user" request yet, so we filter the posts the feed already loaded.
  // Replace this with the real endpoint once it is confirmed in the API docs.
  const myPosts = posts.filter((post) => post.user._id === user._id);
  const gender = user.gender ? user.gender.charAt(0).toUpperCase() + user.gender.slice(1) : "—";

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 px-4 py-6">
      <section className="overflow-hidden rounded-2xl border border-divider bg-content1 shadow-sm">
        {/* Cover */}
        <div className="h-36 w-full bg-linear-to-r from-primary/70 to-secondary/60 sm:h-52">
          {user.cover && (
            <img src={user.cover} alt="" className="h-full w-full object-cover" />
          )}
        </div>

        <div className="px-5 pb-5">
          <Avatar
            src={user.photo}
            name={user.name}
            isBordered
            color="primary"
            className="-mt-12 h-24 w-24 text-large"
          />

          <div className="mt-3">
            <h1 className="text-xl font-bold text-foreground">{user.name}</h1>
            <p className="text-sm text-default-500">@{user.username}</p>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            <Stat label="Followers" value={user.followersCount} />
            <Stat label="Following" value={user.followingCount} />
            <Stat label="Bookmarks" value={user.bookmarksCount} />
          </div>

          <div className="mt-5 flex flex-col gap-2 border-t border-divider pt-4">
            <InfoRow label="Email" value={user.email} />
            <InfoRow label="Gender" value={gender} />
            <InfoRow label="Birthday" value={formatDate(user.dateOfBirth, "d MMMM yyyy")} />
            <InfoRow label="Joined" value={formatDate(user.createdAt, "MMMM yyyy")} />
          </div>
        </div>
      </section>

      <h2 className="px-1 text-lg font-semibold text-foreground">Your recent posts</h2>

      {isLoading && (
        <div role="status" aria-live="polite" className="flex flex-col gap-5">
          <span className="sr-only">Loading posts...</span>
          <PostSkeleton />
        </div>
      )}

      {!isLoading && myPosts.length === 0 && (
        <StateMessage
          icon={<CommentIcon />}
          title="No posts yet"
          description="When you share something, it will show up here."
        />
      )}

      {myPosts.map((post) => (
        <PostCard key={post._id} post={post} onDeleted={getPosts} getPosts={getPosts} />
      ))}
    </div>
  );
}