import { createRouter, createWebHistory } from "vue-router";
import BackendLayout from "@/components/BackendLayout.vue";
import AuthLayout from "@/components/AuthLayout.vue";

const backendRoutes = [
  {
    path: "/back",
    name: "BackendLayout",
    component: BackendLayout,
    children: [
      {
        path: "/back/dashboard",
        name: "Dashboard",
        meta: { title: "数据分析", icon: "PieChart" },
        component: () => import("@/views/dashboard.vue"),
      },
      {
        path: "/back/knowledge", // 知识文章
        name: "Knowledge",
        meta: { title: "知识文章", icon: "ChatLineSquare" },
        component: () => import("@/views/knowledge.vue"),
      },
      {
        path: "/back/consultations",
        name: "Consultations",
        meta: { title: "咨询记录", icon: "Message" },
        component: () => import("@/views/consultations.vue"),
      },
      {
        path: "/back/emotional",
        name: "Emotional",
        meta: { title: "情绪日志", icon: "User" },
        component: () => import("@/views/emotional.vue"),
      },
    ],
  },
  {
    path: "/auth",
    component: AuthLayout,
    children: [
      {
        path: "/auth/login",
        name: "Login",
        meta: { title: "登录" },
        component: () => import("@/views/login.vue"),
      },
       {
        path: "/auth/register",
        name: "Register",
        meta: { title: "注册" },
        component: () => import("@/views/register.vue"),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes: backendRoutes,
});

export default router;
