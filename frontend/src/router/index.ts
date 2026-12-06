import { createRouter, createWebHistory } from "vue-router";
import AuthLayout from "@/layout/AuthLayout.vue";
import DefaultLayout from "@/layout/DefaultLayout.vue";
import { authStore } from "@/stores/StoreAuth";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      component: DefaultLayout,
      children: [
        {
          path: "",
          component: () => import("@/pages/HeroPage.vue"),
          name: "heroPage",
        },
      ],
    },
    {
      path: "/student",
      component: DefaultLayout,
      meta: { requiresAuth: true, justStudent: true },
      children: [
        {
          path: "home",
          component: () => import("@/pages/Student/StudentHome.vue"),
          name: "studentHome",
        },
        {
          path: "documents",
          component: () => import("@/pages/Student/StudentDocuments.vue"),
          name: "studentDocuments",
        },
        {
          path: "teachers",
          component: () => import("@/pages/Student/StudentTeachers.vue"),
          name: "studentTeachers",
        },
        {
          path: "profile",
          component: () => import("@/pages/Student/Profile.vue"),
          name: "studentProfile",
        },
        {
          path: "teachers/:id",
          component: () => import("@/pages/Professor/ProfessorProfile.vue"),
          name: "professorProfile",
        },
      ],
    },
    {
      path: "/professor",
      component: DefaultLayout,
      meta: { requiresAuth: true, justTeacher: true },
      children: [
        {
          path: "profile",
          component: () => import("@/pages/Professor/Profile.vue"),
          name: "teacherProfile",
          meta: { requiresTeacher: true },
        },
        {
          path: "dashboard",
          component: () => import("@/pages/Professor/ProfessorDashboard.vue"),
          name: "professorDashboard",
          meta: { requiresTeacher: true },
        },
      ],
    },
    {
      path: "/adm",
      component: DefaultLayout,
      meta: { requiresAuth: true, requiresAdmin: true },
      children: [
        {
          path: "dashboard",
          component: () => import("@/pages/Adm/Dashboard.vue"),
          name: "adminDashboard",
        },
        {
          path: "disciplines",
          component: () => import("@/pages/Adm/Disciplines.vue"),
          name: "adminDisciplines",
        },
        {
          path: "documents",
          component: () => import("@/pages/Adm/AdminDocuments.vue"),
          name: "adminDocuments",
        },
        {
          path: "reviews",
          component: () => import("@/pages/Adm/AdminReviews.vue"),
          name: "adminReviews",
        },
      ],
    },
    {
      path: "/login",
      component: AuthLayout,
      children: [
        {
          path: "enter",
          component: () => import("@/pages/Auth/Login.vue"),
          name: "login",
        },
        {
          path: "register",
          component: () => import("@/pages/Auth/Register.vue"),
          name: "register",
        },
      ],
    },
    {
      path: "/block",
      name: "block-page",
      component: () => import("@/pages/Block.vue"),
    },
    {
      path: "/:pathMatch(.*)*",
      name: "not-found",
      component: DefaultLayout,
      children: [
        {
          path: "",
          component: () => import("@/pages/NotFound.vue"),
        },
      ],
    },
  ],
});

router.beforeEach(async (to) => {
  const auth = authStore();
  if (to.meta.requiresAuth) {
    if (!auth.isLoged) {
      return { name: "login" };
    }
  }

  if (to.meta.requiresAdmin) {
    if (auth.role != "admin") {
      return { name: "login" };
    }
  }

  if (to.meta.justStudent) {
    if (auth.role != "student") {
      return { name: "block-page" };
    }
  }

  if (to.meta.justTeacher) {
    if (auth.role != "teacher") {
      return { name: "block-page" };
    }
  }
});

export default router;
