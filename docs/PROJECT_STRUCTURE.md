# VibeHub 项目结构

```
vibehub/
├── app/                          # Next.js App Router 页面目录
│   ├── layout.tsx                # 全局布局（Header + Footer）
│   ├── page.tsx                  # 首页（左右栏布局）
│   ├── globals.css               # 全局样式
│   │
│   ├── demands/                  # 需求模块
│   │   ├── page.tsx              # 需求广场（列表页）
│   │   ├── [id]/page.tsx         # 需求详情页
│   │   └── new/page.tsx          # 发布需求页
│   │
│   ├── works/                    # 作品模块
│   │   ├── page.tsx              # 作品库（列表页）
│   │   ├── [id]/page.tsx         # 作品详情页
│   │   └── new/page.tsx          # 上传作品页
│   │
│   ├── profile/                  # 个人中心
│   │   ├── page.tsx              # 个人主页
│   │   ├── works/page.tsx        # 我的作品
│   │   ├── demands/page.tsx      # 我的需求
│   │   └── wallet/page.tsx       # 我的钱包
│   │
│   └── auth/                     # 认证页面
│       ├── login/page.tsx        # 登录
│       └── register/page.tsx     # 注册
│
├── components/                   # 通用 UI 组件
│   ├── ui/                       # shadcn/ui 基础组件
│   │   ├── button.tsx            # 按钮组件
│   │   ├── input.tsx             # 输入框组件
│   │   ├── card.tsx              # 卡片组件
│   │   ├── badge.tsx             # 标签组件
│   │   ├── avatar.tsx            # 头像组件
│   │   ├── tabs.tsx              # 标签页组件
│   │   ├── sheet.tsx             # 抽屉组件
│   │   └── separator.tsx         # 分隔线组件
│   ├── layout/                   # 布局组件（Header / Footer / Sidebar）
│   ├── demands/                  # 需求模块组件
│   ├── works/                    # 作品模块组件
│   ├── comments/                 # 评论组件
│   └── common/                   # 通用业务组件
│
├── lib/                          # 工具函数与配置
│   ├── supabase/                 # Supabase 客户端配置
│   │   ├── client.ts             # 浏览器端客户端
│   │   └── server.ts             # 服务端客户端
│   ├── utils.ts                  # 通用工具函数
│   └── constants.ts              # 常量定义
│
├── types/                        # TypeScript 类型定义
│   ├── database.ts               # 数据库表类型
│   └── index.ts                  # 通用类型
│
├── hooks/                        # 自定义 React Hooks
│   ├── useSupabase.ts            # Supabase Hook
│   └── usePagination.ts          # 分页 Hook
│
├── public/                       # 静态资源
│   └── images/                   # 图片资源
│
├── docs/                         # 项目文档
│   ├── PROJECT_STRUCTURE.md      # 项目结构说明（本文件）
│   ├── TODO.md                   # 开发进度
│   └── ...                       # 其他文档
│
├── supabase/                     # Supabase 配置
│   └── migrations/               # 数据库迁移脚本
│
├── .env.local                    # 环境变量（不提交到 Git）
├── .env.example                  # 环境变量示例
├── next.config.ts                # Next.js 配置
├── tailwind.config.ts            # Tailwind 配置
├── tsconfig.json                 # TypeScript 配置
├── components.json               # shadcn/ui 配置
└── package.json                  # 项目依赖
```

## 目录说明

| 目录 | 作用 |
|------|------|
| `app/` | Next.js App Router 页面，按模块分子目录 |
| `components/ui/` | shadcn/ui 基础组件，可直接修改源码 |
| `components/layout/` | 全局布局组件，如导航栏、页脚 |
| `components/demands/` | 需求模块专用组件（卡片、表单等） |
| `components/works/` | 作品模块专用组件 |
| `components/comments/` | 评论系统组件 |
| `lib/supabase/` | Supabase 客户端封装，区分浏览器端和服务端 |
| `types/` | 全局 TypeScript 类型定义 |
| `hooks/` | 可复用的自定义 Hooks |
| `supabase/migrations/` | 数据库结构变更记录 |
