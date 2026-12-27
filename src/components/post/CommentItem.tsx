import { useContext, useState } from "react";
import {
  addToast,
  Avatar,
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Input,
} from "@heroui/react";
import type { Comment } from "../../interfaces/comment";
import { authContext } from "../../contexts/authContext";
import { getErrorMessage } from "../../helpers/getErrorMessage";
import { timeAgo } from "../../helpers/timeAgo";
import ConfirmDialog from "../ConfirmDialog";
import { EditIcon, MoreIcon, TrashIcon } from "../icons/PostIcons";

interface CommentItemProps {
  comment: Comment;
  onEdit: (commentId: string, content: string) => Promise<void>;
  onDelete: (commentId: string) => Promise<void>;
}

export default function CommentItem({ comment, onEdit, onDelete }: CommentItemProps) {
  const { user } = useContext(authContext);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Only the author can edit or delete a comment
  const isOwner = !!user && user._id === comment.commentCreator._id;

  function startEdit() {
    setDraft(comment.content);
    setIsEditing(true);
  }

  function cancelEdit() {
    setIsEditing(false);
    setDraft("");
  }

  async function saveEdit() {
    const content = draft.trim();
    if (!content || isSaving) return;

    try {
      setIsSaving(true);
      await onEdit(comment._id, content);
      cancelEdit();
    } catch (error) {
      // keep the editor open so the user does not lose the text
      addToast({
        title: "Couldn't update your comment",
        description: getErrorMessage(error),
        color: "danger",
      });
    } finally {
      setIsSaving(false);
    }
  }

  async function confirmDelete() {
    try {
      setIsDeleting(true);
      await onDelete(comment._id);
      setIsConfirmOpen(false);
    } catch (error) {
      addToast({
        title: "Couldn't delete the comment",
        description: getErrorMessage(error),
        color: "danger",
      });
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="flex gap-3 items-start">
      <Avatar
        name={comment.commentCreator.name}
        src={comment.commentCreator.photo}
        size="sm"
        className="shrink-0"
      />

      <div className="flex-1 min-w-0 bg-default-100 rounded-2xl px-3 py-2">
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2 min-w-0">
            <span className="text-xs font-bold text-foreground truncate">
              {comment.commentCreator.name}
            </span>
            <span className="text-xs text-default-400 shrink-0">
              {timeAgo(comment.createdAt)}
            </span>
          </div>

          {isOwner && (
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <Button
                  isIconOnly
                  variant="light"
                  size="sm"
                  radius="full"
                  className="text-default-500 min-w-8 w-8 h-8 shrink-0"
                  aria-label="Comment actions"
                >
                  <MoreIcon />
                </Button>
              </DropdownTrigger>

              <DropdownMenu aria-label="Comment actions">
                <DropdownItem
                  key="edit"
                  startContent={<EditIcon className="text-lg" />}
                  onPress={startEdit}
                >
                  Edit
                </DropdownItem>
                <DropdownItem
                  key="delete"
                  color="danger"
                  className="text-danger"
                  startContent={<TrashIcon className="text-lg" />}
                  onPress={() => setIsConfirmOpen(true)}
                >
                  Delete
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          )}
        </div>

        {/* Content / editor */}
        {isEditing ? (
          <div className="flex flex-col gap-2 mt-2">
            <Input
              aria-label="Edit comment"
              size="sm"
              autoFocus
              value={draft}
              onValueChange={setDraft}
              onKeyDown={(e) => {
                if (e.key === "Enter") saveEdit();
                if (e.key === "Escape") cancelEdit();
              }}
            />
            <div className="flex gap-2">
              <Button
                size="sm"
                color="primary"
                isLoading={isSaving}
                isDisabled={!draft.trim()}
                onPress={saveEdit}
              >
                Save
              </Button>
              <Button size="sm" variant="light" onPress={cancelEdit}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <p className="text-sm text-default-600 leading-6 break-words">
            {comment.content}
          </p>
        )}
      </div>

      <ConfirmDialog
        isOpen={isConfirmOpen}
        title="Delete comment?"
        message="This comment will be permanently removed."
        isLoading={isDeleting}
        onConfirm={confirmDelete}
        onClose={() => setIsConfirmOpen(false)}
      />
    </div>
  );
}