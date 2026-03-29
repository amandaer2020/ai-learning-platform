# AI 学习平台 - 网站设计方案

**版本**: v1.0  
**创建时间**: 2026-03-29  
**定位**: AI 技术交流平台（博客 + 论坛 + 项目展示）  
**目标用户**: 零基础小白  
**MVP 上线目标**: 1 个月  

---

## 📐 一、产品定位

### 核心价值
帮助 AI 零基础用户**入门 AI、学习 AI、交流 AI**

### 三大核心模块
```
┌─────────────────────────────────────────────────────┐
│                   AI 学习平台                        │
├───────────────┬───────────────┬─────────────────────┤
│   📖 博客     │   💬 论坛     │   🚀 项目展示       │
│   入门教程    │   问答交流    │   作品分享          │
│   技术文章    │   经验讨论    │   互相学习          │
└───────────────┴───────────────┴─────────────────────┘
```

---

## 🗺️ 二、功能架构

### 功能模块总览

```
AI 学习平台
│
├── 前台（用户端）
│   │
│   ├── 首页
│   │   ├── 精选内容轮播
│   │   ├── 热门教程推荐
│   │   ├── 最新讨论
│   │   └── 优质项目展示
│   │
│   ├── 博客/教程
│   │   ├── 教程列表（分类 + 搜索）
│   │   ├── 教程详情（阅读 + 评论）
│   │   └── 收藏/点赞
│   │
│   ├── 论坛
│   │   ├── 帖子列表（分类 + 搜索）
│   │   ├── 帖子详情（回复 + 评论）
│   │   └── 发帖/回复
│   │
│   ├── 项目展示
│   │   ├── 项目列表
│   │   ├── 项目详情
│   │   └── 点赞/收藏
│   │
│   └── 用户中心
│       ├── 个人资料
│       ├── 我的发布
│       ├── 我的收藏
│       └── 消息通知
│
└── 后台（管理端）
    │
    ├── 内容管理
    │   ├── 文章审核
    │   ├── 帖子管理
    │   └── 项目管理
    │
    ├── 用户管理
    │   ├── 用户列表
    │   └── 权限管理
    │
    └── 系统设置
        ├── 分类管理
        └── 站点配置
```

---

## 📄 三、页面设计（线框图）

### 3.1 首页

```
┌────────────────────────────────────────────────────────────┐
│  LOGO    首页  教程  论坛  项目    搜索框    登录/注册      │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                                                      │  │
│  │           🎯 欢迎加入 AI 学习社区                      │  │
│  │           从零开始，开启你的 AI 之旅                    │  │
│  │           [开始学习] [浏览教程]                        │  │
│  │                                                      │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                            │
│  ━━━━━━━━━━ 精选教程 ━━━━━━━━━━                            │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │ 教程封面  │ │ 教程封面  │ │ 教程封面  │ │ 教程封面  │      │
│  │ 标题     │ │ 标题     │ │ 标题     │ │ 标题     │      │
│  │ ⭐ 4.8  │ │ ⭐ 4.7  │ │ ⭐ 4.9  │ │ ⭐ 4.6  │      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
│                                                            │
│  ━━━━━━━━━━ 最新讨论 ━━━━━━━━━━                            │
│  • [提问] 如何开始学习 Python？12 人回复                    │
│  • [分享] 我的第一个 AI 项目  8 人回复                       │
│  • [讨论] GPT-4 和 Claude 哪个更好？25 人回复               │
│                                                            │
│  ━━━━━━━━━━ 项目展示 ━━━━━━━━━━                            │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐       │
│  │  项目封面     │ │  项目封面     │ │  项目封面     │       │
│  │  项目名称    │ │  项目名称    │ │  项目名称    │       │
│  │  👤 作者     │ │  👤 作者     │ │  👤 作者     │       │
│  │  ❤️ 128    │ │  ❤️ 96     │ │  ❤️ 256    │       │
│  └──────────────┘ └──────────────┘ └──────────────┘       │
│                                                            │
├────────────────────────────────────────────────────────────┤
│  关于我们 | 联系方式 | 用户协议 | 隐私政策    © 2026 AI 学习平台 │
└────────────────────────────────────────────────────────────┘
```

### 3.2 教程详情页

```
┌────────────────────────────────────────────────────────────┐
│  LOGO    首页  教程  论坛  项目    搜索框    👤 用户头像     │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  面包屑：首页 > 教程 > Python 入门                           │
│                                                            │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  # Python 入门教程：从零开始学编程                      │  │
│  │                                                      │  │
│  │  👤 作者名    📅 2026-03-25    👁️ 1,234 阅读        │  │
│  │                                                      │  │
│  │  [收藏] [点赞 ❤️ 128] [分享]                          │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                            │
│  ┌──────────────────────────┐ ┌─────────────────────────┐  │
│  │                          │ │  目录                   │  │
│  │   文章正文内容...         │ │  1. 环境搭建            │  │
│  │                          │ │  2. 第一个程序          │  │
│  │   代码示例：              │ │  3. 变量与数据类型      │  │
│  │   print("Hello World")  │ │  4. 条件语句            │  │
│  │                          │ │  5. 循环                │  │
│  │   更多内容...            │ │                         │  │
│  │                          │ │  相关推荐               │  │
│  │                          │ │  • 进阶教程             │  │
│  │                          │ │  • 实战项目             │  │
│  └──────────────────────────┘ └─────────────────────────┘  │
│                                                            │
│  ━━━━━━━━━━ 评论 (24) ━━━━━━━━━━                            │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  👤 用户 A  ⭐⭐⭐⭐⭐  2026-03-26                      │  │
│  │  很好的教程，讲得很清楚！                              │  │
│  │  [回复] [点赞]                                        │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  写评论...                           [发表评论]       │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

### 3.3 论坛列表页

```
┌────────────────────────────────────────────────────────────┐
│  LOGO    首页  教程  论坛  项目    搜索框    👤 用户头像     │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  面包屑：首页 > 论坛                                        │
│                                                            │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  [发新帖]                                             │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                            │
│  分类：全部 | 📢 公告 | ❓ 提问 | 💡 分享 | 💬 讨论 | 📚 资源  │
│                                                            │
│  排序：最新 | 最热 | 最多回复                              │
│                                                            │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  ❓ [提问] 如何开始学习 Python？                        │  │
│  │     👤 用户 A  ·  2 小时前  ·  💬 12 回复  ·  👁️ 234   │  │
│  │     🏷️ Python 入门                                    │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  💡 [分享] 我的第一个 AI 项目，求指点                   │  │
│  │     👤 用户 B  ·  5 小时前  ·  💬 8 回复  ·  👁️ 156    │  │
│  │     🏷️ 项目分享                                      │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  💬 [讨论] GPT-4 和 Claude 哪个更适合新手？             │  │
│  │     👤 用户 C  ·  1 天前  ·  💬 25 回复  ·  👁️ 567    │  │
│  │     🏷️ AI 工具                                      │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                            │
│  分页：[1] [2] [3] [4] [5] ... [下一页]                    │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

### 3.4 用户中心

```
┌────────────────────────────────────────────────────────────┐
│  LOGO    首页  教程  论坛  项目    搜索框    👤 用户头像     │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  ┌─────────────┐ ┌──────────────────────────────────────┐  │
│  │             │ │  个人资料                            │  │
│  │   头像      │ │                                      │  │
│  │             │ │  昵称：[用户昵称] [编辑]              │  │
│  │  用户昵称   │ │  简介：[个人简介] [编辑]              │  │
│  │             │ │  邮箱：user@email.com                │  │
│  │  个人简介   │ │                                      │  │
│  │             │ │  ━━━━━━━━━━ 统计 ━━━━━━━━━━          │  │
│  │  [编辑资料] │ │  发布：5 篇  |  收藏：12 篇  |  点赞：89  │  │
│  │             │ │                                      │  │
│  └─────────────┘ │  ━━━━━━━━━━ 快捷入口 ━━━━━━━━━━        │  │
│                  │  [我的发布] [我的收藏] [我的消息]      │  │
│  侧边栏菜单      │ │                                      │  │
│  • 个人资料      │ └──────────────────────────────────────┘  │
│  • 我的发布      │                                          │
│  • 我的收藏      │                                          │
│  • 我的消息      │                                          │
│  • 账号设置      │                                          │
│  • 退出登录      │                                          │
│                  │                                          │
└────────────────────────────────────────────────────────────┘
```

---

## 🎨 四、视觉设计规范

### 4.1 配色方案

| 用途 | 颜色 | 色值 |
|------|------|------|
| 主色 | 科技蓝 | `#2563EB` |
| 辅色 | 渐变紫 | `#7C3AED` |
| 成功 | 绿色 | `#10B981` |
| 警告 | 橙色 | `#F59E0B` |
| 错误 | 红色 | `#EF4444` |
| 文字主色 | 深灰 | `#1F2937` |
| 文字次要 | 中灰 | `#6B7280` |
| 背景色 | 浅灰 | `#F9FAFB` |
| 卡片背景 | 白色 | `#FFFFFF` |

### 4.2 字体规范

| 用途 | 字体 | 大小 | 字重 |
|------|------|------|------|
| 大标题 | Inter/PingFang | 32px | 700 |
| 小标题 | Inter/PingFang | 24px | 600 |
| 正文 | Inter/PingFang | 16px | 400 |
| 次要文字 | Inter/PingFang | 14px | 400 |
| 代码 | JetBrains Mono | 14px | 400 |

### 4.3 间距规范

- 基础单位：`4px`
- 小间距：`8px` (`0.5rem`)
- 中间距：`16px` (`1rem`)
- 大间距：`24px` (`1.5rem`)
- 超大间距：`32px` (`2rem`)

---

## 🛠️ 五、技术选型

### 前端技术栈

```
┌─────────────────────────────────────────┐
│              前端架构                    │
├─────────────────────────────────────────┤
│  框架：Next.js 14 (App Router)          │
│  语言：TypeScript                       │
│  UI 库：Tailwind CSS + shadcn/ui        │
│  状态：Zustand                          │
│  请求：Axios + React Query              │
│  表单：React Hook Form + Zod            │
│  富文本：Tiptap / MDX                   │
│  部署：Vercel / 阿里云                  │
└─────────────────────────────────────────┘
```

### 后端技术栈

```
┌─────────────────────────────────────────┐
│              后端架构                    │
├─────────────────────────────────────────┤
│  框架：NestJS (Node.js)                 │
│  语言：TypeScript                       │
│  数据库：PostgreSQL 15                  │
│  ORM：Prisma                            │
│  缓存：Redis                            │
│  认证：JWT + Refresh Token              │
│  搜索：Meilisearch                      │
│  存储：阿里云 OSS                       │
│  部署：Docker + 阿里云 ECS              │
└─────────────────────────────────────────┘
```

---

## 🗄️ 六、数据库设计

### 核心数据表

```sql
-- 用户表
CREATE TABLE users (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username      VARCHAR(50) UNIQUE NOT NULL,
  email         VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  avatar        VARCHAR(255),
  bio           TEXT,
  role          VARCHAR(20) DEFAULT 'user',
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 教程/文章表
CREATE TABLE posts (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title         VARCHAR(200) NOT NULL,
  slug          VARCHAR(200) UNIQUE NOT NULL,
  content       TEXT NOT NULL,
  excerpt       VARCHAR(500),
  cover_image   VARCHAR(255),
  author_id     UUID REFERENCES users(id),
  category_id   UUID REFERENCES categories(id),
  view_count    INTEGER DEFAULT 0,
  like_count    INTEGER DEFAULT 0,
  comment_count INTEGER DEFAULT 0,
  status        VARCHAR(20) DEFAULT 'draft',
  published_at  TIMESTAMP,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 论坛帖子表
CREATE TABLE forum_posts (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title         VARCHAR(200) NOT NULL,
  content       TEXT NOT NULL,
  author_id     UUID REFERENCES users(id),
  category_id   UUID REFERENCES categories(id),
  view_count    INTEGER DEFAULT 0,
  reply_count   INTEGER DEFAULT 0,
  like_count    INTEGER DEFAULT 0,
  is_pinned     BOOLEAN DEFAULT false,
  is_locked     BOOLEAN DEFAULT false,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 回复表
CREATE TABLE replies (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content       TEXT NOT NULL,
  author_id     UUID REFERENCES users(id),
  post_id       UUID REFERENCES forum_posts(id),
  parent_id     UUID REFERENCES replies(id),
  like_count    INTEGER DEFAULT 0,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 项目展示表
CREATE TABLE projects (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title         VARCHAR(200) NOT NULL,
  description   TEXT NOT NULL,
  cover_image   VARCHAR(255),
  demo_url      VARCHAR(255),
  repo_url      VARCHAR(255),
  author_id     UUID REFERENCES users(id),
  like_count    INTEGER DEFAULT 0,
  status        VARCHAR(20) DEFAULT 'draft',
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 分类表
CREATE TABLE categories (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          VARCHAR(50) NOT NULL,
  slug          VARCHAR(50) UNIQUE NOT NULL,
  description   TEXT,
  parent_id     UUID REFERENCES categories(id),
  sort_order    INTEGER DEFAULT 0,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 评论表
CREATE TABLE comments (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content       TEXT NOT NULL,
  author_id     UUID REFERENCES users(id),
  post_id       UUID REFERENCES posts(id),
  parent_id     UUID REFERENCES comments(id),
  like_count    INTEGER DEFAULT 0,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 收藏表
CREATE TABLE favorites (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID REFERENCES users(id),
  post_id       UUID REFERENCES posts(id),
  project_id    UUID REFERENCES projects(id),
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, post_id, project_id)
);

-- 点赞表
CREATE TABLE likes (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID REFERENCES users(id),
  target_type   VARCHAR(20) NOT NULL, -- post/reply/comment/project
  target_id     UUID NOT NULL,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, target_type, target_id)
);
```

---

## 🔌 七、API 设计

### 核心 API 接口

```
# 认证
POST   /api/auth/register          # 注册
POST   /api/auth/login             # 登录
POST   /api/auth/logout            # 登出
POST   /api/auth/refresh           # 刷新 Token
GET    /api/auth/me                # 获取当前用户

# 用户
GET    /api/users/:id              # 获取用户信息
PUT    /api/users/:id              # 更新用户信息
GET    /api/users/:id/posts        # 用户发布的文章
GET    /api/users/:id/favorites    # 用户收藏

# 教程/文章
GET    /api/posts                  # 文章列表
GET    /api/posts/:slug            # 文章详情
POST   /api/posts                  # 创建文章
PUT    /api/posts/:id              # 更新文章
DELETE /api/posts/:id              # 删除文章
POST   /api/posts/:id/like         # 点赞
POST   /api/posts/:id/favorite     # 收藏

# 论坛
GET    /api/forum                  # 帖子列表
GET    /api/forum/:id              # 帖子详情
POST   /api/forum                  # 创建帖子
PUT    /api/forum/:id              # 更新帖子
DELETE /api/forum/:id              # 删除帖子
POST   /api/forum/:id/like         # 点赞

# 回复
GET    /api/forum/:id/replies      # 回复列表
POST   /api/forum/:id/replies      # 创建回复
DELETE /api/replies/:id            # 删除回复

# 项目
GET    /api/projects               # 项目列表
GET    /api/projects/:id           # 项目详情
POST   /api/projects               # 创建项目
PUT    /api/projects/:id           # 更新项目
DELETE /api/projects/:id           # 删除项目
POST   /api/projects/:id/like      # 点赞

# 评论
GET    /api/posts/:id/comments     # 评论列表
POST   /api/posts/:id/comments     # 创建评论
DELETE /api/comments/:id           # 删除评论

# 分类
GET    /api/categories             # 分类列表

# 搜索
GET    /api/search                 # 全局搜索
```

---

## 📱 八、响应式设计

### 断点设置

| 断点 | 宽度 | 适配设备 |
|------|------|----------|
| sm | 640px | 大手机 |
| md | 768px | 平板 |
| lg | 1024px | 小屏笔记本 |
| xl | 1280px | 桌面 |
| 2xl | 1536px | 大屏桌面 |

### 移动端适配要点

1. **导航栏**: 移动端折叠为汉堡菜单
2. **卡片布局**: 单列显示，桌面多列
3. **字体大小**: 移动端适当缩小
4. **触控优化**: 按钮最小 44px 点击区域
5. **图片**: 响应式加载，移动端加载小图

---

## 🔒 九、安全设计

### 认证安全
- JWT Token 有效期 2 小时
- Refresh Token 有效期 7 天
- 密码 bcrypt 加密存储
- 登录失败 5 次锁定 30 分钟

### 接口安全
- 所有写操作需要认证
- 管理员接口需要权限验证
- 接口限流：100 次/分钟/IP
- SQL 注入防护（Prisma ORM）
- XSS 防护（内容过滤）

### 数据安全
- 敏感数据脱敏
- 文件上传类型限制
- 图片压缩与 CDN 加速
- 定期数据库备份

---

## 📊 十、性能优化

### 前端优化
- 图片懒加载
- 代码分割（按路由）
- SSR/SSG 静态生成
- 浏览器缓存策略
- CDN 加速

### 后端优化
- Redis 缓存热点数据
- 数据库查询优化（索引）
- 分页查询（避免全表扫描）
- 异步任务队列（Bull）

### 目标性能指标
- 首屏加载 < 2 秒
- LCP < 2.5 秒
- FID < 100ms
- CLS < 0.1

---

## 📅 十一、开发里程碑

| 阶段 | 时间 | 交付物 |
|------|------|--------|
| 第 1 周 | D1-D7 | 设计稿定稿 + 技术选型 + 环境搭建 |
| 第 2 周 | D8-D14 | 用户系统 + 博客核心功能 |
| 第 3 周 | D15-D21 | 论坛功能 + 项目展示 |
| 第 4 周 | D22-D28 | 后台管理 + 测试优化 + 上线 |

---

## 📎 十二、附件

### 页面清单（共 15 个）

**前台页面 (10 个)**
1. 首页
2. 教程列表页
3. 教程详情页
4. 论坛列表页
5. 论坛详情页
6. 发帖页
7. 项目列表页
8. 项目详情页
9. 用户中心页
10. 登录/注册页

**后台页面 (5 个)**
1. 后台首页
2. 内容管理页
3. 用户管理页
4. 分类管理页
5. 系统设置页

---

*文档版本：v1.0*  
*最后更新：2026-03-29*
