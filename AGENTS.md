<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# VibeHub 开发纪律

## 项目信息
- **项目名称**：VibeHub（中文社区）
- **技术栈**：Next.js (App Router) + Tailwind CSS + shadcn/ui + Supabase

## 全局规则

### 语言规则
- **全程使用中文**：思考过程、回答、代码注释、commit message 均使用中文

### 开发纪律（严格遵守）

#### 1. 文档先行与更新
每次完成一个模块，必须更新：
- `docs/PROJECT_STRUCTURE.md` — 项目结构图
- `docs/TODO.md` — 进度记录

#### 2. 小步快跑与提交
每完成一个小功能（且无报错），必须自动执行：
```bash
git add <相关文件>
git commit -m "清晰的 commit message"
```
不要攒着一堆改动一起提交。

#### 3. 禁止过度发挥
按照需求文档开发。如果有更好的解决方案或需引入新的第三方库，必须先询问用户并附带使用理由。

#### 4. 代码质量
- 所有函数必须有中文注释
- 复杂逻辑必须写 JSDoc

#### 5. 测试验收
每个核心功能完成后，必须提供对应的测试步骤或简单的单元测试代码。
