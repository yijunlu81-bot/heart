## 1. 架构设计

```mermaid
flowchart TD
    A["前端 React SPA"] --> B["爱心动画组件"]
    A --> C["粒子背景组件"]
    A --> D["入口引导组件"]
    B --> E["心形曲线计算"]
    B --> F["卡片渲染与动画"]
```

纯前端项目，无需后端服务。用户打开链接即可直接在浏览器中体验。

## 2. 技术说明

- 前端：React@18 + tailwindcss@3 + vite
- 初始化工具：vite-init
- 后端：无
- 数据库：无
- 动画：CSS transitions + requestAnimationFrame
- 部署：静态页面，可部署到 Vercel / Netlify / GitHub Pages

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 爱心动画主页面（唯一页面） |

## 4. 核心算法

### 4.1 心形曲线参数方程

```
x(t) = 16 * sin³(t)
y(t) = 13*cos(t) - 5*cos(2t) - 2*cos(3t) - cos(4t)
```

t 从 0 到 2π，取 100 个等分点，乘以缩放因子并平移到屏幕中心。

### 4.2 动画时序

1. 心形曲线：100个卡片，每个间隔 50ms 依次出现
2. 随机填充：200个卡片，每个间隔 20ms 依次出现
3. 收尾动画：所有卡片同时执行缩小+旋转+淡出，持续 800ms

## 5. 组件结构

```
src/
├── pages/
│   └── HeartPage.tsx          # 主页面，管理动画状态
├── components/
│   ├── EntryScreen.tsx        # 入口引导界面
│   ├── HeartCard.tsx          # 单个暖心文字卡片
│   ├── HeartAnimation.tsx     # 爱心动画容器
│   └── ParticleBackground.tsx # 粒子背景效果
├── utils/
│   └── heartCurve.ts          # 心形曲线计算工具
├── App.tsx
└── main.tsx
```
