import { useEffect } from "react";

const APP_NAME = "Circle";

// Sets the browser tab title, e.g. "Feed · Circle". Screen readers announce it on every page change.
export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${APP_NAME}` : APP_NAME;
  }, [title]);
}