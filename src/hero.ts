// hero.ts
import { heroui } from "@heroui/react";

// Brand theme for Circle. Every HeroUI component (and the semantic classes
// bg-background, text-foreground, bg-content1, text-primary ...) reads these values.
export default heroui({
  themes: {
    light: {
      colors: {
        background: "#f7f6fb",
        foreground: "#14121f",
        primary: { DEFAULT: "#7c3aed", foreground: "#ffffff" },
        focus: "#7c3aed",
      },
    },
    dark: {
      colors: {
        background: "#09090f",
        foreground: "#f4f4f8",
        content1: "#14121f",
        primary: { DEFAULT: "#8b5cf6", foreground: "#ffffff" },
        focus: "#8b5cf6",
      },
    },
  },
});
