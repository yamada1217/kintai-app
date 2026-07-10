import { createRouter, createWebHistory } from "vue-router";
import DefaultLayout from "@/Layouts/DefaultLayout.vue";
import AuthLayout from "@/Layouts/AuthLayout.vue";
import Login from "@/views/Login.vue";
import Dashboard from "@/views/Dashboard.vue";
import { useAuthStore } from "@/stores/auth";

const routes = [
  {
    path: "/login",
    component: AuthLayout,
    children: [
      {
        path: "",
        name: "Login",
        component: Login,
      },
    ],
  },
  {
    path: "/",
    component: DefaultLayout,
    meta: { requiresAuth: true },
    redirect: { name: "Dashboard" },
    children: [{ path: "dashboard", name: "Dashboard", component: Dashboard }],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to) => {
  const auth = useAuthStore();
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth);
  if (requiresAuth && !auth.isAuthenticated) {
    return { name: "Login" };
  }
  return true;
});
export default router;
