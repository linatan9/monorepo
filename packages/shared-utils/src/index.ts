export function cn(...classes: (string | undefined | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString();
}
