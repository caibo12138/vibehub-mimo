"use client";

import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

/**
 * 模拟数据 - 最新需求
 */
const mockDemands = [
  {
    id: "1",
    title: "需要一个个人博客系统",
    description: "希望用 Next.js 开发一个支持 Markdown 的个人博客...",
    author: "张三",
    bounty: 50,
    tags: ["Next.js", "博客"],
    status: "pending",
    createdAt: "2小时前",
  },
  {
    id: "2",
    title: "开发一个待办事项小程序",
    description: "微信小程序，支持分类、提醒、同步功能...",
    author: "李四",
    bounty: 100,
    tags: ["小程序", "微信"],
    status: "in_progress",
    createdAt: "5小时前",
  },
  {
    id: "3",
    title: "AI 写作助手 Web 应用",
    description: "基于 GPT 的写作辅助工具，支持多种文体...",
    author: "王五",
    bounty: 200,
    tags: ["AI", "写作"],
    status: "pending",
    createdAt: "1天前",
  },
];

/**
 * 模拟数据 - 最新作品
 */
const mockWorks = [
  {
    id: "1",
    title: "Vue3 Admin 管理后台",
    description: "基于 Vue3 + Element Plus 的后台管理系统模板",
    author: "赵六",
    tags: ["Vue3", "管理后台"],
    endorsements: 12,
    createdAt: "3小时前",
  },
  {
    id: "2",
    title: "React Native 电商 App",
    description: "跨平台电商应用，支持商品展示、购物车、支付",
    author: "孙七",
    tags: ["React Native", "电商"],
    endorsements: 8,
    createdAt: "6小时前",
  },
  {
    id: "3",
    title: "Python 爬虫框架",
    description: "轻量级异步爬虫框架，支持分布式部署",
    author: "周八",
    tags: ["Python", "爬虫"],
    endorsements: 15,
    createdAt: "2天前",
  },
];

/**
 * 模拟数据 - 热门标签
 */
const hotTags = [
  { name: "Next.js", count: 128 },
  { name: "Vue3", count: 96 },
  { name: "React", count: 89 },
  { name: "小程序", count: 76 },
  { name: "AI", count: 65 },
  { name: "Node.js", count: 54 },
];

/**
 * 模拟数据 - 高悬赏需求 TOP5
 */
const topBountyDemands = [
  { id: "1", title: "全栈电商平台开发", bounty: 500 },
  { id: "2", title: "SaaS 管理系统", bounty: 300 },
  { id: "3", title: "AI 聊天机器人", bounty: 250 },
  { id: "4", title: "在线教育平台", bounty: 200 },
  { id: "5", title: "社区论坛系统", bounty: 150 },
];

/**
 * 模拟数据 - 高信誉创作者
 */
const topCreators = [
  { name: "张三", reputation: 1280, works: 15 },
  { name: "李四", reputation: 960, works: 12 },
  { name: "王五", reputation: 850, works: 10 },
  { name: "赵六", reputation: 720, works: 8 },
];

/**
 * 需求卡片组件
 */
function DemandCard({ demand }: { demand: (typeof mockDemands)[0] }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <Link
              href={`/demands/${demand.id}`}
              className="text-lg font-semibold hover:text-primary transition-colors line-clamp-1"
            >
              {demand.title}
            </Link>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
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
          </div>
          <div className="flex items-center gap-2">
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
 * 作品卡片组件
 */
function WorkCard({ work }: { work: (typeof mockWorks)[0] }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <Link
          href={`/works/${work.id}`}
          className="text-lg font-semibold hover:text-primary transition-colors line-clamp-1"
        >
          {work.title}
        </Link>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
          {work.description}
        </p>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarFallback className="text-xs">
                {work.author[0]}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">{work.author}</span>
          </div>
          <div className="flex items-center gap-2">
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
 * 侧边栏 - 热门标签
 */
function HotTagsSidebar() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">热门标签</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {hotTags.map((tag) => (
            <Link key={tag.name} href={`/works?tag=${tag.name}`}>
              <Badge variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                {tag.name}
                <span className="ml-1 text-xs opacity-70">{tag.count}</span>
              </Badge>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * 侧边栏 - 高悬赏需求 TOP5
 */
function TopBountySidebar() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">高悬赏需求</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {topBountyDemands.map((demand, index) => (
            <Link
              key={demand.id}
              href={`/demands/${demand.id}`}
              className="flex items-center justify-between py-1 hover:text-primary transition-colors"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-sm font-medium text-muted-foreground w-5">
                  {index + 1}
                </span>
                <span className="text-sm truncate">{demand.title}</span>
              </div>
              <Badge variant="secondary" className="shrink-0">
                ¥{demand.bounty}
              </Badge>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * 侧边栏 - 高信誉创作者
 */
function TopCreatorsSidebar() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">高信誉创作者</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {topCreators.map((creator) => (
            <div key={creator.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>{creator.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{creator.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {creator.works} 个作品
                  </p>
                </div>
              </div>
              <Badge variant="outline">{creator.reputation}</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * 首页组件
 * 采用左右栏布局，左侧为动态信息流，右侧为侧边栏
 */
export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* 左侧主内容区 - 70% */}
        <div className="flex-1 lg:w-[70%]">
          <Tabs defaultValue="demands" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="demands">最新需求</TabsTrigger>
              <TabsTrigger value="works">最新作品</TabsTrigger>
            </TabsList>

            <TabsContent value="demands" className="space-y-4">
              {mockDemands.map((demand) => (
                <DemandCard key={demand.id} demand={demand} />
              ))}
              <div className="text-center">
                <Link
                  href="/demands"
                  className="text-sm text-primary hover:underline"
                >
                  查看更多需求 →
                </Link>
              </div>
            </TabsContent>

            <TabsContent value="works" className="space-y-4">
              {mockWorks.map((work) => (
                <WorkCard key={work.id} work={work} />
              ))}
              <div className="text-center">
                <Link
                  href="/works"
                  className="text-sm text-primary hover:underline"
                >
                  查看更多作品 →
                </Link>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* 右侧边栏 - 30% */}
        <aside className="lg:w-[30%] space-y-4">
          <HotTagsSidebar />
          <TopBountySidebar />
          <TopCreatorsSidebar />
        </aside>
      </div>
    </div>
  );
}
