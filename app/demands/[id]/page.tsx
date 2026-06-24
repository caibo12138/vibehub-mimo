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
import { ArrowLeftIcon, EyeIcon, ClockIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

/**
 * 模拟数据 - 需求详情
 */
const mockDemand = {
  id: "1",
  title: "需要一个个人博客系统",
  description: `## 需求描述

希望用 Next.js 开发一个支持 Markdown 的个人博客系统。

### 功能要求

1. **文章管理** - 支持 Markdown 编辑和预览
2. **分类标签** - 支持多级分类和标签
3. **搜索功能** - 全文搜索文章
4. **响应式设计** - 适配移动端和桌面端

### 技术要求

- 使用 Next.js App Router
- 使用 Tailwind CSS 样式
- 支持 SSR/SSG

### 参考

类似 [Hexo](https://hexo.io/) 或 [Hugo](https://gohugo.io/) 的博客系统`,
  author: "张三",
  authorReputation: 1280,
  bounty: 50,
  tags: ["Next.js", "博客"],
  status: "pending" as const,
  viewCount: 128,
  commentCount: 5,
  createdAt: "2026-06-24T10:00:00Z",
  updatedAt: "2026-06-24T12:00:00Z",
};

/**
 * 模拟数据 - 推荐作品
 */
const mockWorks = [
  {
    id: "1",
    title: "Next.js 博客模板",
    description: "一个简洁的 Next.js 博客模板，支持 Markdown 和 MDX",
    author: "李四",
    endorsements: 12,
    matchLevel: "完全符合" as const,
  },
  {
    id: "2",
    title: "React 博客系统",
    description: "基于 React 的博客系统，支持分类和标签",
    author: "王五",
    endorsements: 8,
    matchLevel: "部分符合" as const,
  },
];

/**
 * 模拟数据 - 评论
 */
const mockComments = [
  {
    id: "1",
    content: "这个需求很清晰，我可以帮你实现！",
    author: "王五",
    createdAt: "1小时前",
    replies: [
      {
        id: "2",
        content: "我也感兴趣，可以一起合作吗？",
        author: "赵六",
        createdAt: "30分钟前",
      },
    ],
  },
  {
    id: "3",
    content: "建议增加 RSS 订阅功能",
    author: "孙七",
    createdAt: "2小时前",
    replies: [],
  },
];

/**
 * 状态映射
 */
const statusMap = {
  pending: { label: "待解决", variant: "secondary" as const },
  in_progress: { label: "进行中", variant: "default" as const },
  completed: { label: "已完成", variant: "outline" as const },
};

/**
 * 匹配度映射
 */
const matchLevelMap = {
  完全符合: { color: "text-green-600" },
  部分符合: { color: "text-yellow-600" },
};

/**
 * 需求详情页面
 */
export default function DemandDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const status = statusMap[mockDemand.status];

  return (
    <div className="container mx-auto px-4 py-6">
      {/* 返回按钮 */}
      <Link href="/demands" className={buttonVariants({ variant: "ghost", className: "mb-4" })}>
        <ArrowLeftIcon className="h-4 w-4 mr-2" />
        返回需求列表
      </Link>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* 主内容区 */}
        <div className="flex-1 lg:w-[70%]">
          {/* 需求标题和状态 */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h1 className="text-2xl font-bold">
                      {mockDemand.title}
                    </h1>
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Avatar className="h-5 w-5">
                        <AvatarFallback className="text-xs">
                          {mockDemand.author[0]}
                        </AvatarFallback>
                      </Avatar>
                      <span>{mockDemand.author}</span>
                      <Badge variant="outline" className="text-xs">
                        声望 {mockDemand.authorReputation}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1">
                      <ClockIcon className="h-4 w-4" />
                      <span>{new Date(mockDemand.createdAt).toLocaleDateString("zh-CN")}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <EyeIcon className="h-4 w-4" />
                      <span>{mockDemand.viewCount} 浏览</span>
                    </div>
                  </div>
                </div>
                {mockDemand.bounty > 0 && (
                  <Badge variant="secondary" className="text-lg px-3 py-1">
                    ¥{mockDemand.bounty}
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {/* 标签 */}
              <div className="flex flex-wrap gap-2 mb-4">
                {mockDemand.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 需求详情 */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>需求详情</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm max-w-none whitespace-pre-wrap">
                {mockDemand.description}
              </div>
            </CardContent>
          </Card>

          {/* 评论区 */}
          <Card>
            <CardHeader>
              <CardTitle>讨论区 ({mockDemand.commentCount})</CardTitle>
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
                  <div key={comment.id} className="space-y-3">
                    <div className="flex items-start gap-3">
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

                    {/* 回复列表 */}
                    {comment.replies.length > 0 && (
                      <div className="ml-11 space-y-3">
                        {comment.replies.map((reply) => (
                          <div key={reply.id} className="flex items-start gap-3">
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="text-xs">
                                {reply.author[0]}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-sm">
                                  {reply.author}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {reply.createdAt}
                                </span>
                              </div>
                              <p className="text-sm mt-1">{reply.content}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 侧边栏 - 推荐作品 */}
        <aside className="lg:w-[30%]">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle className="text-base">推荐作品</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockWorks.map((work) => (
                <div key={work.id} className="space-y-2">
                  <div className="flex items-start justify-between">
                    <Link
                      href={`/works/${work.id}`}
                      className="font-medium hover:text-primary transition-colors"
                    >
                      {work.title}
                    </Link>
                    <span
                      className={`text-xs font-medium ${matchLevelMap[work.matchLevel].color}`}
                    >
                      {work.matchLevel}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {work.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>by {work.author}</span>
                    <span>{work.endorsements} 背书</span>
                  </div>
                </div>
              ))}
              <Link
                href={`/works/new?demand=${id}`}
                className={buttonVariants({ variant: "outline", className: "w-full" })}
              >
                提交作品
              </Link>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
