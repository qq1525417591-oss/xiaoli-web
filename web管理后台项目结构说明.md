# 校里管理后台 - 项目结构说明

## 项目概述

这是一个**TypeScript + React + Tailwind CSS**构建的校园服务平台管理后台，用于用户管理、数据监控和入驻审批等功能。

**技术栈：**
- 前端框架：React 18.3.1
- 语言：TypeScript
- 样式：Tailwind CSS 4.1.12
- 构建工具：Vite 6.3.5
- 路由：React Router 7.13.0
- UI组件：shadcn/ui（基于Radix UI）
- 图表：Recharts
- 图标：Lucide React

---

## 目录结构

```
e:\xcx\web\
├── src/
│   ├── app/                    # 应用核心代码
│   │   ├── components/         # 组件目录
│   │   │   ├── figma/          # Figma相关组件
│   │   │   │   └── ImageWithFallback.tsx
│   │   │   ├── ui/             # shadcn/ui 基础组件（40+个）
│   │   │   └── DashboardLayout.tsx  # 后台布局组件
│   │   ├── data/               # 数据层
│   │   │   └── mockData.ts     # 模拟数据和类型定义
│   │   ├── pages/              # 页面组件
│   │   │   ├── Dashboard.tsx           # 数据监控页
│   │   │   ├── UserManagement.tsx      # 用户管理页
│   │   │   ├── ApplicationReview.tsx   # 入驻审批页
│   │   │   └── Login.tsx               # 登录页
│   │   ├── App.tsx             # 应用入口组件
│   │   └── routes.tsx          # 路由配置
│   ├── styles/                 # 样式文件
│   │   ├── fonts.css
│   │   ├── index.css           # 主样式入口
│   │   ├── tailwind.css
│   │   └── theme.css
│   └── main.tsx                # React根入口文件
├── guidelines/                 # 开发指南
├── index.html                  # HTML模板
├── vite.config.ts              # Vite配置
├── postcss.config.mjs          # PostCSS配置
├── package.json                # 依赖管理
└── README.md
```

---

## 核心模块说明

### 1. 路由配置 (`src/app/routes.tsx`)

项目使用 **React Router v7**，路由结构如下：

| 路径 | 组件 | 说明 |
|------|------|------|
| `/login` | Login | 登录页面 |
| `/` | DashboardLayout (容器) | 主布局，包含侧边栏 |
| `/` (index) | Dashboard | 数据监控（首页） |
| `/users` | UserManagement | 用户管理 |
| `/applications` | ApplicationReview | 入驻审批 |

### 2. 后台布局 (`src/app/components/DashboardLayout.tsx`)

主要功能：
- **侧边栏导航**：包含"数据监控"、"用户管理"、"入驻审批"三个菜单
- **权限验证**：通过 `localStorage` 中的 `isAuthenticated` 判断登录状态
- **退出登录**：清除认证状态并跳转至登录页
- **响应式布局**：左侧固定侧边栏（宽度256px），右侧内容区自适应

### 3. 数据类型与模拟数据 (`src/app/data/mockData.ts`)

定义的核心类型：

| 类型 | 字段说明 |
|------|----------|
| `User` | 用户信息（昵称、微信、性别、手机号、校区、角色等） |
| `Application` | 入驻申请（昵称、简介、特长、作品集、状态等） |
| `DailyStats` | 统计数据（日期、活跃用户、新增用户） |

### 4. 页面组件

#### Dashboard.tsx - 数据监控页
- 统计卡片展示（今日活跃、今日新增、本月新增、总用户）
- 三个图表标签页：日活跃量、月活跃量、新增用户
- 使用 **Recharts** 绘制折线图和柱状图

#### UserManagement.tsx - 用户管理页
- 用户列表展示
- 用户筛选和搜索（待开发）

#### ApplicationReview.tsx - 入驻审批页
- 申请列表展示
- 审批操作（通过/拒绝）
- 状态：pending（待审核）、approved（已通过）、rejected（已拒绝）

---

## 开发约定

### 路径别名
在 `vite.config.ts` 中配置了：
- `@` → `./src`

### UI组件库
使用 **shadcn/ui** 组件库，所有基础组件位于 `src/app/components/ui/`，包括：
- 按钮、输入框、表单、表格
- 卡片、标签页、对话框、侧边栏
- 图表、日历、下拉菜单等40+组件

### 样式规范
- 使用 **Tailwind CSS** 进行样式开发
- 主题色：主色调为 Indigo（靛蓝色）
- 图标使用 **Lucide React** 库

---

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```
