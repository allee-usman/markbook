import { createRouter, createWebHistory } from "vue-router"
import { isAuthenticated, getUserRole } from "../services/auth"

const routes = [

  {
    path: "/login",
    component: () => import("../views/auth/Login.vue")
  },

  {
    path: "/forgot-password",
    component: () => import("../views/auth/ForgotPassword.vue")
  },
  {
    path: "/signup",
    component: () => import("../views/auth/Signup.vue")
  },

  {
    path: "/",
    component: () => import("../components/layout/DashboardLayout.vue"),
    meta: { requiresAuth: true },

    children: [
      {
        path: "",
        name: "home",
        component: () => import("../views/dashboard/Home.vue")
      },
      {
        path: "students",
        name: "students",
        component: () => import("../views/dashboard/Students.vue")
      },
      {
        path: "attendance",
        name: "attendance",
        component: () => import("../views/dashboard/Attendance.vue")
      },
      {
        path: "report",
        name: "report",
        component: () => import("../views/dashboard/Report.vue")
      },
      {
        path: "announcement",
        name: "announcement",
        component: () => import("../views/dashboard/Announcement.vue")
      },
      {
        path: "help",
        name: "help",
        component: () => import("../views/dashboard/Help.vue")
      },
      {
        path: "settings",
        name: "settings",
        component: () => import("../views/dashboard/Settings.vue")
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {

  if (to.meta.requiresAuth && !isAuthenticated) {
    next("/login")
  } else {
    next()
  }

})

export default router