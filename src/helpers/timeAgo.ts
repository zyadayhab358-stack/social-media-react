import { formatDistanceToNow } from "date-fns";

// "2 hours ago" style label used by posts and comments.
export function timeAgo(date: string): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}