"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { XIcon, PlusIcon } from "lucide-react";

/**
 * 预设标签选项
 */
const presetTags = [
  "Next.js",
  "Vue3",
  "React",
  "小程序",
  "Node.js",
  "Python",
  "AI",
  "工具类",
  "游戏",
  "电商",
  "博客",
  "管理后台",
];

/**
 * 需求发布页面
 * 包含表单和 Markdown 编辑器
 */
export default function NewDemandPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [bountyAmount, setBountyAmount] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * 添加标签
   */
  const addTag = (tag: string) => {
    if (tag && !selectedTags.includes(tag)) {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  /**
   * 移除标签
   */
  const removeTag = (tag: string) => {
    setSelectedTags(selectedTags.filter((t) => t !== tag));
  };

  /**
   * 添加自定义标签
   */
  const addCustomTag = () => {
    if (customTag.trim()) {
      addTag(customTag.trim());
      setCustomTag("");
    }
  };

  /**
   * 提交表单
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // TODO: 实际提交逻辑
    console.log({
      title,
      description,
      bountyAmount: Number(bountyAmount) || 0,
      tags: selectedTags,
    });

    // 模拟提交延迟
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // 提交成功后跳转
    router.push("/demands");
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">发布需求</CardTitle>
          <CardDescription>
            描述你的需求，让创作者帮你实现
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 需求标题 */}
            <div className="space-y-2">
              <Label htmlFor="title">需求标题 *</Label>
              <Input
                id="title"
                placeholder="例如：需要一个个人博客系统"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            {/* 需求描述 - Markdown 编辑器 */}
            <div className="space-y-2">
              <Label>需求描述 *</Label>
              <Tabs defaultValue="write" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="write">编辑</TabsTrigger>
                  <TabsTrigger value="preview">预览</TabsTrigger>
                </TabsList>
                <TabsContent value="write" className="mt-2">
                  <Textarea
                    placeholder="详细描述你的需求，支持 Markdown 语法..."
                    className="min-h-[300px] font-mono text-sm"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    支持 Markdown 语法：**粗体**、*斜体*、`代码`、[链接](url)
                  </p>
                </TabsContent>
                <TabsContent value="preview" className="mt-2">
                  <div className="min-h-[300px] p-4 border rounded-md prose prose-sm max-w-none">
                    {description ? (
                      <div className="whitespace-pre-wrap">{description}</div>
                    ) : (
                      <p className="text-muted-foreground">暂无内容可预览</p>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* 悬赏金额 */}
            <div className="space-y-2">
              <Label htmlFor="bounty">悬赏金额（可选）</Label>
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">¥</span>
                <Input
                  id="bounty"
                  type="number"
                  placeholder="0"
                  min="0"
                  value={bountyAmount}
                  onChange={(e) => setBountyAmount(e.target.value)}
                  className="w-32"
                />
                <span className="text-sm text-muted-foreground">
                  设置悬赏金额可以吸引更多优质作品
                </span>
              </div>
            </div>

            {/* 标签选择 */}
            <div className="space-y-2">
              <Label>分类标签</Label>
              <div className="flex flex-wrap gap-2 mb-2">
                {selectedTags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="gap-1">
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="ml-1 hover:text-destructive"
                    >
                      <XIcon className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {presetTags
                  .filter((tag) => !selectedTags.includes(tag))
                  .map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                      onClick={() => addTag(tag)}
                    >
                      <PlusIcon className="h-3 w-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Input
                  placeholder="自定义标签"
                  value={customTag}
                  onChange={(e) => setCustomTag(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addCustomTag();
                    }
                  }}
                  className="flex-1"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={addCustomTag}
                  disabled={!customTag.trim()}
                >
                  添加
                </Button>
              </div>
            </div>

            {/* 提交按钮 */}
            <div className="flex justify-end gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
              >
                取消
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "发布中..." : "发布需求"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
