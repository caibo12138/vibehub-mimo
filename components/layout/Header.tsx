import Link from "next/link";

/**
 * 全局导航栏组件
 * 包含 Logo、导航链接、搜索框、用户操作区
 */
export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center px-4">
        {/* Logo */}
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <span className="text-xl font-bold">VibeHub</span>
        </Link>

        {/* 导航链接 */}
        <nav className="flex items-center space-x-6 text-sm font-medium">
          <Link href="/demands" className="hover:text-primary">
            需求广场
          </Link>
          <Link href="/works" className="hover:text-primary">
            作品库
          </Link>
        </nav>

        {/* 右侧操作区 */}
        <div className="ml-auto flex items-center space-x-4">
          <Link
            href="/auth/login"
            className="text-sm font-medium hover:text-primary"
          >
            登录
          </Link>
          <Link
            href="/auth/register"
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            注册
          </Link>
        </div>
      </div>
    </header>
  );
}
