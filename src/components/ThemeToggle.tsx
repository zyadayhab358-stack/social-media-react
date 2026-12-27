import { Button } from "@heroui/react";
import { useTheme } from "../hooks/useTheme";
import { SunIcon } from "./icons/SunIcon";
import { MoonIcon } from "./icons/MoonIcon";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Button
      isIconOnly
      variant="light"
      radius="full"
      size="sm"
      onPress={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? <SunIcon className="text-xl" /> : <MoonIcon className="text-xl" />}
    </Button>
  );
}
