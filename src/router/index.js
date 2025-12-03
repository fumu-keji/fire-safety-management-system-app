import { createRouter, createWebHashHistory } from "vue-router";
// 引入模块路由

const routes = [
  {
    path: "/",
    component: () => import("@/components/singleComponent/AppSkeleton.vue"),
    redirect: { name: "Dashboard" },
    children: [
      {
        path: "Dashboard",
        name: "Dashboard",
        meta: { activeMenuIndex: "Dashboard"},
        component: () => import("@/views/business/Dashboard/Dashboard.vue"),
      },
      {
        path: "HazardManagement",
        name: "HazardManagement",
        meta: { activeMenuIndex: "HazardManagement"},
        component: () => import("@/views/business/HazardManagement/HazardManagement.vue"),
      },
      {
        path: "EmergencyManagement",
        name: "EmergencyManagement",
        meta: { activeMenuIndex: "EmergencyManagement"},
        component: () => import("@/views/business/EmergencyManagement/EmergencyManagement.vue"),
      },
      {
        path: "PersonalCenter",
        name: "PersonalCenter",
        meta: { activeMenuIndex: "PersonalCenter"},
        component: () => import("@/views/business/PersonalCenter/PersonalCenter.vue"),
      },

    ],
  },

];
export const router = createRouter({
    history: createWebHashHistory(),
    routes: routes
});
