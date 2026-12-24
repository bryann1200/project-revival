export const memberActions = ["detail", "add", "review", "haz", "edit", "save", "invite"] as const;
export function needsSignIn(action: string, signedIn: boolean): boolean {
  return !signedIn && memberActions.some(item => item === action);
}
export function safeReturnPath(value: unknown): string {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/trails";
  const path = value.split("?")[0];
  return ["/", "/trails", "/my-hikes", "/hike-log", "/party", "/badges"].includes(path ?? "") ? value : "/trails";
}
