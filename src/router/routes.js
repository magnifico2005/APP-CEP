const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'home', component: () => import('pages/HomePage.vue') },
      { path: '/animated', name: 'animated', component: () => import('pages/AnimatedPage.vue') },
      { path: '/test', name: 'test', component: () => import('pages/TestPage.vue') },
      {  path: '/busca-cep',  component: () => import('pages/BuscarCepPage.vue')},
      {  path: '/busca-endereco',  component: () => import('pages/BuscarEnderecoPage.vue')},
    ],
  },
]

export default routes