import { defineStore } from "pinia";
import { ref } from "vue";

import type { AuthUser } from "@/types/authUser";
import { mockAuthUsers } from "@/data/authUsers";

const AUTH_STORAGE_KEY = "auth_user";

export const useAuthStore = defineStore("auth", () => {
  const user = ref<AuthUser | null>(null);
  const isAuthenticated = ref(false);

  const login = (email: string, password: string) => {
    const matched = mockAuthUsers.find(
      (u) => u.email === email && u.password === password,
    );
    if (!matched) {
      return false;
    }

    const { password: _password, ...authUser } = matched;
    user.value = authUser;
    isAuthenticated.value = true;
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authUser));

    return true;
  };

  const logout = () => {
    user.value = null;
    isAuthenticated.value = false;
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  const restoreUser = () => {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!stored) {
      return;
    }
    user.value = JSON.parse(stored) as AuthUser;
    isAuthenticated.value = true;
  };
  return {
    user,
    isAuthenticated,
    login,
    logout,
    restoreUser,
  };
});
