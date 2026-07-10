import { defineStore } from "pinia";
import { ref } from "vue";

export const useAuthStore = defineStore("auth", () => {
  const user = ref<unknown | null>(null);
  const isAuthenticated = ref(false);
  const login = async (_email: string, _password: string): Promise<boolean> => {
    throw new Error("Not implemented");
  };
  const logout = () => {
    throw new Error("Not implemented");
  };
  const restoreUser = () => {};
  return {
    user,
    isAuthenticated,
    login,
    logout,
    restoreUser,
  };
});
