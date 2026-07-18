import type { AuthUser } from "@/types/authUser";

type MockAuthUser = AuthUser & { password: string };
/**
 * 開発用モックデータ
 * API接続後は削除予定
 */
export const mockAuthUsers: MockAuthUser[] = [
  {
    id: 1,
    name: "山田太郎",
    email: "yamada.tarou@gmail.com",
    password: "password123",
  },
];
