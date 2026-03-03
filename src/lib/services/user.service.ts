// services/user.service.ts
import { apiFetch } from "@/lib/http/api-client";

export const UserService = {
  getProfile: (token?: string) => apiFetch("/api/user/profile", { token }),
};
