<!--
 * @Author: SHH 3045755645@qq.com
 * @Date: 2026-01-06 18:22:26
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-16 17:12:18
 * @FilePath: /Rapid-Framework/README.md
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->

# Rapid Framework

## 📑 目录

- [简介](#-简介)
- [架构说明](#-架构说明)
- [安装教程](#-安装教程)
- [配置文件说明](#-配置文件说明)
- [使用说明](#-使用说明)
- [组件文档](#-组件文档)
- [开发规范](#-开发规范)
- [常见问题](#-常见问题)
- [贡献指南](#-贡献指南)
- [许可证](#-许可证)
- [联系方式](#-联系方式)

## 📌 简介

- 构建系统架构设计，搭建开发框架，助力快速开发
- 技术栈：Vue3 + TypeScript + Vite + Pinia + Element Plus

## 🧩 架构说明

- **整体架构**：基于 Vue 3 的 Composition API 和 TypeScript 开发，采用模块化设计。
- **核心模块划分**：
    - 路由控制（`vue-router`）
    - 状态管理（`Pinia`）
    - 接口封装（`axios` + `@tanstack/vue-query`）
    - UI 组件（`Element Plus`）
- **状态管理设计**：
    - 使用 Pinia 替代 Vuex，模块化组织 store，支持类型安全。
- **API 请求封装**：
    - 基于 `axios` 实现统一请求拦截与响应处理。
    - 结合 `@tanstack/vue-query` 实现接口缓存与异步数据管理。

---

## 🛠️ 安装教程

### 推荐 Node.js 版本

- **Node.js 18.x（LTS）**
- 或者更新的 **Node.js 20.x（LTS）**

| 工具/框架    | 最低支持 Node 版本 | 推荐版本   | 备注                            |
| ------------ | ------------------ | ---------- | ------------------------------- |
| `Vue 3`      | Node 14+           | Node 18/20 | 构建工具依赖如 Vite 需较新 Node |
| `Pinia`      | Node 14+           | Node 18/20 | 核心运行无强版本依赖            |
| `Vite 5.3`   | Node 18+           | Node 18/20 | 官方文档建议至少 Node 18        |
| `TypeScript` | Node 12+           | Node 18/20 | 编译工具链更兼容新版 Node       |

### 安装步骤

### 方式一：直接引用仓库作为模板 （推荐）

```bash
# 执行命令后，会出现交互提示（按回车默认即可）
npm create vite@latest my-rapid-project -- --template https://gitee.com/shanhaihong/rapid-framework.git#develop

npm create vite@latest my-rapid-project -- --template http://hightop.xin:9000/shanhaihong/rapid-framework.git#develop

```

### 方式二：直接引用失败克隆仓库（指定develop分支）

```bash
# 克隆仓库（指定develop分支）
git clone -b develop https://gitee.com/shanhaihong/rapid-framework.git my-project

# 进入项目目录
cd my-project

# 移除原仓库的git关联（避免提交到原仓库）
rm -rf .git
```

### 安装与运行

```bash
# 进入项目目录
cd my-project

# 安装依赖
pnpm install
npm install
yarn install

# 启动开发服务器
pnpm run dev
npm run dev
yarn dev
```

---

### 📦 依赖说明

为保持文档简洁，详细依赖版本请参考项目中的 `package.json` 文件。以下是主要依赖分类：

#### 核心运行依赖

- `vue`: Vue 3 框架核心库
- `vue-router`: Vue 路由管理器
- `pinia`: Vue 状态管理库
- `axios`: HTTP 请求客户端
- `element-plus`: 基于 Vue 3 的 UI 组件库
- `@tanstack/vue-query`: Vue 数据请求与状态缓存工具

#### 开发依赖

- `vite`: 项目构建工具
- `typescript`: 类型系统支持
- `unplugin-vue-components`: 自动按需加载组件
- `unplugin-auto-import`: 自动导入 API
- `tailwindcss`: 实用类优先的 CSS 框架
- `pont-engine`: OpenAPI 代码自动生成工具
- `vue-tsc`: TypeScript 类型检查工具
- `eslint`/`prettier`/`stylelint`: 代码规范与格式化工具

> **注意**：
>
> - 依赖版本可能随时间更新，请以 `package.json` 中实际版本为准
> - 部分依赖可能存在版本兼容性问题，安装时请注意版本匹配

---

## 📁 配置文件说明

| 配置文件                                         | 用途说明                                      |
| ------------------------------------------------ | --------------------------------------------- |
| [vite.config.ts](./vite.config.ts)               | Vite 构建配置                                 |
| [tsconfig.json](./tsconfig.json)                 | TypeScript 基础配置、路径、类型声明           |
| [tsconfig.app.json](./tsconfig.app.json)         | 客户端编译配置，面向浏览器                    |
| [tsconfig.node.json](./tsconfig.node.json)       | Node.js 编译配置，面向构建脚本、SSR、CLI 工具 |
| [eslint.config.js](./eslint.config.js)           | ESLint 配置文件                               |
| [.prettierrc.cjs](./.prettierrc.cjs)             | Prettier 格式化配置文件                       |
| [.stylelintrc.cjs](./.stylelintrc.cjs)           | 样式代码规范配置文件                          |
| [tailwind.config.js](./tailwind.config.js)       | Tailwind CSS 主题与内容配置                   |
| [postcss.config.js](./postcss.config.js)         | PostCSS 插件配置                              |
| [pont-config.json](./pont-config.json)           | Pont 配置文件，用于生成自动化 API             |
| [lint-staged.config.js](./lint-staged.config.js) | Git 提交前自动格式化/校验配置                 |
| `.husky/pre-commit`                              | Git 提交前自动格式化/校验钩子                 |

### 忽略策略

| 工具      | 配置文件         | 字段/方式        |
| --------- | ---------------- | ---------------- |
| ESLint    | eslint.config.js | ignores 字段     |
| Stylelint | .stylelintrc.cjs | ignoreFiles 字段 |
| Prettier  | .prettierignore  | 独立文件         |

## 🚀 使用说明

### 指令说明

```bash
yarn install             # 安装依赖
yarn dev                 # 启动开发服务器
yarn build               # 构建生产环境包
yarn api:clean           # 清空已生成的 API 文件
yarn api:pont            # 生成自动化 API 文件
yarn plop                # 生成代码模版
yarn plop component      # 根据既定模板生成组件结构
yarn plop CRUD           # 根据既定模板生成增删改查一体化快速模块
yarn type-check          # TypeScript 类型检查
yarn lint                # 运行 ESLint 和 Stylelint 检查
yarn lint:fix            # 自动修复代码格式问题
```

### 构建流程说明

| 步骤           | 命令                              | 说明                                          |
| -------------- | --------------------------------- | --------------------------------------------- |
| 类型检查与编译 | `vue-tsc -b`                      | 校验并编译 TypeScript，推荐在 CI 或发布前运行 |
| 构建打包       | `vite build`                      | 使用 Vite 打包整个项目                        |
| 后处理         | `esno ./bin/buildConfig/index.ts` | 执行自定义构建后逻辑                          |

## � 组件文档

### 内置组件

| 组件名称  | 文档路径                                                | 说明             |
| --------- | ------------------------------------------------------- | ---------------- |
| ProDialog | [ProDialog.md](./src/components/ProDialog/ProDialog.md) | 增强版对话框组件 |
| ProDrawer | [ProDrawer.md](./src/components/ProDrawer/ProDrawer.md) | 增强版抽屉组件   |

## �🧪 开发规范

### 编码规范

- **JavaScript/TypeScript**：遵循 `.eslintrc` 中的规范
- **CSS/SCSS**：遵循 `.stylelintrc` 中的规范
- **代码格式化**：遵循 `.prettierrc` 中的规范

### Git 提交规范

- 使用 [Conventional Commits](https://www.conventionalcommits.org/) 格式
- 提交信息格式：`类型(可选范围): 描述`
- 例如：`feat(user): 添加用户登录功能` 或 `fix: 修复表单验证问题`

### 组件命名与结构

- **组件命名**：使用 PascalCase（如 `UserTable.vue`），保持语义清晰
- **样式规范**：使用 SCSS 编写，遵循 BEM 命名规范
- **目录结构**：按功能模块组织代码，保持一致性

## ❓ 常见问题（FAQ）

### 类型检查问题

- **Q: 如何解决 TypeScript 类型错误？**
    - A: 运行 `vue-tsc --noEmit --watch` 实时检查类型

### 配置相关问题

- **Q: 如何自定义 Tailwind 配置？**
    - A: 修改 [tailwind.config.js](./tailwind.config.js)

### 组件使用问题

- **Q: 如何引入图标？**
    - A: 使用 `@element-plus/icons-vue` 提供的 SVG 图标库

### 构建问题

- **Q: 如何查看构建日志？**
    - A: 默认输出到终端，也可通过 `vite build --logLevel silent` 关闭日志

## 🤝 贡献指南

欢迎对本项目进行贡献！请遵循以下流程：

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'feat: add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 详情请查看 [LICENSE](LICENSE) 文件

## 📜 Git 使用提示

```bash
# 解决 Git 文件名大小写规则造成的问题
git config core.ignorecase false
```

## 📧 联系方式

作者：SHH <3045755645@qq.com>

---

> 如有任何问题或建议，请随时联系我们！
