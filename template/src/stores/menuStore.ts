/*
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-03 14:10:45
 * @LastEditors: SHH
 * @LastEditTime: 2026-02-28 16:15:17
 * @FilePath: /rapid-framework/src/stores/menu.ts
 * @Description: 基于 Pinia 的菜单状态管理文件，用于管理系统的导航菜单、权限控制和动态路由配置。
 */
import { defineStore } from 'pinia'

import { getFlatMenuList } from '@/utils'
/**
 * 系统可维护性
 * 集中管理所有菜单配置，便于统一维护
 * 通过代码结构清晰地定义了各模块间的层次关系
 * 支持权限变更时的灵活调整
 * 性能优化
 * 通过状态管理避免重复请求菜单数据
 * 利用 Pinia 的响应式特性，自动更新依赖菜单状态的组件
 */
// import { baseDefs, baseMods } from '@/api'
// import { HOME_URL } from '@/config'

export const useMenuStore = defineStore('menu', {
  state: () => ({
    // 存储菜单权限原始树形列表
    menuList: <any[]>[], //<baseDefs.SystemResourceTreeVo[]>([]),
    // 按钮权限列表
    buttonList: {},
    // 当前页面的 router name，用来做按钮权限筛选
    routeName: '',
  }),
  getters: {
    // 菜单权限列表 ==> 扁平化之后的一维数组菜单，主要用来添加动态路由
    flatMenuListGet: (state) => getFlatMenuList(state.menuList),
  },
  actions: {
    // 获取菜单资源数据
    async getResources() {
      try {
        // const { data } = await baseMods.system.resources()
        // 添加固定的首页菜单
        // data.unshift({
        //   label: '首页',
        //   value: HOME_URL,
        //   icon: 'HomeFilled',
        //   type: { value: 'menu', label: '菜单' },
        // })
        const data = [
          {
            path: '/system',
            meta: {
              icon: 'Tools',
              isLink: '',
              title: '系统管理',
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
                path: '/system/User',
                redirect: '/theme1',
                meta: {
                  icon: 'Menu',
                  isLink: '',
                  title: '用户管理',
                  isHide: false,
                  isFull: false,
                  isAffix: false,
                  isKeepAlive: true,
                  type: {
                    value: 'menu',
                    label: '菜单',
                  },
                  permit: 'system:user',
                  buttons: [
                    {
                      title: '新增',
                      type: {
                        value: 'button',
                        label: '按钮',
                      },
                      permit: 'system:user:create',
                    },
                    {
                      title: '新增',
                      type: {
                        value: 'button',
                        label: '按钮',
                      },
                      permit: 'system:user:update',
                    },
                    {
                      title: '删除',
                      type: {
                        value: 'button',
                        label: '按钮',
                      },
                      permit: 'system:user:delete',
                    },
                  ],
                },
              },
              {
                path: '/system/Log',
                meta: {
                  icon: 'Menu',
                  isLink: '',
                  title: '操作日志',
                  isHide: false,
                  isFull: false,
                  isAffix: false,
                  isKeepAlive: true,
                  type: {
                    value: 'menu',
                    label: '菜单',
                  },
                  permit: 'system:user',
                  buttons: [
                    {
                      title: '新增',
                      type: {
                        value: 'button',
                        label: '按钮',
                      },
                      permit: 'system:user:create',
                    },
                    {
                      title: '新增',
                      type: {
                        value: 'button',
                        label: '按钮',
                      },
                      permit: 'system:user:update',
                    },
                    {
                      title: '删除',
                      type: {
                        value: 'button',
                        label: '按钮',
                      },
                      permit: 'system:user:delete',
                    },
                  ],
                },
              },
            ],
          },

          // {
          //   path: '/generator',
          //   meta: {
          //     icon: 'Tools',
          //     isLink: '',
          //     title: '生成器',
          //     isHide: false,
          //     isFull: false,
          //     isAffix: false,
          //     isKeepAlive: true,
          //     type: {
          //       value: 'directory',
          //       label: '目录',
          //     },
          //   },
          //   children: [
          //     {
          //       path: '/generator/form',
          //       component: '/generator/form',
          //       meta: {
          //         icon: 'Menu',
          //         isLink: '',
          //         title: '动态表单生成器',
          //         isHide: false,
          //         isFull: false,
          //         isAffix: false,
          //         isKeepAlive: true,
          //         type: {
          //           value: 'menu',
          //           label: '菜单',
          //         },
          //         permit: '@ums:components:upload',
          //       },
          //     },
          //     {
          //       path: '/generator/table',
          //       component: '/generator/table',
          //       meta: {
          //         icon: 'Menu',
          //         isLink: '',
          //         title: '动态表格生成器',
          //         isHide: false,
          //         isFull: false,
          //         isAffix: false,
          //         isKeepAlive: true,
          //         type: {
          //           value: 'menu',
          //           label: '菜单',
          //         },
          //         permit: '@ums:components:upload',
          //       },
          //     },
          //   ],
          // },
          {
            path: '/ui',
            meta: {
              icon: 'Tools',
              isLink: '',
              title: 'ui库',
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
                path: '/ui/Header',
                meta: {
                  icon: 'Menu',
                  isLink: '',
                  title: '头部栏',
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
                path: '/ui/Title',
                meta: {
                  icon: 'Menu',
                  isLink: '',
                  title: '标题',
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
                path: '/ui/Card',
                meta: {
                  icon: 'Menu',
                  isLink: '',
                  title: '卡片',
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
                path: '/ui/Theme1',
                meta: {
                  icon: 'Menu',
                  isLink: '',
                  title: '饼图',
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
                path: '/ui/Bar',
                meta: {
                  icon: 'Menu',
                  isLink: '',
                  title: '柱状图',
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
                path: '/ui/Line',
                meta: {
                  icon: 'Menu',
                  isLink: '',
                  title: '折线图',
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
                path: '/ui/Radar',
                meta: {
                  icon: 'Menu',
                  isLink: '',
                  title: '雷达图',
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
                path: '/ui/Panel',
                meta: {
                  icon: 'Menu',
                  isLink: '',
                  title: '仪表盘',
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
            ],
          },
        ]
        this.menuList = data
        console.log(data)
        return data
      } catch (error) {
        console.error('获取菜单资源失败:', error)
        return []
      }
    },
    // 获取菜单列表
    getMenus() {
      return this.menuList
    },
  },
})
