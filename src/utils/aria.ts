let id = 0;

export function useAutoId(prefix = "ui"): string {
  const rid = ++id;
  return `${prefix}-${rid}`;
}
