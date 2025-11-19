import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginPage from '../views/LoginPage.vue'
import DashboardLayout from '../layouts/DashboardLayout.vue'
import DashboardHome from '../views/DashboardHome.vue'
import PurityDashboard from '../views/PurityDashboard.vue'
import DashboardKpis from '../views/DashboardKpis.vue'
import DashboardTest from '../views/DashboardTest.vue'



import { getAuth } from "firebase/auth";

const requireAuth = async (to, from, next) => {
  const auth = getAuth();

  const user = await auth.currentUser
  console.log('user ==>',user);
  if (user) {
  console.log('user enfin trouvé ====>',user);
    next()
  } else {
    next('/connexion') // redirect to login
  }
}


const requireNoAuth = async (to, from, next) => {
  const auth = getAuth();

  const user = await auth.currentUser
  console.log('user ==>',user);
  if (user) {
    next('/dashboard') // redirect to login
  } else {
    next()
  }
}
const routes = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/connexion',
    name: 'loginpage',
    component: LoginPage,
    beforeEnter: requireNoAuth
  },
  {
    path: '/dashboard',
    component: DashboardLayout,
    beforeEnter: requireAuth,
    children: [
      {
        path: '',
        name: 'dashboard-home',
        component: PurityDashboard
      },
      {
        path: 'modern',
        name: 'dashboard-modern',
        component: DashboardHome
      },
      {
        path: 'kpis',
        name: 'dashboard-kpis',
        component: DashboardKpis
      },
      {
        path: 'exchange',
        name: 'dashboard-exchange',
        component: DashboardTest
      },
      {
        path: 'autoecoles',
        name: 'dashboard-autoecoles',
        component: () => import(/* webpackChunkName: "autoecoles" */ '../views/AutoEcolesView.vue')
      },
      {
        path: 'eleves',
        name: 'dashboard-eleves',
        component: () => import(/* webpackChunkName: "eleves" */ '../views/ElevesView.vue')
      },
      {
        path: 'quiz',
        name: 'dashboard-quiz',
        component: () => import(/* webpackChunkName: "quiz" */ '../views/QuizView.vue')
      },
      {
        path: 'cours',
        name: 'dashboard-cours',
        component: () => import(/* webpackChunkName: "cours" */ '../views/CoursView.vue')
      }
    ]
  },
  {
    path: '/about',
    name: 'about',
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue'),
    beforeEnter: requireAuth
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
