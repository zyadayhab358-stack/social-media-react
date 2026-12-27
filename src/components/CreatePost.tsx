import { useContext, useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { addToast, Avatar, Button, Textarea } from "@heroui/react";
import { authContext } from "../contexts/authContext";
import { postServices } from "../services/postsServices";
import { getErrorMessage } from "../helpers/getErrorMessage";
import { CloseIcon, ImageIcon } from "./icons/PostIcons";

// Client-side guard only (adjust if your backend allows more or less).
const MAX_IMAGE_SIZE_MB = 5;

interface CreatePostProps {
  onPostCreated?: () => void;
}

export default function CreatePost({ onPostCreated }: CreatePostProps) {
  const { user } = useContext(authContext);
  const [body, setBody] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // Temporary local URL so the user can see the image before uploading.
  const previewUrl = useMemo(() => (image ? URL.createObjectURL(image) : null), [image]);
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const canPost = body.trim().length > 0 || image !== null;
  const hasContent = body.length > 0 || image !== null;
  const firstName = user?.name?.split(" ")[0];

  function clearFileInput() {
    if (fileRef.current) fileRef.current.value = "";
  }

  function resetForm() {
    setBody("");
    setImage(null);
    clearFileInput();
  }

  function removeImage() {
    setImage(null);
    clearFileInput();
  }

  function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      addToast({ title: "Unsupported file", description: "Please choose an image.", color: "warning" });
      clearFileInput();
      return;
    }

    if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
      addToast({
        title: "Image is too large",
        description: `Maximum size is ${MAX_IMAGE_SIZE_MB} MB.`,
        color: "warning",
      });
      clearFileInput();
      return;
    }

    setImage(file);
  }

  async function handleSubmit() {
    if (!canPost || isLoading) return;

    try {
      setIsLoading(true);
      await postServices.createPost(body.trim(), image);
      resetForm();
      addToast({ title: "Post published", color: "success" });
      onPostCreated?.();
    } catch (error) {
      addToast({
        title: "Couldn't publish your post",
        description: getErrorMessage(error),
        color: "danger",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto bg-content1 border border-divider rounded-2xl p-4 flex flex-col gap-3">
      <div className="flex gap-3">
        <Avatar src={user?.photo} name={user?.name} className="shrink-0" />

        <Textarea
          aria-label="Post content"
          placeholder={`What's on your mind${firstName ? `, ${firstName}` : ""}?`}
          value={body}
          onValueChange={setBody}
          minRows={2}
          maxRows={8}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === "Enter") handleSubmit();
          }}
        />
      </div>

      {previewUrl && (
        <div className="relative rounded-xl overflow-hidden border border-divider">
          <img
            src={previewUrl}
            alt="Selected image preview"
            className="w-full max-h-80 object-cover"
          />
          <Button
            isIconOnly
            size="sm"
            radius="full"
            className="absolute top-2 right-2 bg-black/60 text-white"
            aria-label="Remove image"
            onPress={removeImage}
          >
            <CloseIcon />
          </Button>
        </div>
      )}

      <div className="flex items-center justify-between border-t border-divider pt-3">
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          hidden
          onChange={handleImageChange}
        />
        <Button
          variant="light"
          color="primary"
          startContent={<ImageIcon className="text-lg" />}
          isDisabled={isLoading}
          onPress={() => fileRef.current?.click()}
        >
          Photo
        </Button>

        <div className="flex gap-2">
          {hasContent && (
            <Button variant="light" isDisabled={isLoading} onPress={resetForm}>
              Cancel
            </Button>
          )}
          <Button
            color="primary"
            isLoading={isLoading}
            isDisabled={!canPost}
            onPress={handleSubmit}
          >
            Post
          </Button>
        </div>
      </div>
    </div>
  );
}