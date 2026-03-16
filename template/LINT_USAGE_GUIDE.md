# 代码校验工具使用指南

## 🚀 快速开始

### 日常开发

```bash
# 1. 提交前自动检查（推荐）
git add .
git commit -m "your message"
# lint-staged 会自动运行 eslint 和 prettier

# 2. 手动检查代码
npm run lint:all

# 3. 自动修复所有问题
npm run lint:all:fix
```

### 常用命令

| 命令 | 说明 | 使用场景 |
|------|------|----------|
| `npm run lint` | ESLint 检查 | 查看 JS/TS/Vue 代码问题 |
| `npm run lint:fix` | ESLint 自动修复 | 修复格式和简单问题 |
| `npm run lint:style` | Stylelint 检查 | 查看 CSS/SCSS 问题 |
| `npm run lint:style:fix` | Stylelint 自动修复 | 修复样式问题 |
| `npm run lint:all` | 全部检查 | 完整代码质量检查 |
| `npm run lint:all:fix` | 全部自动修复 | 一键修复所有可修复问题 |
| `npm run format` | Prettier 格式化 | 格式化所有文件 |
| `npm run typecheck` | TypeScript 类型检查 | 检查类型错误 |

## 📋 Git 提交工作流

### 自动检查（推荐）

当你执行 `git commit` 时，`lint-staged` 会自动：

1. 检查暂存的文件
2. 根据文件类型运行相应的检查
3. 自动修复格式问题
4. 如果有无法自动修复的错误，提交会失败

**文件类型处理：**
- `.ts`, `.vue` → ESLint + Prettier
- `.scss`, `.css` → Stylelint
- `.json`, `.md` → Prettier

### 提交失败处理

如果提交失败，按以下步骤处理：

```bash
# 1. 尝试自动修复
npm run lint:all:fix

# 2. 重新添加修复后的文件
git add .

# 3. 再次提交
git commit -m "your message"
```

## 🔍 常见问题解决

### 问题 1：ESLint 报错太多

**查看具体问题：**
```bash
npm run lint
```

**自动修复：**
```bash
npm run lint:fix
```

**手动修复剩余问题：**
根据终端提示逐个修复

### 问题 2：Stylelint 报错

**查看具体问题：**
```bash
npm run lint:style
```

**自动修复：**
```bash
npm run lint:style:fix
```

### 问题 3：TypeScript 类型错误

**查看类型错误：**
```bash
npm run typecheck
```

**常见修复方法：**
- 为变量添加类型注解
- 使用正确的接口类型
- 避免使用 `any`，使用 `unknown` 或具体类型

### 问题 4：文件命名不规范

ESLint 会检查文件命名，常见规则：

- `.vue` 组件 → PascalCase（如 `MyComponent.vue`）
- `.d.ts` 类型定义 → kebab-case（如 `global-types.d.ts`）
- `.ts` 普通文件 → camelCase（如 `userService.ts`）
- `composables/` 目录 → camelCase（如 `useEnv.ts`）

**例外（已忽略）：**
- `vite.config.ts`
- `eslint.config.js`
- `main.ts`
- `index.ts` / `index.vue`
- `src/api/*`

## 💡 最佳实践

### 1. 开发时实时检查

**VS Code 推荐插件：**
- ESLint
- Prettier
- Stylelint
- Volar (Vue 开发)

**自动保存时格式化：**
在 VS Code 设置中添加：
```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true,
    "source.fixAll.stylelint": true
  }
}
```

### 2. 定期运行完整检查

```bash
# 每天下班前运行
npm run lint:all:fix
```

### 3. 代码审查清单

提交前确认：
- [ ] ESLint 无错误（警告可以接受）
- [ ] Stylelint 无错误
- [ ] TypeScript 无类型错误
- [ ] 文件命名符合规范
- [ ] 无 console.log 调试代码

### 4. 渐进式改进

不要试图一次性修复所有问题，可以：

**第一阶段（立即）：**
```bash
npm run lint:all:fix
```

**第二阶段（本周）：**
- 修复所有 ESLint 错误
- 修复所有 Stylelint 错误

**第三阶段（本月）：**
- 逐步替换 `any` 类型
- 清理未使用的变量
- 规范文件命名

## 📊 规则说明

### ESLint 核心规则

| 规则 | 级别 | 说明 |
|------|------|------|
| `no-console` | warn | 禁止使用 console.log |
| `no-debugger` | warn | 禁止使用 debugger |
| `prefer-const` | warn | 优先使用 const |
| `@typescript-eslint/no-explicit-any` | warn | 限制 any 类型使用 |
| `@typescript-eslint/no-unused-vars` | warn | 禁止未使用变量（`_` 开头除外） |
| `import/order` | warn | 导入顺序规范 |
| `vue/multi-word-component-names` | off | 关闭组件名多单词要求 |

### Stylelint 核心规则

| 规则 | 级别 | 说明 |
|------|------|------|
| `color-no-invalid-hex` | error | 颜色值必须有效 |
| `unit-no-unknown` | error | 单位必须已知 |
| `property-no-unknown` | error | 属性必须已知 |
| `selector-pseudo-class-no-unknown` | error | 伪类必须已知 |

## 🛠️ 高级配置

### 自定义 ESLint 规则

编辑 `eslint.config.js`：

```javascript
{
  files: ['**/*.{ts,vue}'],
  rules: {
    // 添加新规则
    'no-console': 'error', // 改为错误级别
    
    // 禁用规则
    '@typescript-eslint/no-explicit-any': 'off',
    
    // 自定义规则选项
    '@typescript-eslint/no-unused-vars': [
      'warn',
      {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
      },
    ],
  },
}
```

### 自定义 Stylelint 规则

编辑 `.stylelintrc.json`：

```json
{
  "rules": {
    "print-width": 120,
    "indentation": 2
  }
}
```

### 忽略特定文件

**ESLint 忽略：**
编辑 `eslint.config.js` 的 `ignores` 数组：
```javascript
{
  ignores: ['dist', 'node_modules', 'typecheck']
}
```

**Stylelint 忽略：**
编辑 `.stylelintignore`（如需要）

## 📚 参考资源

- [ESLint 9 文档](https://eslint.org/docs/latest/)
- [Stylelint 文档](https://stylelint.io/)
- [Prettier 文档](https://prettier.io/)
- [Vue ESLint 插件](https://eslint.vuejs.org/)
- [TypeScript ESLint](https://typescript-eslint.io/)

## ❓ FAQ

### Q: 为什么要升级到 ESLint 9？
A: ESLint 9 引入了新的 Flat Config 格式，更现代化、类型安全、易于维护。

### Q: 为什么有些规则是 warn 而不是 error？
A: 为了渐进式改进，避免一次性破坏太多现有代码。

### Q: 可以禁用某个规则吗？
A: 可以，在 `eslint.config.js` 中设置为 `'off'`。

### Q: 为什么 stylelint 检查 Vue 文件？
A: Vue 文件中的 `<style>` 标签也需要样式规范。

### Q: Git 提交太慢怎么办？
A: lint-staged 只检查暂存的文件，如果还是很慢，可能是文件太多，建议分批提交。

---

**最后更新：** 2026-03-11
**维护者：** 开发团队
