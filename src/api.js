const base = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "");

export async function api(path, options) {
  if (!base)
    throw new Error("Missing VITE_API_URL. Check the frontend configuration.");
  const response = await fetch(base + path, options);
  const data = await response.json().catch(() => null);
  if (!response.ok || !data)
    throw new Error(data?.message || "Request failed. Please try again.");
  return data;
}

export function imageUrl(path) {
  if (!path) return undefined;
  if (/^https?:\/\//i.test(path)) return path;
  return base + "/" + path.replaceAll("\\", "/").replace(/^\/+/, "");
}
