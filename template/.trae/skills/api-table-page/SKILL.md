---
name: api-table-page
description: 根据API文件和模板创建新的页面文件。当用户需要根据API接口和现有模板生成新的页面时调用。
---

# api-table-page

## 功能

根据指定的API文件和模板文件，在指定目录创建新的页面文件。该技能会：

1. 读取API文件，提取接口信息和响应结构
2. 读取模板文件，了解页面结构
3. 在指定目录创建新的页面文件
4. 从API响应结构中提取字段，生成columns配置

## 用法

当用户需要根据API接口和现有模板生成新的页面时，调用此技能。

### 输入参数

- `apiPath`: API文件路径，包含接口定义和响应结构
- `outputPath`: 输出文件路径，新页面文件的位置
- `pageName`: 页面名称，用于生成文件名和组件名称

**注意**: 模板文件路径固定为 `src/pages/example/pro-table/index.vue`，无需指定

### 实现步骤

1. 读取API文件，解析接口定义和响应结构
2. 从API响应结构中提取字段信息，包括字段名和描述
3. 读取模板文件，了解页面结构和组件使用方式
4. 根据模板结构，生成新的页面文件
5. 在新页面中，使用从API提取的字段信息生成columns配置
6. 确保新页面正确导入API接口和必要的组件

### 示例

#### 输入
```
使用 api-table-page 技能：
- apiPath: src/api/base/mods/userApi/page.ts
- outputPath: src/pages/system/
- pageName: user
```

#### 输出
生成 `src/pages/system/user.vue` 文件，包含：
- 从 `userApi/page.ts` 中提取的字段信息
- 基于 `pro-table/index.vue` 的页面结构
- 正确配置的 columns 数组
- 必要的组件导入和方法实现

## 注意事项

- API文件必须包含响应结构的注释，特别是rows字段的定义
- 模板文件必须是有效的Vue组件文件
- 输出目录必须存在，否则会自动创建
- 生成的页面文件会覆盖同名文件，请谨慎使用