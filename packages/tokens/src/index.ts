/** Design tokens - in real app these are CSS custom properties */
export const tokens = {
  color: {
    primary: "hsl(221, 83%, 53%)",
    background: "hsl(0, 0%, 100%)",
    foreground: "hsl(222, 47%, 11%)",
    muted: "hsl(210, 40%, 96%)",
    border: "hsl(214, 32%, 91%)",
  },
  radius: {
    sm: "0.375rem",
    md: "0.5rem",
    lg: "0.75rem",
  },
} as const;

export type Tokens = typeof tokens;
