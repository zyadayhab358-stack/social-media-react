import type { ReactNode } from "react";
import { Button } from "@heroui/react";

interface StateMessageProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  isActionLoading?: boolean;
}

// One component for empty states and error states (used by the feed, and later by profile pages).
export default function StateMessage({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  isActionLoading = false,
}: StateMessageProps) {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-3 rounded-2xl border border-divider bg-content1 px-6 py-12 text-center">
      {icon && (
        <div className="text-4xl text-default-400" aria-hidden="true">
          {icon}
        </div>
      )}

      <h2 className="text-lg font-semibold text-foreground">{title}</h2>

      {description && <p className="max-w-sm text-sm text-default-500">{description}</p>}

      {actionLabel && onAction && (
        <Button color="primary" onPress={onAction} isLoading={isActionLoading}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}