# 像素酒馆 · MBTI 冒险者转职测试

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-F4B41B?style=flat-square)](https://xunmengwinter.github.io/mbti-rpg-test/)
[![Bilibili 教程](https://img.shields.io/badge/Bilibili-视频实战演示-FB7299?style=flat-square)](https://www.bilibili.com/video/BV1KT1LzXEfq/)
[![License: MIT](https://img.shields.io/badge/License-MIT-7B5EA7?style=flat-square)](./LICENSE)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square)](https://vite.dev/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square)](https://www.typescriptlang.org/)

一款复古 **16-bit 像素 RPG 职业卡风格** 的中文 MBTI 性格测试 Web App，纯前端零后端部署，支持一键导出 3:4 高清小红书 / 朋友圈像素职业卡海报。

> 本项目为 B 站实战教程视频的完整演示案例，使用 **Antigravity + Gemini Neon** 从空目录出发，通过 `/plan` 与 `/grill-me` 需求对齐、自动编码、内置浏览器端到端验测并一键部署上线。

- **在线体验**：https://xunmengwinter.github.io/mbti-rpg-test/
- **分享结果页示例**：https://xunmengwinter.github.io/mbti-rpg-test/?r=INTJ-26-31-78-72&n=%E5%B0%8F%E5%86%B0
- **B 站实战视频**：[【Antigravity 零基础入门指南｜功能介绍、浏览器操控、斜杠命令实战演示】](https://www.bilibili.com/video/BV1KT1LzXEfq/)

---

## 核心特性

- **28 道生活化 RPG 情景轻测评**：严格平衡覆盖 E/I、S/N、T/F、J/P 四维（每维 7 题，左右极性交替），五档倾向选择，约 2 分钟即可完成。
- **16 套原创 16×16 像素职业立绘**：将 16 型人格包装为 4 大阵营（秘法议会 NT / 梦境圣殿 NF / 铁壁骑士团 SJ / 狂风游侠会 SP）的像素冒险者，页面与导出海报均逐像素锐利呈现。
- **完整社交职业卡报告**：包含人设标签、嘴替金句、四维 RPG 属性条、天赋 BUFF / 隐藏雷区 DEBUFF、恋爱副本表现、职场打怪指南，以及带迷你像素立绘的最佳队友 CP 与相爱相杀宿敌。
- **3:4 高清像素职业卡海报导出（1080×1440 PNG）**：纯 HTML5 2D Canvas 直绘（不依赖易失真的 DOM 截图库），兼容桌面端一键下载与移动端/微信内长按保存，支持印上选填的「冒险者代号」。
- **零后端分享与本地缓存**：结果编码在 URL Query 参数中一键分享，答题进度与上次结果自动暂存至本地 `localStorage`。
- **8-bit 复古合成音效**：基于原生 Web Audio API 实时合成按键、开测、转职升级与快门音效，零外部音频依赖，支持一键静音。

---

## 技术栈

- **框架**：React 19 + TypeScript 5 + Vite 6
- **样式**：Tailwind CSS v4 + 自定义 16-bit 像素卷轴样式系统
- **测试**：Vitest
- **部署**：GitHub Pages（静态托管）

---

## 目录结构

```text
src/
├── components/         # 首页、答题页、转职动画、结果页、海报弹窗、像素立绘与图标
├── data/               # 28 道情景题库、16 型职业档案、16×16 像素立绘矩阵
├── engine/             # 四维计分引擎、分享链接编解码、8-bit 音效合成、Canvas 海报绘制
│   └── __tests__/      # Vitest 单元测试
├── styles/             # 复古像素边框、卷轴纹理与动效样式
└── types/              # MBTI 领域 TypeScript 类型定义
```

---

## 本地开发与构建

```bash
# 安装依赖
npm install

# 启动本地开发服务器
npm run dev

# 运行单元测试
npm test

# 类型检查与生产构建
npm run build
```

部署到 GitHub Pages 子路径时，可通过 `VITE_BASE_PATH` 指定基础路径：

```bash
VITE_BASE_PATH=/mbti-rpg-test/ npm run build
```

---

## 开源协议

本项目基于 [MIT License](./LICENSE) 开源，欢迎 Star、Fork 与 PR。
