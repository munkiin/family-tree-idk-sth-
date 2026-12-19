const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export function getStoredFamilyCode(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem("familyCode");
}

export function setStoredFamilyCode(code: string | null): void {
  if (typeof window === "undefined") return;
  if (code && code.trim()) {
    window.localStorage.setItem("familyCode", code.trim());
  } else {
    window.localStorage.removeItem("familyCode");
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token =
    typeof window !== "undefined" ? window.localStorage.getItem("token") : null;
  const familyCode = getStoredFamilyCode();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (familyCode) {
    headers["x-family-code"] = familyCode;
  }

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const response = await fetch(`${API_BASE_URL}${normalizedPath}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      typeof data === "string"
        ? data
        : data?.message || data?.error || `Request failed (${response.status})`;
    throw new Error(message);
  }

  return data as T;
}