const routes = [
  // หน้า log-in
  {
    path: '/log-in',
    component: () => import('@/pages/LoginPage.vue'),
    meta: { guestOnly: true },
  },
  // หน้า register
  {
    path: '/register',
    component: () => import('@/pages/RegisterPage.vue'),
    meta: { guestOnly: true },
  },
  // หน้าหลักใน MainLayout
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('@/pages/HomePage.vue') },
      { path: 'explore', component: () => import('@/pages/ExplorePage.vue') },
      {
        path: 'setting',
        component: () => import('@/pages/SettingPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'admin',
        component: () => import('@/pages/AdminPage.vue'),
        meta: { requiresAuth: true, roles: ['admin'] },
      },
    ],
  },

  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue'),
  },
]

export default routes