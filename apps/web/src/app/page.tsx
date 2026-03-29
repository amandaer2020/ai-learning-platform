import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* 导航栏 */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-primary-600">
                AI 学习平台
              </Link>
              <div className="hidden md:flex ml-10 space-x-8">
                <Link href="/" className="text-gray-900 hover:text-primary-600">
                  首页
                </Link>
                <Link href="/tutorials" className="text-gray-500 hover:text-primary-600">
                  教程
                </Link>
                <Link href="/forum" className="text-gray-500 hover:text-primary-600">
                  论坛
                </Link>
                <Link href="/projects" className="text-gray-500 hover:text-primary-600">
                  项目
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/login" className="text-gray-500 hover:text-gray-900">
                登录
              </Link>
              <Link
                href="/register"
                className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
              >
                注册
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero 区域 */}
      <section className="bg-gradient-to-r from-primary-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            🎯 欢迎加入 AI 学习社区
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100">
            从零开始，开启你的 AI 之旅
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              href="/tutorials"
              className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
            >
              开始学习
            </Link>
            <Link
              href="/forum"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600"
            >
              浏览教程
            </Link>
          </div>
        </div>
      </section>

      {/* 精选教程 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">━━━━━━━━━━ 精选教程 ━━━━━━━━━━</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-400">教程封面</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">Python 入门教程</h3>
                  <div className="flex items-center text-sm text-gray-500">
                    <span>⭐ 4.8</span>
                    <span className="mx-2">·</span>
                    <span>1,234 学习</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 最新讨论 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8">━━━━━━━━━━ 最新讨论 ━━━━━━━━━━</h2>
          <div className="space-y-4">
            {[
              { title: '如何开始学习 Python？', replies: 12, views: 234 },
              { title: '我的第一个 AI 项目', replies: 8, views: 156 },
              { title: 'GPT-4 和 Claude 哪个更好？', replies: 25, views: 567 },
            ].map((post, index) => (
              <div key={index} className="border-b pb-4">
                <Link href="/forum/1" className="text-lg text-primary-600 hover:underline">
                  ❓ [提问] {post.title}
                </Link>
                <div className="text-sm text-gray-500 mt-1">
                  👤 用户 A · 2 小时前 · 💬 {post.replies} 回复 · 👁️ {post.views}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 项目展示 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8">━━━━━━━━━━ 项目展示 ━━━━━━━━━━</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="h-40 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-400">项目封面</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">AI 聊天机器人</h3>
                  <p className="text-sm text-gray-500 mb-3">👤 作者名</p>
                  <div className="text-sm text-gray-500">❤️ 128</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">AI 学习平台</h3>
              <p className="text-gray-400">
                帮助 AI 零基础用户入门 AI、学习 AI、交流 AI
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">快速链接</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/tutorials" className="hover:text-white">教程</Link></li>
                <li><Link href="/forum" className="hover:text-white">论坛</Link></li>
                <li><Link href="/projects" className="hover:text-white">项目</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">关于我们</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-white">关于我们</Link></li>
                <li><Link href="/contact" className="hover:text-white">联系方式</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">法律信息</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/terms" className="hover:text-white">用户协议</Link></li>
                <li><Link href="/privacy" className="hover:text-white">隐私政策</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            © 2026 AI 学习平台。All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
