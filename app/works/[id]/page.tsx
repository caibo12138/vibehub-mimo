"use client";

import Link from "next/link";
import { use } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeftIcon, ExternalLinkIcon, ThumbsUpIcon, GitBranchIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

/**
 * 模拟数据 - 作品详情
 */
const mockWork = {
  id: "1",
  title: "Next.js 博客模板",
  description: `## 项目简介

一个简洁优雅的 Next.js 博客模板，支持 Markdown 和 MDX，适合个人博客使用。

### 功能特性

- **Markdown/MDX 支持** - 使用 MDX 编写文章，支持自定义组件
- **暗黑模式** - 自动跟随系统主题，支持手动切换
- **响应式设计** - 完美适配移动端和桌面端
- **RSS 订阅** - 自动生成 RSS Feed
- **SEO 优化** - 支持 SSG，搜索引擎友好

### 技术栈

- Next.js 14 (App Router)
- Tailwind CSS
- MDX
- TypeScript

### 快速开始

\`\`\`bash
git clone https://github.com/example/blog-template.git
cd blog-template
npm install
npm run dev
\`\`\``,
  author: "吴九",
  authorReputation: 1560,
  demoUrl: "https://blog-template.vercel.app",
  sourceUrl: "https://github.com/example/blog-template",
  isOpenSource: true,
  tags: ["Next.js", "博客", "MDX"],
  endorsements: 20,
  viewCount: 512,
  commentCount: 8,
  createdAt: "2026-06-20T10:00:00Z",
  updatedAt: "2026-06-24T12:00:00Z",
};

/**
 * 模拟数据 - 迭代日志
 */
const mockLogs = [
  {
    id: "1",
    version: "v1.0.0",
    content: "初始版本发布，包含基础博客功能",
    createdAt: "2026-06-20",
  },
  {
    id: "2",
    version: "v1.1.0",
    content: "添加暗黑模式支持",
    createdAt: "2026-06-22",
  },
  {
    id: "3",
    version: "v1.2.0",
    content: "优化移动端适配，修复已知问题",
    createdAt: "2026-06-24",
  },
];

/**
 * 模拟数据 - 评论
 */
const mockComments = [
  {
    id: "1",
    content: "模板很简洁，正好需要这样的博客模板！",
    author: "张三",
    createdAt: "1天前",
  },
  {
    id: "2",
    content: "请问支持多语言吗？",
    author: "李四",
    createdAt: "2天前",
  },
];

/**
 * 作品详情页面
 */
export default function WorkDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  use(params);

  return (
    <div className="container mx-auto px-4 py-6">
      {/* 返回按钮 */}
      <Link href="/works" className={buttonVariants({ variant: "ghost", className: "mb-4" })}>
        <ArrowLeftIcon className="h-4 w-4 mr-2" />
        返回作品库
      </Link>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* 主内容区 */}
        <div className="flex-1 lg:w-[70%]">
          {/* 作品标题和信息 */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h1 className="text-2xl font-bold mb-2">
                    {mockWork.title}
                  </h1>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Avatar className="h-5 w-5">
                        <AvatarFallback className="text-xs">
                          {mockWork.author[0]}
                        </AvatarFallback>
                      </Avatar>
                      <span>{mockWork.author}</span>
                      <Badge variant="outline" className="text-xs">
                        声望 {mockWork.authorReputation}
                      </Badge>
                    </div>
                    <span>更新于 {new Date(mockWork.updatedAt).toLocaleDateString("zh-CN")}</span>
                    <span>{mockWork.viewCount} 浏览</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {mockWork.isOpenSource && (
                    <Badge variant="secondary">开源</Badge>
                  )}
                  <div className="flex items-center gap-1 text-sm">
                    <ThumbsUpIcon className="h-4 w-4" />
                    <span>{mockWork.endorsements} 背书</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* 标签 */}
              <div className="flex flex-wrap gap-2 mb-4">
                {mockWork.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>

              {/* 操作按钮 */}
              <div className="flex flex-wrap gap-2">
                {mockWork.demoUrl && (
                  <a
                    href={mockWork.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants()}
                  >
                    <ExternalLinkIcon className="h-4 w-4 mr-2" />
                    在线演示
                  </a>
                )}
                {mockWork.sourceUrl && (
                  <a
                    href={mockWork.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: "outline" })}
                  >
                    <GitBranchIcon className="h-4 w-4 mr-2" />
                    源码地址
                  </a>
                )}
                <Button variant="outline">
                  <ThumbsUpIcon className="h-4 w-4 mr-2" />
                  体验背书
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 作品详情 */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>项目详情</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm max-w-none whitespace-pre-wrap">
                {mockWork.description}
              </div>
            </CardContent>
          </Card>

          {/* 迭代日志 */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>迭代日志</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockLogs.map((log) => (
                  <div key={log.id} className="flex items-start gap-3">
                    <Badge variant="outline" className="shrink-0">
                      {log.version}
                    </Badge>
                    <div className="flex-1">
                      <p className="text-sm">{log.content}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {log.createdAt}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 评论区 */}
          <Card>
            <CardHeader>
              <CardTitle>评论区 ({mockWork.commentCount})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* 发表评论 */}
              <div className="space-y-2">
                <Label>发表评论</Label>
                <Textarea placeholder="分享你的想法..." className="min-h-[100px]" />
                <div className="flex justify-end">
                  <Button size="sm">发表评论</Button>
                </div>
              </div>

              <Separator />

              {/* 评论列表 */}
              <div className="space-y-4">
                {mockComments.map((comment) => (
                  <div key={comment.id} className="flex items-start gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>{comment.author[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">
                          {comment.author}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {comment.createdAt}
                        </span>
                      </div>
                      <p className="text-sm mt-1">{comment.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 侧边栏 */}
        <aside className="lg:w-[30%]">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle className="text-base">获取方式</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockWork.isOpenSource ? (
                <div className="text-center py-4">
                  <Badge variant="secondary" className="text-lg mb-2">
                    免费开源
                  </Badge>
                  <p className="text-sm text-muted-foreground">
                    该项目完全开源，可自由使用
                  </p>
                </div>
              ) : (
                <div className="text-center py-4">
                  <Badge variant="secondary" className="text-lg mb-2">
                    付费获取
                  </Badge>
                  <p className="text-sm text-muted-foreground mb-4">
                    支付后可获取完整源码
                  </p>
                  <Button className="w-full">立即购买</Button>
                </div>
              )}

              <Separator />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">版本</span>
                  <span>v1.2.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">更新时间</span>
                  <span>{new Date(mockWork.updatedAt).toLocaleDateString("zh-CN")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">许可证</span>
                  <span>MIT</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
