"use client";

import Link from "next/link";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SearchIcon, PlusIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

/**
 * 模拟数据 - 需求列表
 */
const mockDemands = [
  {
    id: "1",
    title: "需要一个个人博客系统",
    description: "希望用 Next.js 开发一个支持 Markdown 的个人博客，需要有分类、标签、搜索功能...",
    author: "张三",
    bounty: 50,
    tags: ["Next.js", "博客"],
    status: "pending" as const,
    viewCount: 128,
    createdAt: "2小时前",
  },
  {
    id: "2",
    title: "开发一个待办事项小程序",
    description: "微信小程序，支持分类、提醒、同步功能...",
    author: "李四",
    bounty: 100,
    tags: ["小程序", "微信"],
    status: "in_progress" as const,
    viewCount: 256,
    createdAt: "5小时前",
  },
  {
    id: "3",
    title: "AI 写作助手 Web 应用",
    description: "基于 GPT 的写作辅助工具，支持多种文体...",
    author: "王五",
    bounty: 200,
    tags: ["AI", "写作"],
    status: "pending" as const,
    viewCount: 512,
    createdAt: "1天前",
  },
  {
    id: "4",
    title: "在线简历生成器",
    description: "支持多种模板的在线简历生成工具...",
    author: "赵六",
    bounty: 0,
    tags: ["工具类", "React"],
    status: "completed" as const,
    viewCount: 89,
    createdAt: "3天前",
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
 * 需求卡片组件
 */
function DemandCard({ demand }: { demand: (typeof mockDemands)[0] }) {
  const status = statusMap[demand.status];

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Link
                href={`/demands/${demand.id}`}
                className="text-lg font-semibold hover:text-primary transition-colors line-clamp-1"
              >
                {demand.title}
              </Link>
              <Badge variant={status.variant}>{status.label}</Badge>
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {demand.description}
            </p>
          </div>
          {demand.bounty > 0 && (
            <Badge variant="secondary" className="shrink-0">
              ¥{demand.bounty}
            </Badge>
          )}
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarFallback className="text-xs">
                {demand.author[0]}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">
              {demand.author}
            </span>
            <span className="text-xs text-muted-foreground">
              · {demand.createdAt}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">
              {demand.viewCount} 浏览
            </span>
            {demand.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * 需求列表页面
 * 支持搜索、筛选、分页
 */
export default function DemandsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // 过滤和排序逻辑（实际项目中应在服务端处理）
  const filteredDemands = mockDemands.filter((demand) => {
    const matchesSearch =
      demand.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      demand.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || demand.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="container mx-auto px-4 py-6">
      {/* 页面标题和操作 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">需求广场</h1>
          <p className="text-muted-foreground mt-1">
            发布需求，寻找优秀的创作者帮你实现
          </p>
        </div>
        <Link href="/demands/new" className={buttonVariants()}>
          <PlusIcon className="h-4 w-4 mr-2" />
          发布需求
        </Link>
      </div>

      {/* 搜索和筛选 */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="搜索需求..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8"
          />
        </div>
        <Select value={statusFilter} onValueChange={(v) => v && setStatusFilter(v)}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="状态筛选" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部状态</SelectItem>
            <SelectItem value="pending">待解决</SelectItem>
            <SelectItem value="in_progress">进行中</SelectItem>
            <SelectItem value="completed">已完成</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sortBy} onValueChange={(v) => v && setSortBy(v)}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="排序方式" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">最新发布</SelectItem>
            <SelectItem value="bounty">悬赏最高</SelectItem>
            <SelectItem value="popular">最多浏览</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* 需求列表 */}
      <div className="space-y-4">
        {filteredDemands.length > 0 ? (
          filteredDemands.map((demand) => (
            <DemandCard key={demand.id} demand={demand} />
          ))
        ) : (
          <Card className="py-12">
            <CardContent className="text-center">
              <p className="text-muted-foreground mb-4">暂无匹配的需求</p>
              <Link href="/demands/new" className={buttonVariants()}>
                发布第一个需求
              </Link>
            </CardContent>
          </Card>
        )}
      </div>

      {/* 分页（示例） */}
      {filteredDemands.length > 0 && (
        <div className="flex justify-center mt-8">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>
              上一页
            </Button>
            <Button variant="default" size="sm">
              1
            </Button>
            <Button variant="outline" size="sm">
              2
            </Button>
            <Button variant="outline" size="sm">
              3
            </Button>
            <Button variant="outline" size="sm">
              下一页
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
