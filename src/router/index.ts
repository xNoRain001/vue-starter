import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      meta: { auth: true },
      component: () => import('@/views/index/Index.vue'),
      children: [
        {
          path: 'foo',
          component: () => import('@/views/index/Foo.vue')
        }
      ]
    },
    {
      path: '/login',
      meta: { auth: false },
      component: () => import('@/views/Login.vue')
    },
    // 404 路由
    {
      path: '/:pathMatch(.*)*',
      component: () => import('@/views/NotFound.vue')
    }
  ]
})

router.beforeEach(({ meta: { auth } }, _, next) => {
  const token = localStorage.getItem('token')

  // 未登录状态访问需要 token 的页面，跳转到登录页面
  if (auth === true && !token) {
    return next({ path: '/login' })
  }

  // 登录状态访问登录、重置密码等不需要 token 的页面，禁止访问。auth 需要严格等于
  // false，否则访问 404 页面时也会跳转到主页
  if (auth === false && token) {
    return next({ path: '/' })
  }

  next()
})

export default router
