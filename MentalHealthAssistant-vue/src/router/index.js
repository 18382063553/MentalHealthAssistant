import { createRouter, createWebHistory } from "vue-router";
import BackendLayout from "@/components/BackendLayout.vue";
import AuthLayout from "@/components/AuthLayout.vue";
import FrontendLayout from "@/components/FrontendLayout.vue";

const backendRoutes = [
  {
    path: "/back",
    redirect: "/back/dashboard",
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

const frontendRoutes = [
  {
    path: "/",
    redirect: "/home",
    name: "FrontendLayout",
    component: FrontendLayout,
    children: [
      {
        path: "/",
        name: "home",
        component: () => import("@/views/home.vue"),
      },
      {
        path: "/consultation",
        name: "Consultation",
        component: () => import("@/views/consultation.vue"),
      },
      {
        path: "/emotion-diary",
        name: "EmotionDiary",
        component: () => import("@/views/emotionDiary.vue"),
      },
      {
        path: "/knowledge",
        name: "Knowledge",
        component: () => import("@/views/frontendKnowledge.vue"),
      },
    ],
  },
];

// const routes = [...backendRoutes, ...frontendRoutes];

const router = createRouter({
  history: createWebHistory(),
  routes: [...backendRoutes, ...frontendRoutes],
});

// 路由守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");
  if (!token) {
    // 未登录：访问后台重定向到登录页，其他路径放行
    if (to.path.startsWith("/back")) {
      next("/auth/login");
    } else {
      next();
    }
    return;
  }

  // 已登录
  try {
    const userInfo = JSON.parse(localStorage.getItem("userInfo") || "null");
    if (userInfo?.userType == 2) {
      if (to.path.startsWith("/back")) {
        next();
      } else {
        next("/back/dashboard");
      }
    } else if (userInfo?.userType == 1) {
      // 访问前台页面
      if (to.path.startsWith("/back") || to.path.startsWith("/auth")) {
        next("/");
      } else {
        next();
      }
    }
  } catch (e) {
    // userInfo 解析失败，忽略
  }
  next();
});

export default router;
