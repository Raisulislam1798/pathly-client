"use client";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

let tokenCache = null;
let tokenExpiry = 0;
let cachedUserId = null;

async function getValidToken(currentUserId) {
  const now = Date.now();
  
  if (currentUserId && cachedUserId !== currentUserId) {
    tokenCache = null;
    tokenExpiry = 0;
    cachedUserId = currentUserId;
  }
  
  if (tokenCache && now < tokenExpiry - 30000) {
    return tokenCache;
  }
  
  try {
    const res = await fetch(`${API_BASE}/api/auth/token`, {
      method: "GET",
      credentials: "include",
    });
    
    if (res.ok) {
      const data = await res.json();
      tokenCache = data.token;
      const payload = JSON.parse(atob(tokenCache.split(".")[1]));
      tokenExpiry = payload.exp * 1000;
      if (payload.sub) {
        cachedUserId = payload.sub;
      }
      return tokenCache;
    }
  } catch (e) {
    console.warn("Failed to fetch JWT token:", e);
  }
  
  return null;
}

export async function apiFetch(path, options = {}) {
  const { method = "GET", body, headers = {}, ...rest } = options;
  
  const { getSession } = await import("@/lib/auth-client");
  const session = await getSession();
  const currentUserId = session?.user?.id || session?.user?._id;
  
  const token = await getValidToken(currentUserId);
  
  const requestHeaders = {
    "Content-Type": "application/json",
    ...headers,
  };
  
  if (token) {
    requestHeaders.Authorization = `Bearer ${token}`;
  }
  
  const config = {
    method,
    headers: requestHeaders,
    credentials: "include",
    ...rest,
  };
  
  if (body && method !== "GET" && method !== "HEAD") {
    config.body = JSON.stringify(body);
  }
  
  let response = await fetch(`${API_BASE}${path}`, config);
  
  if (response.status === 401) {
    tokenCache = null;
    tokenExpiry = 0;
    
    const newToken = await getValidToken(currentUserId);
    if (newToken) {
      requestHeaders.Authorization = `Bearer ${newToken}`;
      response = await fetch(`${API_BASE}${path}`, {
        ...config,
        headers: requestHeaders,
      });
    }
  }
  
  let data;
  const contentType = response.headers.get("content-type");
  if (contentType?.includes("application/json")) {
    data = await response.json();
  } else {
    data = await response.text();
  }
  
  if (!response.ok) {
    const error = new Error(data?.message || data?.error || `HTTP ${response.status}`);
    error.status = response.status;
    error.code = data?.code;
    error.data = data;
    throw error;
  }
  
  return data;
}

export const api = {
  get: (path) => apiFetch(path),
  post: (path, body) => apiFetch(path, { method: "POST", body }),
  patch: (path, body) => apiFetch(path, { method: "PATCH", body }),
  delete: (path) => apiFetch(path, { method: "DELETE" }),
  clearTokenCache: () => {
    tokenCache = null;
    tokenExpiry = 0;
    cachedUserId = null;
  }
};