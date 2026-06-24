# VibeHub 开发进度

## M1：项目初始化与 UI 骨架
- [x] 初始化 Next.js (App Router) + TypeScript 项目
- [x] 配置 Tailwind CSS
- [x] 安装并配置 shadcn/ui
- [x] 配置 ESLint + Prettier
- [x] 创建基础目录结构（app / components / lib / types / hooks）
- [x] 搭建全局布局（Header / Footer / Sidebar）
- [x] 实现响应式导航栏（PC + 移动端）
- [x] 创建首页骨架（左右栏布局）

## M2：Supabase 数据库设计
- [x] 创建 Supabase 项目并获取环境变量
- [x] 设计用户表 (profiles) 与 RLS 策略
- [x] 设计需求表 (demands) 与 RLS 策略
- [x] 设计作品表 (works) 与 RLS 策略
- [x] 设计评论表 (comments) 与 RLS 策略
- [x] 设计标签表 (tags) 及关联表
- [x] 设计积分/钱包表 (wallets) 与 RLS 策略
- [x] 配置 Supabase Auth（邮箱 + OAuth 登录）
- [x] 编写数据库初始化 SQL 脚本

## M3：需求模块开发
- [x] 需求发布页（表单 + Markdown 编辑器）
- [x] 需求列表页（卡片展示 + 分页/无限滚动）
- [x] 需求详情页（状态流转 + 推荐作品区）
- [ ] 需求搜索与筛选（关键词 + 标签 + 排序）
- [ ] 需求状态管理（待解决 → 有作品关联 → 已完成）

## M4：作品模块开发
- [x] 作品上传页（表单 + Markdown + 标签选择）
- [x] 作品列表页（卡片展示 + 标签筛选）
- [x] 作品详情页（演示预览 + 获取方式 + 迭代日志）
- [ ] 作品搜索与筛选
- [ ] 作品关联需求功能
- [ ] 体验背书功能（高声望用户投票）

## M5：互动与激励模块
- [ ] 评论系统（多级回复 + Markdown + 代码高亮）
- [ ] 声望与积分体系
- [ ] 用户等级与权益
- [ ] 个人中心（我的作品 / 我的需求 / 钱包）
- [ ] 悬赏与交易闭环（积分支付 + 作品付费解锁）

## M6：联调、测试与部署
- [ ] 全流程联调测试
- [ ] SEO 优化（SSR/SSG 验证）
- [ ] 性能优化（首屏 < 2s）
- [ ] XSS 安全过滤
- [ ] 响应式适配测试（PC + 移动端）
- [ ] 部署到 Vercel
- [ ] 配置自定义域名
