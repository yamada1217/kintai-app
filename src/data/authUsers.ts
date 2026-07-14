import type { AuthUser } from "@/types/authUser";

type MockAuthUser = AuthUser & { password: string };

export const mockAuthUsers: MockAuthUser[] = [
  {
    id: 1,
    name: "山田太郎",
    email: "yamada.tarou@gmail.com",
    password: "password123",
  },
];
