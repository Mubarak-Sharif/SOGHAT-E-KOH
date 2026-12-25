export function formatPrice(n: number): string {
  return "Rs " + n.toLocaleString("en-PK");
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
