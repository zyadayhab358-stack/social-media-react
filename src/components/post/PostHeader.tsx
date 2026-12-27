import { useContext } from "react";
import {
  Avatar,
  Button,
  CardHeader,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/react";
import type { Post } from "../../interfaces/post";
import { authContext } from "../../contexts/authContext";
import { timeAgo } from "../../helpers/timeAgo";
import { EditIcon, GlobeIcon, LockIcon, MoreIcon, TrashIcon } from "../icons/PostIcons";

interface PostHeaderProps {
  post: Post;
  onDelete: () => void;
}

export default function PostHeader({ post, onDelete }: PostHeaderProps) {
  const { user } = useContext(authContext);
  const isPublic = post.privacy === "public";
  // Only the author can edit or delete a post
  const isOwner = !!user && user._id === post.user._id;

  return (
    <CardHeader className="flex justify-between items-start px-5 pt-5 pb-3">
      <div className="flex items-center gap-3 min-w-0">
        <Avatar
          src={post.user.photo}
          name={post.user.name}
          className="w-12 h-12 shrink-0"
          isBordered
          color="primary"
        />

        <div className="flex flex-col min-w-0">
          <h3 className="text-sm font-bold text-foreground truncate">
            {post.user.name}
          </h3>

          <div className="flex flex-wrap items-center gap-x-2 text-xs text-default-500">
            <span>@{post.user.username}</span>
            <span aria-hidden="true">•</span>
            <span>{timeAgo(post.createdAt)}</span>
            <span aria-hidden="true">•</span>
            <span
              className="inline-flex items-center gap-1"
              title={isPublic ? "Public post" : "Private post"}
            >
              {isPublic ? <GlobeIcon /> : <LockIcon />}
              <span className="sr-only">{isPublic ? "Public" : "Private"}</span>
            </span>
          </div>
        </div>
      </div>

      {isOwner && (
        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Button
              isIconOnly
              variant="light"
              radius="full"
              className="text-default-500 text-xl shrink-0"
              aria-label="Post actions"
            >
              <MoreIcon />
            </Button>
          </DropdownTrigger>

          <DropdownMenu aria-label="Post actions" variant="flat">
            {/* Edit is disabled until the "edit post" task is implemented */}
            <DropdownItem
              key="edit"
              isDisabled
              startContent={<EditIcon className="text-lg" />}
            >
              Edit
            </DropdownItem>

            <DropdownItem
              key="delete"
              color="danger"
              className="text-danger"
              startContent={<TrashIcon className="text-lg" />}
              onPress={onDelete}
            >
              Delete
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      )}
    </CardHeader>
  );
}