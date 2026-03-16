import globals from 'globals'
import pluginVue from 'eslint-plugin-vue'
import pluginTs from '@typescript-eslint/eslint-plugin'
import parserTs from '@typescript-eslint/parser'
import parserVue from 'vue-eslint-parser'
import prettier from 'eslint-plugin-prettier'
import prettierConfig from 'eslint-config-prettier'
import importPlugin from 'eslint-plugin-import'
import checkFile from 'eslint-plugin-check-file'

export default [
  {
    ignores: [
      'dist',
      'node_modules',
      'coverage',
      '.vite',
      'typecheck',
      '*.min.js',
      '**/index.{ts,vue}',
      '*.min.css',
      'src/api/**/*',
      '**/*.d.ts',
      '**/types/**/*.d.ts',
      'vite.config.ts',
      'vite.config.js',
    ],
  },

  // 基础配置 - 适用于所有 TS/Vue 文件
  {
    files: ['**/*.{ts,vue}'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parser: parserVue,
      parserOptions: {
        parser: parserTs,
        ecmaVersion: 'latest',
        sourceType: 'module',
        extraFileExtensions: ['.vue'],
      },
    },
    plugins: {
      '@typescript-eslint': pluginTs,
      vue: pluginVue,
      import: importPlugin,
      prettier,
      'check-file': checkFile,
    },
    settings: {
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
        },
        node: {
          extensions: ['.ts', '.vue', '.js'],
        },
      },
    },
  },

  // Prettier 配置
  {
    files: ['**/*.{ts,vue}'],
    rules: {
      ...prettierConfig.rules,
      'prettier/prettier': [
        'error',
        {
          semi: false,
          singleQuote: true,
          trailingComma: 'es5',
          arrowParens: 'always',
          printWidth: 120,
          tabWidth: 2,
          useTabs: false,
          endOfLine: 'auto',
          htmlWhitespaceSensitivity: 'ignore',
          vueIndentScriptAndStyle: false,
          bracketSpacing: true,
          // 添加这些配置来处理 Vue 模板中的属性
          // vueAttributeQuotes: 'double',  // 使用双引号
          // vueIndentScriptAndStyle: true, // 确保脚本和样式正确缩进
        },
      ],
    },
  },

  // 基础规则
  {
    files: ['**/*.{ts,vue}'],
    rules: {
      'no-console': 'off',
      'no-debugger': 'off',
      'prefer-const': 'warn',
      'no-unused-expressions': 'off',
    },
  },

  // Vue 基础规则（避免使用 recommended 配置，防止规则冲突）
  {
    files: ['**/*.{ts,vue}'],
    rules: {
      // 只启用必要的 Vue 规则
      'vue/no-dupe-keys': 'warn',
      'vue/no-mutating-props': 'warn',
      'vue/no-parsing-error': 'off',
      'vue/no-v-html': 'off',
      'vue/no-unused-vars': 'off',
      'vue/valid-template-root': 'off',
    },
  },

  // Vue 自定义规则
  {
    files: ['**/*.{ts,vue}'],
    rules: {
      'vue/multi-word-component-names': 'off',
      'vue/component-definition-name-casing': ['warn', 'PascalCase'],
      'vue/component-options-name-casing': ['off', 'PascalCase'],
      'vue/require-default-prop': 'off',
      'vue/no-restricted-syntax': 'off',
    },
  },

  // TypeScript 自定义规则（基于推荐配置）
  {
    files: ['**/*.{ts,vue}'],
    rules: {
      ...pluginTs.configs.recommended.rules,
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unsafe-function-type': 'warn',
      '@typescript-eslint/triple-slash-reference': 'off',
      '@typescript-eslint/ban-ts-comment': 'off',
      '@typescript-eslint/ban-types': 'off',
      '@typescript-eslint/no-unused-vars': [
        'off',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/no-unused-expressions': 'off',
    },
  },

  // 文件/文件夹命名规则
  // 所有 .vue 文件	PascalCase（大驼峰）
  // 所有 .d.ts 类型文件	kebab-case（短横线）
  // 所有 .ts/.js 文件	camelCase（小驼峰）
  {
    files: ['**/*.{ts,vue}'],
    rules: {
      'check-file/filename-naming-convention': [
        'error',
        {
          '**/*.vue': 'PASCAL_CASE',
          '**/*.{ts,js}': 'CAMEL_CASE',
          '**/composables/**/*.ts': 'CAMEL_CASE',
        },
        {
          // 部分配置 / 入口 / 索引文件、src/api 下文件不受命名规则限制。
          ignore: [
            '**/vite.config.ts',
            '**/eslint.config.js',
            '**/main.ts',
            '**/index.{ts,vue}',
            '**/*.d.ts',
            '**/types/**/*.d.ts',
          ],
        },
      ],
      'check-file/folder-naming-convention': [
        'error',
        {
          '**/': 'KEBAB_CASE',
        },
        {
          // 部分配置 / 入口 / 索引文件、src/api 下文件不受命名规则限制。
          ignore: ['**/src/api/**/*', '**/src/api'],
        },
      ],
    },
  },

  // 导入规则
  {
    files: ['**/*.{ts,vue}'],
    rules: {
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
      'import/no-unresolved': 'off',
      'import/first': 'error',
      'import/no-duplicates': 'error',
      'import/order': [
        'warn',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          'newlines-between': 'always',
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
          pathGroupsExcludedImportTypes: ['vue'],
          pathGroups: [
            {
              pattern: 'vue',
              group: 'external',
              position: 'before'
            },
            {
              pattern: 'element-plus',
              group: 'external',
              position: 'before'
            },
            {
              pattern: 'element-plus/es/locale/lang/zh-cn',
              group: 'external',
              position: 'after'
            },
            {
              pattern: '@element-plus/**',
              group: 'external',
              position: 'after'
            }
          ]
        },
       
      ],
      
    },
  },

  // JS 文件配置
  {
    files: ['**/*.js'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      '@typescript-eslint/no-var-requires': 'off',
    },
  },
]
