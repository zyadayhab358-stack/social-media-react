import { useContext, useState } from "react";
import { addToast, Avatar, Button, Input } from "@heroui/react";
import { authContext } from "../../contexts/authContext";
import { getErrorMessage } from "../../helpers/getErrorMessage";
import { SendIcon } from "../icons/PostIcons";

interface CommentFormProps {
  onSubmit: (content: string) => Promise<void>;
}

export default function CommentForm({ onSubmit }: CommentFormProps) {
  const { user } = useContext(authContext);
  const [text, setText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const canSend = text.trim().length > 0;

  async function handleSubmit() {
    const content = text.trim();
    if (!content || isLoading) return;

    try {
      setIsLoading(true);
      await onSubmit(content);
      setText("");
    } catch (error) {
      // the text stays in the input so the user can retry
      addToast({
        title: "Couldn't add your comment",
        description: getErrorMessage(error),
        color: "danger",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex items-center gap-3">
      <Avatar src={user?.photo} name={user?.name} size="sm" className="shrink-0" />

      <Input
        aria-label="Write a comment"
        placeholder="Write a comment..."
        radius="full"
        className="flex-1"
        value={text}
        onValueChange={setText}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSubmit();
        }}
        endContent={
          <Button
            isIconOnly
            size="sm"
            radius="full"
            color="primary"
            variant={canSend ? "solid" : "light"}
            isLoading={isLoading}
            isDisabled={!canSend}
            onPress={handleSubmit}
            aria-label="Send comment"
          >
            <SendIcon />
          </Button>
        }
      />
    </div>
  );
}