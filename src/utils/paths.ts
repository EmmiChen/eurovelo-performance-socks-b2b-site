export function withBase(path = "/") {
  if (!path.startsWith("/")) return path;

  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  if (path === "/") return `${base}/`;

  return `${base}${path}`;
}
