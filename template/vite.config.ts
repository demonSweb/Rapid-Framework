import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import * as path from 'path'
import { ConfigEnv, defineConfig, loadEnv, UserConfig } from 'vite'
import { createHtmlPlugin } from 'vite-plugin-html'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import { visualizer } from 'rollup-plugin-visualizer'
import Icons from 'unplugin-icons/vite'
import IconsResolver from 'unplugin-icons/resolver'
import pkg from './package.json'
import * as env from './src/config/index'

export default defineConfig((config: ConfigEnv): UserConfig => {
  const isProd = config.mode === 'production'
  // const envPrefix = [
  //   process.env.VITE_GLOB_ENV_PREFIX || 'VITE_', // 全局环境变量前缀
  //   process.env.VITE_EXPORT_PREFIX || 'APP_', // 导出环境变量前缀
  // ]
  // const env = loadEnv(config.mode, process.cwd(), envPrefix)


  const getAppConfigSrc = () => {
    return `${env.VITE_PUBLIC_PATH || '/'}/${env.VITE_GLOB_CONFIG_FILE_NAME}?v=${pkg.version}-${Date.now()}`
  }

  // 单独定义 plugins 数组并做类型过滤
  const plugins: any[] = [
    // Vue 单文件组件支持
    vue(),
    // Vue JSX 支持
    vueJsx(),
    //构建过程中生成 HTML 文件
    createHtmlPlugin({
      minify: isProd, //是否压缩 HTML
      inject: {
        data: {
          VITE_SYSTEM_NAME: env.VITE_SYSTEM_NAME,
        },
        //是否注入标签
        tags: isProd
          ? [
            {
              tag: 'script',
              attrs: {
                src: getAppConfigSrc(),
              },
            },
          ]
          : [],
      },
    }),
    // 自动导入常用 API（如 ref, computed 等）
    AutoImport({
      imports: [
        'vue',
        'vue-router',
        'pinia',
        {
          '@tanstack/vue-query': ['useQuery', 'useMutation'],
        },
      ],
      resolvers: [
        ElementPlusResolver(),
        IconsResolver({
          prefix: 'i',
        }),
      ],
      eslintrc: {
        enabled: true,
      },
      // 添加 exclude 避免覆盖 Vue 内部函数
      exclude: ['defineComponent'],

      dts: 'typecheck/auto-imports.d.ts',
    }),
    // 自动按需加载组件（如 el-button）
    Components({
      dirs: ['src/components'],
      deep: true,
      extensions: ['vue', 'tsx'],
      resolvers: [
        ElementPlusResolver({
          importStyle: 'sass',
        }),
        IconsResolver({
          enabledCollections: ['ep'],
        }),
      ],
      dts: 'typecheck/components.d.ts',
    }),
    Icons({ autoInstall: true, compiler: 'vue3' }),
    // 仅在生产构建时启用分析插件
    isProd
      ? (visualizer({
        filename: 'dist/stats.html',
        gzipSize: true,
        brotliSize: true,
        template: 'treemap',
        open: true,
        title: 'Rapid Framework Bundle Analysis',
      }) as any)
      : undefined,
  ].filter(Boolean)

  return {
    base: env.VITE_PUBLIC_PATH || '/',
    plugins,
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        'vue-i18n': 'vue-i18n/dist/vue-i18n.cjs.js',
      },
    },
    // server: {
    //   host: '0.0.0.0',
    //   port: 8888,
    //   open: true,
    //   proxy: {
    //     '/demo': {
    //       target: 'http://192.168.137.1:15432',
    //       changeOrigin: true,
    //       rewrite: (p: string) => p,
    //     },
    //   },
    // },
    server: {
      host: '0.0.0.0',
      port: env.VITE_PORT as unknown as number,
      open: env.VITE_OPEN,
      // cors: true,
      proxy: {
        [env.VITE_PROXY_PATH]: {
          target: env.VITE_PROXY,
          changeOrigin: true,
          secure: false,
          // ws: true,
          rewrite: (p: string) => p,
        },
      },
    },
    preview: {
      port: Number(env.VITE_PREVIEW_PORT) || 4173,
      host: '0.0.0.0',
    },
    build: {
      outDir: env.VITE_BUILD_DIR || 'dist',
      assetsDir: 'static',
      chunkSizeWarningLimit: 1500,
      rollupOptions: {
        output: {
          manualChunks: {
            'element-plus': ['element-plus'],
            'vue-vendor': ['vue', 'vue-router', 'pinia'],
          },
        },
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          charset: false,
          silenceDeprecations: ['legacy-js-api'],
          additionalData: `
            @use "@/assets/styles/variables" as *;
          `,
        },
      },
    },
    optimizeDeps: {
      include: ['@vue/shared'],
    },
  }
})
