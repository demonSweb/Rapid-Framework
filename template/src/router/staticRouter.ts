/*
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-03 16:38:59
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-12 15:22:39
 * @FilePath: /rapid-framework/src/router/staticRouter.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

import { HOME_URL, LOGIN_URL } from '@/config'

/**
 * staticRouter (静态路由)
 */
export const staticRouter: Menu.MenuOptions[] = [
  {
    path: LOGIN_URL,
    component: () => import('@/views/login/index.vue'),
    meta: {
      title: '登录',
      isHide: true,
    },
  },

  {
    path: '/',
    name: 'Layout',
    component: () => import('@/layout/LayoutSystem.vue'),
    redirect: HOME_URL,
    meta: {
      icon: 'Menu',
      title: '系统',
      isHide: false,
      isFull: false,
      isAffix: false,
      isKeepAlive: true,
      type: {
        value: 'directory',
        label: '目录',
      },
    },
    children: [
      {
        path: HOME_URL,
        component: () => import('@/views/home/index.vue'),
        meta: {
          icon: 'HomeFilled',
          title: '首页11',
          isLink: '',
          isHide: false,
          isFull: false,
          isAffix: true,
          isKeepAlive: true,
          type: {
            value: 'menu',
            label: '菜单',
          },
        },
      },
    ],
  },
  {
    path: '/Screen',
    name: 'Screen',
    component: () => import('@/layout/LayoutScreen.vue'),
    redirect: '/theme1',
    meta: {
      icon: 'Menu',
      title: '屏幕',
      isHide: false,
      isFull: false,
      isAffix: false,
      isKeepAlive: true,
      type: {
        value: 'directory',
        label: '目录',
      },
    },
    children: [
      {
        path: '/theme1',
        component: () => import('@/views/ui/Theme1.vue'),
        meta: {
          icon: 'HomeFilled',
          title: '示例',
          isLink: '',
          isHide: false,
          isFull: false,
          isAffix: true,
          isKeepAlive: true,
        },
      },
    ],
  },
  {
    path: '/Example',
    name: '组件示例',
    component: () => import('@/layout/LayoutSystem.vue'),
    redirect: '/theme1',
    meta: {
      icon: 'Menu',
      title: '组件示例',
      isHide: false,
      isFull: false,
      isAffix: false,
      isKeepAlive: true,
      type: {
        value: 'directory',
        label: '目录',
      },
    },
    children: [
      // 修复所有类似的组件路径问题
      {
        path: '/example/ProUpload',
        component: () => import('@/example/ProUpload.vue'), // 修改这里

        meta: {
          icon: 'Menu',
          isLink: '',
          title: '上传',
          isHide: true,
          isFull: false,
          isAffix: false,
          isKeepAlive: true,
          type: {
            value: 'menu',
            label: '菜单',
          },
          permit: '@example:ProUpload',
        },
      },
      {
        path: '/example/ProPreview',
        component: () => import('@/example/ProPreview.vue'), // 修改这里
        meta: {
          icon: 'Menu',
          isLink: '',
          title: '预览',
          isHide: true,
          isFull: false,
          isAffix: false,
          isKeepAlive: true,
          type: {
            value: 'menu',
            label: '菜单',
          },
          permit: '@ums:components:upload',
        },
      },
      {
        path: '/example/ProDialog',
        component: () => import('@/example/ProDialog.vue'), // 修改这里
        // 修改这里
        meta: {
          icon: 'Menu',
          isLink: '',
          title: '弹框',
          isHide: false,
          isFull: true,
          isAffix: false,
          isKeepAlive: true,
          type: {
            value: 'menu',
            label: '菜单',
          },
          permit: '@ums:components:upload',
        },
      },
      {
        path: '/example/ProDrawer',
        component: () => import('@/example/ProDrawer.vue'), // 修改这里
        meta: {
          icon: 'Menu',
          isLink: '',
          title: '抽屉',
          isHide: false,
          isFull: false,
          isAffix: false,
          isKeepAlive: true,
          type: {
            value: 'menu',
            label: '菜单',
          },
          permit: '@ums:components:upload',
        },
      },
      {
        path: '/example/ProSearch',
        component: () => import('@/example/ProSearch.vue'), // 修改这里
        meta: {
          icon: 'Menu',
          isLink: '',
          title: '检索栏',
          isHide: false,
          isFull: false,
          isAffix: false,
          isKeepAlive: true,
          type: {
            value: 'menu',
            label: '菜单',
          },
          permit: '@ums:components:upload',
        },
      },
      {
        path: '/example/DataTable',
        component: () => import('@/example/DataTable.vue'), // 修改这里
        meta: {
          icon: 'Menu',
          isLink: '',
          title: '数据表格',
          isHide: false,
          isFull: false,
          isAffix: false,
          isKeepAlive: true,
          type: {
            value: 'menu',
            label: '菜单',
          },
          permit: 'example:ProTable:data',
          buttons: [
            {
              title: '新增',
              type: {
                value: 'button',
                label: '按钮',
              },
              permit: 'example:ProTable:data:add',
            },
          ],
        },
      },

      {
        path: '/example/ProForm',
        component: () => import('@/example/ProForm.vue'), // 修改这里
        meta: {
          icon: 'Menu',
          isLink: '',
          title: '普通表单',
          isHide: false,
          isFull: false,
          isAffix: false,
          isKeepAlive: true,
          type: {
            value: 'menu',
            label: '菜单',
          },
          permit: '@ums:components:upload',
        },
      },

      {
        path: '/example/ProTable',
        component: () => import('@/example/ProTable.vue'), // 修改这里
        meta: {
          icon: 'Menu',
          isLink: '',
          title: '综合表格',
          isHide: false,
          isFull: false,
          isAffix: false,
          isKeepAlive: true,
          type: {
            value: 'menu',
            label: '菜单',
          },
          permit: 'example:ProTable:index',
          buttons: [
            {
              title: '新增',
              type: {
                value: 'button',
                label: '按钮',
              },
              permit: 'example:ProTable:index:create',
            },
            {
              title: '新增',
              type: {
                value: 'button',
                label: '按钮',
              },
              permit: 'example:ProTable:index:update',
            },
            {
              title: '删除',
              type: {
                value: 'button',
                label: '按钮',
              },
              permit: 'example:ProTable:index:delete',
            },
          ],
        },
      },
    ],
  },
]

/**
 * errorRouter (错误页面路由)
 */
export const errorRouter: Menu.MenuOptions[] = [
  {
    path: '/403',
    component: () => import('@/components/error-message/Err403.vue'),
    meta: {
      title: '403',
      isHide: false,
    },
  },
  {
    path: '/404',
    component: () => import('@/components/error-message/Err404.vue'),
    meta: {
      title: '404',
      isHide: false,
    },
  },
  {
    path: '/500',
    component: () => import('@/components/error-message/Err500.vue'),
    meta: {
      title: '500',
      isHide: false,
    },
  },
  {
    path: '/401',
    component: () => import('@/components/error-message/Err401.vue'),
    meta: {
      title: '无权限',
      isHide: false,
    },
  },
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/components/error-message/Err404.vue'),
  },
]
