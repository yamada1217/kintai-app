import { defineStore } from "pinia";
import { ref } from "vue";

export const useAuthStore = defineStore("auth", () => {
  const user = ref<unknown | null>(null);
  const isAuthenticated = ref(false);

  // TODO: email/password を受け取り、API 認証後に user と isAuthenticated を更新する
  const login = async (_email: string, _password: string): Promise<boolean> => {
    throw new Error("Not implemented");
  };

  // TODO: state をクリアし、永続化していたユーザー情報も削除する
  const logout = () => {
    throw new Error("Not implemented");
  };

  // TODO: localStorage 等からログイン状態を復元する（main.ts の起動時に呼ばれる）
  const restoreUser = () => {};

  return {
    user,
    isAuthenticated,
    login,
    logout,
    restoreUser,
  };
});
