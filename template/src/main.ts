/*
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-01-23 17:31:09
 * @Description:
 * @FilePath: /rapid-framework/src/main.ts
 */
/*
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-05-09 12:53:14
 * @LastEditors: shanhaihong 3045755645@qq.com
 * @LastEditTime: 2025-12-18 18:18:23
 * @FilePath: /speed-admin/src/main.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

// import "@/utils/theme";
/* eslint-disable import/order */
import { createApp } from 'vue'
import '@/assets/styles/index.scss'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import ElementPlus from 'element-plus'
import zhCn from 'element-plus/es/locale/lang/zh-cn'

import 'element-plus/dist/index.css'
// import { registerGlobalComponents } from '@/utils/use'
import { addDirective } from '@/utils/directive' // 显式指定.ts扩展名

import App from './App.vue'
import router from './router'
import store from './stores'

// import ContainerWidgets from '@/widgets/form-designer/form-widget/container-widget/index'
// import FieldComponents from '@/widgets/form-designer/form-widget/field-widget/index'

const app = createApp(App)
addDirective(app)

export { app }
// 注册所有图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
// addDirective(app)

app
  .use(ElementPlus, {
    size: 'small',
    locale: zhCn,
    message: {
      max: 3,
      duration: 2000,
      grouping: true,
    },
    zIndex: 3000, // 设置弹框层级
  })
  .use(store)
  .use(router)
  // .use(ContainerWidgets)
  // .use(FieldComponents)
  // .use(registerGlobalComponents)
  .mount('#app')
