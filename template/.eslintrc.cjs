module.exports = {
  root: true,
  env: { browser: true, es2021: true, node: true },
  parser: 'vue-eslint-parser',
  parserOptions: {
    parser: '@typescript-eslint/parser',
    ecmaVersion: 'latest',
    sourceType: 'module',
    extraFileExtensions: ['.vue'],
  },
  extends: [
    'plugin:vue/vue3-recommended',
    'plugin:@typescript-eslint/recommended',
    'prettier',
    'plugin:import/recommended',
    'plugin:import/typescript',
  ],
  plugins: ['check-file'],
  rules: {
    // 关闭 Vue 组件名必须多单词的规则
    'vue/multi-word-component-names': 0,

    // // ------------------------------
    // // 1. Vue 组件相关规则
    // // ------------------------------
    // // Vue 组件定义名必须用 PascalCase（大驼峰）
    // 'vue/component-definition-name-casing': ['warn', 'PascalCase'],
    // // Vue 单文件组件文件名必须用 PascalCase（配合 check-file 插件双重校验）
    // 'vue/component-options-name-casing': ['off', 'PascalCase'], // 暂时关闭，因为项目中有大量不符合规范的组件名

    // // ------------------------------
    // // 2. 文件/文件夹命名规则（核心）
    // // ------------------------------
    // // 启用文件命名规则，Vue 组件文件必须用 PascalCase
    // 'check-file/filename-naming-convention': [
    //   'warn',
    //   {
    //     // .vue 组件文件：PascalCase
    //     '**/*.vue': 'PASCAL_CASE',
    //     // .d.ts 类型定义文件：kebab-case（短横线，必须在 .ts 之前定义）
    //     '**/*.d.ts': 'KEBAB_CASE',
    //     // .ts/.js 普通文件：camelCase（小驼峰）
    //     '**/*.{ts,js}': 'CAMEL_CASE',
    //     // composables 目录下的文件：camelCase（强制 use 开头由 @typescript-eslint 补充）
    //     '**/composables/**/*.ts': 'CAMEL_CASE',
    //   },
    //   {
    //     // 忽略配置文件、入口文件（遵循框架默认命名）
    //     ignore: [
    //       '**/vite.config.ts',
    //       '**/.eslintrc.{js,cjs}',
    //       '**/main.ts',
    //       '**/index.{ts,vue}',
    //       '**/src/api/api.d.ts',
    //       '**/src/api/**/api.d.ts',
    //     ],
    //   },
    // ],
    // // 文件夹命名：强制 kebab-case（短横线）
    // 'check-file/folder-naming-convention': [
    //   'off', // 暂时关闭，因为项目中存在大量不符合规范的文件夹名
    //   {
    //     '**/': 'KEBAB_CASE',
    //   },
    // ],

    // // ------------------------------
    // // 3. JS/TS 代码内部命名规则
    // // ------------------------------
    // '@typescript-eslint/naming-convention': [
    //   'off', // 暂时关闭，因为项目中存在大量不符合规范的现有代码
    //   // 类/构造函数：PascalCase
    //   {
    //     selector: 'class',
    //     format: ['PascalCase'],
    //   },
    //   // 普通函数/变量：camelCase
    //   {
    //     selector: ['function', 'variable'],
    //     format: ['camelCase', 'UPPER_CASE'], // UPPER_CASE 允许常量全大写
    //   },
    //   // 组合式函数：强制 use 开头 + camelCase
    //   {
    //     selector: 'function',
    //     format: ['camelCase'],
    //     prefix: ['use'],
    //     filter: {
    //       regex: '^use[A-Z]',
    //       match: true,
    //     },
    //   },
    // ],

    // ------------------------------
    // 4. 导入规则优化
    // ------------------------------
    // 导入时无需写 .ts/.vue 扩展名
    'import/extensions': [
      'off',
      'ignorePackages',
      {
        ts: 'never',
        tsx: 'never',
        js: 'never',
        vue: 'never',
      },
    ],
    // 关闭无法解析路径的错误（因为使用了别名@）
    'import/no-unresolved': 'off',

    // 过于严格的规则，暂时关闭
    'vue/require-default-prop': 'off',
    'vue/valid-template-root': 'off',
    '@typescript-eslint/triple-slash-reference': 'off',
    '@typescript-eslint/ban-ts-comment': 'off',
    '@typescript-eslint/ban-types': 'off',
    'vue/no-parsing-error': 'off',
    'vue/no-restricted-syntax': 'off',
    // 需要保留但暂时放宽的规则
    '@typescript-eslint/no-explicit-any': 'off', // 已关闭，允许使用 any 类型
    '@typescript-eslint/no-unsafe-function-type': 'warn',
    'vue/no-mutating-props': 'warn', // 已关闭，允许直接修改 props
    'vue/no-dupe-keys': 'warn',
    'vue/no-v-html': 'off',
    // 需要修复的规则
    '@typescript-eslint/no-unused-vars': 'off',
    'vue/no-unused-vars': 'off', // 已关闭，允许未使用的变量
    '@typescript-eslint/no-unused-expressions': 'off', // 已关闭，允许条件表达式
    'no-unused-expressions': 'off', // 已关闭，允许条件表达式
    'prefer-const': 'off', // 已关闭，不再强制使用 const
  },
  settings: {
    'import/resolver': {
      typescript: true,
      node: true,
    },
  },
}
