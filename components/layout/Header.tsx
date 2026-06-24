"use client";

import Link from "next/link";
import { useState } from "react";
import { MenuIcon, SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";

/**
 * 导航链接配置
 */
const navLinks = [
  { href: "/demands", label: "需求广场" },
  { href: "/works", label: "作品库" },
];

/**
 * 全局导航栏组件
 * 包含 Logo、导航链接、搜索框、用户操作区
 * 支持 PC 和移动端响应式布局
 */
export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center px-4">
        {/* Logo */}
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <span className="text-xl font-bold">VibeHub</span>
        </Link>

        {/* PC端导航链接 */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-primary transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* 搜索框 - PC端 */}
        <div className="hidden md:flex ml-6 flex-1 max-w-sm items-center">
          <div className="relative w-full">
            <SearchIcon className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="搜索需求或作品..."
              className="w-full pl-8"
            />
          </div>
        </div>

        {/* 右侧操作区 */}
        <div className="ml-auto flex items-center space-x-2">
          {/* PC端用户操作 */}
          <div className="hidden md:flex items-center space-x-2">
            <Link
              href="/auth/login"
              className="text-sm font-medium hover:text-primary transition-colors px-3 py-2"
            >
              登录
            </Link>
            <Link
              href="/auth/register"
              className={buttonVariants({ size: "sm" })}
            >
              注册
            </Link>
          </div>

          {/* 移动端菜单按钮 */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon-sm" className="md:hidden">
                  <MenuIcon className="h-5 w-5" />
                  <span className="sr-only">打开菜单</span>
                </Button>
              }
            />
            <SheetContent side="left" className="w-[280px] sm:w-[320px]">
              <SheetHeader>
                <SheetTitle className="text-left">菜单</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-4 p-4">
                {/* 移动端搜索框 */}
                <div className="relative">
                  <SearchIcon className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="搜索需求或作品..."
                    className="w-full pl-8"
                  />
                </div>

                <Separator />

                {/* 移动端导航链接 */}
                <nav className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                <Separator />

                {/* 移动端用户操作 */}
                <div className="flex flex-col gap-2">
                  <Link
                    href="/auth/login"
                    onClick={() => setOpen(false)}
                    className={buttonVariants({ variant: "outline", className: "w-full" })}
                  >
                    登录
                  </Link>
                  <Link
                    href="/auth/register"
                    onClick={() => setOpen(false)}
                    className={buttonVariants({ className: "w-full" })}
                  >
                    注册
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
