"use client";

import Link from "next/link";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SearchIcon, PlusIcon, ThumbsUpIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

/**
 * 模拟数据 - 作品列表
 */
const mockWorks = [
  {
    id: "1",
    title: "Vue3 Admin 管理后台",
    description: "基于 Vue3 + Element Plus 的后台管理系统模板，包含用户管理、权限控制、数据可视化等功能",
    author: "赵六",
    tags: ["Vue3", "管理后台"],
    endorsements: 12,
    isOpenSource: true,
    createdAt: "3小时前",
  },
  {
    id: "2",
    title: "React Native 电商 App",
    description: "跨平台电商应用，支持商品展示、购物车、支付、订单管理等功能",
    author: "孙七",
    tags: ["React Native", "电商"],
    endorsements: 8,
    isOpenSource: false,
    price: 99,
    createdAt: "6小时前",
  },
  {
    id: "3",
    title: "Python 爬虫框架",
    description: "轻量级异步爬虫框架，支持分布式部署、代理池、任务调度",
    author: "周八",
    tags: ["Python", "爬虫"],
    endorsements: 15,
    isOpenSource: true,
    createdAt: "2天前",
  },
  {
    id: "4",
    title: "Next.js 博客模板",
    description: "简洁优雅的博客模板，支持 Markdown/MDX、暗黑模式、RSS 订阅",
    author: "吴九",
    tags: ["Next.js", "博客"],
    endorsements: 20,
    isOpenSource: true,
    createdAt: "1周前",
  },
];

/**
 * 作品卡片组件
 */
function WorkCard({ work }: { work: (typeof mockWorks)[0] }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <Link
              href={`/works/${work.id}`}
              className="text-lg font-semibold hover:text-primary transition-colors line-clamp-1"
            >
              {work.title}
            </Link>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {work.description}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {work.isOpenSource && (
              <Badge variant="secondary">开源</Badge>
            )}
            {"price" in work && work.price && work.price > 0 && (
              <Badge variant="secondary">¥{work.price}</Badge>
            )}
          </div>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarFallback className="text-xs">
                {work.author[0]}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">{work.author}</span>
            <span className="text-xs text-muted-foreground">
              · {work.createdAt}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <ThumbsUpIcon className="h-4 w-4" />
              <span>{work.endorsements}</span>
            </div>
            {work.tags.map((tag) => (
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
 * 作品列表页面
 * 支持搜索、筛选、分页
 */
export default function WorksPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  // 过滤逻辑
  const filteredWorks = mockWorks.filter((work) => {
    return (
      work.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      work.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="container mx-auto px-4 py-6">
      {/* 页面标题和操作 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">作品库</h1>
          <p className="text-muted-foreground mt-1">
            发现优秀的 Vibe Coding 作品
          </p>
        </div>
        <Link href="/works/new" className={buttonVariants()}>
          <PlusIcon className="h-4 w-4 mr-2" />
          上传作品
        </Link>
      </div>

      {/* 搜索和筛选 */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="搜索作品..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8"
          />
        </div>
        <Select value={sortBy} onValueChange={(v) => v && setSortBy(v)}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="排序方式" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">最新上传</SelectItem>
            <SelectItem value="popular">最多背书</SelectItem>
            <SelectItem value="free">免费开源</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* 作品列表 */}
      <div className="space-y-4">
        {filteredWorks.length > 0 ? (
          filteredWorks.map((work) => (
            <WorkCard key={work.id} work={work} />
          ))
        ) : (
          <Card className="py-12">
            <CardContent className="text-center">
              <p className="text-muted-foreground mb-4">暂无匹配的作品</p>
              <Link href="/works/new" className={buttonVariants()}>
                上传第一个作品
              </Link>
            </CardContent>
          </Card>
        )}
      </div>

      {/* 分页 */}
      {filteredWorks.length > 0 && (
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
              下一页
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
