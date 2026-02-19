import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/LoginView.vue')
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../views/DashboardView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/employees',
    name: 'Employees',
    component: () => import('../views/EmployeesView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/departments',
    name: 'Departments',
    component: () => import('../views/DepartmentsView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/workouts',
    name: 'Workouts',
    component: () => import('../views/WorkoutsView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/budgets',
    name: 'Budgets',
    component: () => import('../views/BudgetsView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/boards/notice',
    name: 'NoticeBoard',
    component: () => import('../views/NoticeBoardView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/boards/free',
    name: 'FreeBoard',
    component: () => import('../views/FreeBoardView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/leaderboard',
    name: 'Leaderboard',
    component: () => import('../views/LeaderboardView.vue'),
    meta: { requiresAuth: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// Navigation guard for authentication
router.beforeEach((to, from, next) => {
  const sessionId = sessionStorage.getItem('sessionId');

  if (to.meta.requiresAuth && !sessionId) {
    next('/login');
  } else if (to.path === '/login' && sessionId) {
    next('/dashboard');
  } else {
    next();
  }
});

export default router;
