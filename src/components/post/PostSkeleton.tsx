import { Card, CardBody, CardHeader, Skeleton } from "@heroui/react";

// Same shape as PostCard so the page does not jump when real posts arrive.
export default function PostSkeleton() {
  return (
    <Card
      aria-hidden="true"
      className="w-full max-w-2xl mx-auto bg-content1 border border-divider shadow-sm rounded-2xl"
    >
      <CardHeader className="flex items-center gap-3 px-5 pt-5 pb-3">
        <Skeleton className="h-12 w-12 shrink-0 rounded-full" />
        <div className="flex w-full flex-col gap-2">
          <Skeleton className="h-3 w-32 rounded-lg" />
          <Skeleton className="h-3 w-48 rounded-lg" />
        </div>
      </CardHeader>

      <CardBody className="gap-3 px-5 pt-0 pb-5">
        <Skeleton className="h-4 w-full rounded-lg" />
        <Skeleton className="h-4 w-4/5 rounded-lg" />
        <Skeleton className="h-48 w-full rounded-xl" />
      </CardBody>
    </Card>
  );
}