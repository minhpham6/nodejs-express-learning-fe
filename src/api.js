const base = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "");

export async function api(
  path,
  { method = "GET", body, token, onUnauthorized, signal } = {},
) {
  if (!base)
    throw new Error("Missing VITE_API_URL. Check the frontend configuration.");
  if (
    !path.startsWith("/") ||
    new URL(base + path).origin !== new URL(base).origin
  )
    throw new Error("Invalid API path.");
  const headers = {};
  if (token) headers.Authorization = "Bearer " + token;
  if (body != null && !(body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(body);
  }
  const response = await fetch(base + path, {
    method,
    body,
    headers,
    signal,
    redirect: "error",
  });
  if (response.status === 401 && token) onUnauthorized?.();
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) {
    const error = new Error(
      data?.message || "Request failed. Please try again.",
    );
    error.status = response.status;
    throw error;
  }
  return data;
}

export function imageUrl(path) {
  if (!path) return undefined;
  if (/^https?:\/\//i.test(path)) return path;
  return base + "/" + path.replaceAll("\\", "/").replace(/^\/+/, "");
}
