# 🏎️ @pmndrs/racing-game

![img](thumbnail.webp)

一个基于 React 和 Three.js 的开源 3D 赛车游戏，展示了 React 在游戏开发中的可行性。

🎮 **在线演示**: https://racing.pmnd.rs/

---

## ✨ 特性

- 🏁 **真实的赛车物理** - 使用 Cannon.js 物理引擎
- 🎨 **精美的 3D 图形** - 基于 Three.js 和 React Three Fiber
- 🎵 **沉浸式音效** - 引擎声、刹车声、碰撞声等
- 🎮 **流畅的操控体验** - 支持键盘和多种控制方式
- 🏆 **排行榜系统** - 记录最佳成绩
- 🎨 **车辆自定义** - 可选择不同颜色
- 📷 **多视角切换** - 支持多种摄像机视角
- 🌊 **动态环境** - 包含水面、火车等动态元素

---

## 🚀 快速开始

### 环境要求

- Node.js >= 14
- npm 或 yarn

### 安装

```bash
# 克隆项目
git clone https://github.com/pmndrs/racing-game.git
cd racing-game

# 安装依赖
npm install
# 或
yarn install
```

### 运行

```bash
# 开发模式
npm run dev
# 或
yarn dev
```

访问 http://localhost:3000 开始游戏！

### 构建

```bash
# 生产构建
npm run build
# 或
yarn build
```

---

## 🎮 游戏控制

| 按键      | 功能             |
| --------- | ---------------- |
| `W` / `↑` | 加速             |
| `S` / `↓` | 刹车/倒车        |
| `A` / `←` | 左转             |
| `D` / `→` | 右转             |
| `空格`    | 手刹             |
| `H`       | 鸣笛             |
| `B`       | 加速冲刺 (Boost) |
| `C`       | 切换摄像机视角   |
| `R`       | 重置车辆位置     |

---

## 🏗️ 项目结构

```
racing-game/
├── assets/              # Blender 源文件
│   ├── chassis.blend    # 车身模型
│   ├── track.blend      # 赛道模型
│   └── wheel.blend      # 车轮模型
├── public/              # 静态资源
│   ├── images/          # 图片资源
│   ├── models/          # 3D 模型文件 (GLB)
│   ├── sounds/          # 音效文件
│   └── textures/        # 纹理贴图
├── src/                 # 源代码
│   ├── controls/        # 控制逻辑
│   │   ├── HideMouse.ts # 隐藏鼠标
│   │   ├── Keyboard.ts  # 键盘输入
│   │   └── index.tsx    # 控制组件
│   ├── effects/         # 特效系统
│   │   ├── audio/       # 音频效果
│   │   ├── Boost.tsx    # 加速特效
│   │   ├── Cameras.tsx  # 摄像机系统
│   │   ├── Dust.tsx     # 尘土效果
│   │   └── Skid.tsx     # 轮胎痕迹
│   ├── models/          # 3D 模型组件
│   │   ├── track/       # 赛道相关
│   │   │   ├── Heightmap.tsx  # 高度图
│   │   │   ├── Track.tsx      # 赛道组件
│   │   │   └── Train.tsx      # 火车组件
│   │   └── vehicle/     # 车辆相关
│   │       ├── Chassis.tsx    # 车身
│   │       ├── Vehicle.tsx    # 整车逻辑
│   │       └── Wheel.tsx      # 车轮
│   ├── ui/              # 用户界面
│   │   ├── Speed/       # 速度表
│   │   ├── Auth.tsx     # 认证组件
│   │   ├── Checkpoint.tsx # 检查点
│   │   ├── Clock.tsx    # 计时器
│   │   ├── Finished.tsx # 完成界面
│   │   ├── Help.tsx     # 帮助界面
│   │   ├── Intro.tsx    # 开始界面
│   │   ├── LeaderBoard.tsx # 排行榜
│   │   └── Minimap.tsx  # 小地图
│   ├── App.tsx          # 主应用组件
│   ├── main.tsx         # 入口文件
│   ├── store.ts         # 状态管理
│   └── styles.css       # 全局样式
├── package.json         # 项目配置
├── tsconfig.json        # TypeScript 配置
├── vite.config.js       # Vite 配置
└── README.md            # 项目说明
```

---

## 🛠️ 技术栈

- **[React 18](https://react.dev/)** - UI 框架
- **[TypeScript](https://www.typescriptlang.org/)** - 类型安全
- **[Vite](https://vitejs.dev/)** - 构建工具
- **[Three.js](https://threejs.org/)** - 3D 渲染引擎
- **[React Three Fiber](https://docs.pmnd.rs/react-three-fiber)** - React 的 Three.js 包装器
- **[React Three Cannon](https://github.com/pmndrs/use-cannon)** - 物理引擎
- **[Zustand](https://github.com/pmndrs/zustand)** - 状态管理
- **[Leva](https://github.com/pmndrs/leva)** - GUI 控制面板
- **[Supabase](https://supabase.io/)** - 后端服务（排行榜）

---

## 🤝 贡献指南

这个项目是 100% 开源和社区驱动的，使用 CC0 许可证。欢迎所有人参与贡献！

### 如何贡献

1. Fork 本仓库
2. 创建你的功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开一个 Pull Request

### 提交规范

- 使用清晰的提交信息
- 确保代码通过 ESLint 检查
- 更新相关文档

详细贡献指南请查看 [CONTRIBUTING.md](/CONTRIBUTING.md)

---

## 📝 开发计划

- [ ] 添加更多赛道
- [ ] 多人联机模式
- [ ] 更多车辆选择
- [ ] 天气系统
- [ ] 生涯模式
- [ ] 车辆升级系统

---

## 🐛 问题反馈

如果你发现了 bug 或有新功能建议，欢迎通过以下方式反馈：

- [GitHub Issues](https://github.com/pmndrs/racing-game/issues)
- [Discord 频道](https://discord.gg/dQW7fDmaAG)

---

## 📄 许可证

本项目采用 [MIT 许可证](LICENSE.md)

所有资源文件均为 CC0 许可证

---

## 🙏 致谢

感谢所有为这个项目做出贡献的开发者！

特别感谢：

- [Poimandres](https://github.com/pmndrs) 社区
- 所有提交 PR 和 Issue 的贡献者

---

## 🔗 相关链接

- [React Three Fiber 文档](https://docs.pmnd.rs/react-three-fiber)
- [React Three Drei 文档](https://docs.pmnd.rs/drei)
- [Cannon.js 文档](https://pmndrs.github.io/cannon-es/)
- [Three.js 文档](https://threejs.org/docs/)

---

<div align="center">

**用 ❤️ 和 React 构建**

[⭐ 给我们 Star](https://github.com/pmndrs/racing-game) · [🐛 报告问题](https://github.com/pmndrs/racing-game/issues) · [💬 加入讨论](https://discord.gg/dQW7fDmaAG)

</div>
