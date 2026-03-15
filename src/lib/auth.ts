export function getAuthToken() {
  return localStorage.getItem("token");
}

export function getAuthRole() {
  return localStorage.getItem("role") as "user" | "admin" | "driver" | null;
}

export function setAuthSession(token: string, role: string) {
  localStorage.setItem("token", token);
  localStorage.setItem("role", role);
}

export function clearAuthSession() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
}
