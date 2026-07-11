# MPTECHSG — Gravitex AI Studio

> 全能型 AIGC 创作平台官网 + 产品工作室。
> Marketing site built with **Vue 3 + Vite + Vue Router**, bundled together with the **Gravitex AI Studio** product (React + Vite + Tailwind) served under `/app/`.

---

## 一、项目结构

```
mptechsg-website/
├── index.html                 # 官网 Vite 入口（SPA）
├── package.json               # Vue 3 + vue-router 依赖
├── vite.config.js
├── public/
│   └── app/                   # 已构建的 Gravitex AI 产品（静态托管于 /app/）
├── src/
│   ├── main.js                # 入口，注册全局指令
│   ├── App.vue                # 根组件（导航 + 路由出口 + 页脚）
│   ├── assets/css/style.css   # 全局样式
│   ├── router/index.js        # 路由 + 页面标题/描述
│   ├── directives/            # v-fade-up / v-count-up 自定义指令
│   ├── components/            # TheNavbar / TheFooter
│   └── views/                 # Home / About / Services / Contact
└── seart-clonde_副本/          # Gravitex AI 产品源码（React），构建后输出到 public/app
```

官网（营销站）与产品（创作工作室）合并为**同一次部署**：官网负责品牌与转化，用户点击 **Get Started / Launch Studio** 后进入 `/app/` 直接开始创作。

---

## 二、快速开始

### 运行官网
```bash
npm install
npm run dev        # 开发服务器（默认 http://localhost:5173）
npm run build      # 生产构建
npm run preview    # 预览构建产物
```

### 重新构建并嵌入产品
产品源码位于 `seart-clonde_副本/`，需要以 `/app/` 作为基础路径构建，再复制到官网的 `public/app/`：

```bash
cd seart-clonde_副本
npm install
npx vite build --base=/app/
cd ..
rm -rf public/app && cp -R "seart-clonde_副本/dist" public/app
```

之后访问：
- 官网首页：`/`
- 产品工作室：`/app/`

---

## 三、产品功能（Gravitex AI Studio）

Gravitex AI 是一款**多模态一体化 AIGC 创作工作室**，在浏览器中即可完成从灵感到成品的全流程创作。左侧导航在以下模块间无缝切换：

### 1. 🎨 AI 图像生成（Image）
- **300K+ 社区模型**：Flux Dev/Schnell、SDXL Base、Juggernaut XL、Nano Banana Pro、DreamShaper XL、Anything V5 等，按写实 / 动漫 / 插画 / SDXL / Flux 分类。
- **LoRA 组合**：风格、角色、修复类 LoRA 叠加，含触发词管理。
- **文生图 & 图生图**：参考图 + 重绘强度（denoise strength）。
- **高级参数**：采样器（DPM++ 2M Karras 等）、步数、CFG Scale、随机种子（可锁定）、VAE、Clip Skip。
- **画质增强**：超分放大（2x/4x）、面部修复。
- **批量生成**：数量、宽高比、画质档位。

### 2. 🎬 AI 视频生成（Video）
- 模型：**Gravitex Ultra / Depth / Lite**、Wan AI、Kling、Vidu。
- 文生视频 & 图生视频（首帧 / 尾帧控制）。
- 时长 3s / 5s / 10s，分辨率 720p / 1080p / **4K**，标准 / 品质双模式。
- 按「算力」计费，结果支持下载与分享。

### 3. ✨ AI 应用（Apps）
一键式创意工具集（12+）：AI 换脸、AI 滤镜、背景移除、图像增强、线稿上色、图片扩展（outpainting）、AI 美妆、风格迁移、智能擦除、真人转动漫、老照片修复、ComfyUI 工作流。

### 4. 🤖 智能体（Agent）
创作副驾驶：生成与优化提示词、推荐模型与参数、解答 AI 绘画问题，支持「通用 / 图像视频 / 特效」多场景对话。

### 5. 🎭 AI 角色（Characters）
与动漫、游戏、影视、原创、虚拟偶像等角色对话与角色扮演，支持点赞、搜索、发布自定义角色，构建生成之上的**社交层**。

### 6. 🎵 AI 音频（Audio）
- 模型：MusicGen（音乐）、Voice Clone（声音克隆）、Sound FX（音效）、Text-to-Speech（文字转语音）。
- 8+ 音乐风格（流行 / 古典 / 电子 / 摇滚 / 爵士 / Lo-Fi / 氛围 / 嘻哈），多时长选择，波形播放。

### 7. 🧰 平台与工具（More）
画板 Canvas、ComfyUI 可视化工作流、**LoRA 训练**、模型广场、社区中心、创作教程、每日挑战、帮助中心，以及移动 App。

### 商业化基础设施
- **算力（Credits）体系**：免费每日额度 + 付费额度池，按模态差异化定价。
- **会员体系**：免费 / Pro / Enterprise 三档订阅（详见官网 Pricing）。
- **商业授权、私有部署、企业 SSO、专属 API 基础设施**。

---

## 四、商业化与 IPO 故事

> 以下为面向投资人 / 战略叙事的商业化路线图（Roadmap-to-IPO），用于路演与融资沟通。

### 定位
**"每个人的 AI 创作工作室"** —— 把原本分散在数十个工具（Midjourney、Runway、Suno、ElevenLabs、Civitai、character.ai……）中的能力，聚合进一个浏览器即开即用的一体化平台，服务从个人创作者到品牌营销团队的全谱系用户。

### 商业模式（Revenue Engine）
1. **Freemium 订阅**：免费引流（每日算力）→ Pro 月费转化 → Enterprise 年费。
2. **算力增值（Usage-based）**：超额算力包、4K / 品质模式、优先队列等按量付费，形成随使用量自然增长的第二收入曲线。
3. **商业授权与私有部署**：企业商用许可、私有模型训练、专属基础设施与 SSO。
4. **创作者经济（Marketplace take-rate）**：模型 / LoRA / 角色 / 工作流交易分成，形成网络效应与内容飞轮。
5. **API / 平台化**：面向开发者的生成 API，按调用计费。

### 关键指标（North-Star & Unit Economics）
- 北极星指标：**月活创作者数 × 人均月创作量**。
- 增长指标：注册→付费转化率、Net Revenue Retention（NRR）、算力毛利率。
- 护城河：300K+ 模型生态 + 社区内容 + 多模态一站式体验带来的高留存与低替代性。

### 分阶段路线图
| 阶段 | 目标 | 里程碑 |
|------|------|--------|
| **Phase 1 — PMF（0→1）** | 打磨图像/视频核心体验，建立免费漏斗 | 100 万注册创作者、日活留存曲线企稳 |
| **Phase 2 — 规模化变现** | 上线订阅 + 算力增值 + 商业授权 | ARR 破千万美元、付费转化率双位数 |
| **Phase 3 — 平台与生态** | 开放 Marketplace、LoRA 训练、开发者 API | 创作者分成 GMV 显著、NRR > 120% |
| **Phase 4 — 企业化** | Enterprise SSO / 私有部署 / 合规（SOC 2、GDPR） | 标杆企业客户、可预测的合同收入 |
| **Phase 5 — Pre-IPO / IPO** | 收入多元、毛利健康、治理合规 | 递交招股书、完成公开发行 |

### 融资与资本路径
- **种子 / A 轮**：验证 PMF、扩充多模态模型能力。
- **B / C 轮**：规模化增长、国际化、生态与算力基础设施投入。
- **Pre-IPO**：健全财务与合规体系（审计、内控、数据安全认证）。
- **IPO**：以「多模态 AIGC 创作平台 + 创作者生态」的规模化收入与网络效应作为公开市场故事的核心，面向全球资本市场发行上市。

### 上市叙事一句话
> **"AIGC 时代的 Adobe + App Store：一个平台，聚合全模态创作能力与全球创作者生态。"**

---

## 五、技术栈

**官网**：Vue 3（`<script setup>`）、Vue Router 4、Vite 6、原生 CSS 变量、IntersectionObserver 动画指令。

**产品**：React 19、Vite 8、Tailwind CSS 4、lucide-react 图标。

> 注：产品当前为交互式前端演示（Demo），生成结果为占位素材，接入真实推理服务后即可投入生产。
