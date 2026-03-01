# 觉悟之路 (Path to Enlightenment)

“觉悟之路”是一个致力于传播佛教智慧、辅助冥想练习并利用 AI 技术解析佛学经典的现代化 Web 应用。它旨在为用户提供一个平静、充满智慧的数字空间。

## 核心功能

- **每日智慧 (Daily Wisdom)**：首页每日随机推送佛学名言，为您的每一天带来启发。
- **冥想计时器 (Meditation Timer)**：内置可调节时长的冥想计时器，支持多种环境音（如溪流、白噪音）和圆寂钟声。
- **教义摘要器 (Doctrine Summarizer)**：利用 Google Genkit (Gemini AI) 技术，支持将复杂的佛经文本快速总结为简明扼要的摘要（支持中英双语）。
- **佛教词典 (Buddhist Dictionary)**：提供核心佛教术语（如涅槃、因果、无我等）的详尽解释和搜索功能。
- **佛学人物 (Buddhist Figures)**：深入介绍佛教中重要人物（如释迦牟尼佛、观音菩萨等）的事迹、教诲及其庄严法相。

## 技术栈

- **前端框架**：[Next.js 15 (App Router)](https://nextjs.org/)
- **UI 组件库**：[Shadcn UI](https://ui.shadcn.com/) & [Tailwind CSS](https://tailwindcss.com/)
- **人工智能**：[Google Genkit](https://github.com/firebase/genkit) (使用 Gemini 2.5 Flash 模型)
- **音频处理**：[Tone.js](https://tonejs.github.io/) (用于冥想音频合成)
- **图标库**：[Lucide React](https://lucide.dev/)
- **字体优化**：Next.js Google Fonts (`Belleza` 用于标题, `Literata` 用于正文)

## 项目结构

- `src/app/`：应用页面路由和布局。
- `src/ai/`：Genkit AI Flow 定义。
- `src/components/`：可复用的 UI 组件（包括 Shadcn 基础组件）。
- `src/lib/`：静态数据（语录、词典、人物事迹、图片占位符）及工具函数。
- `src/hooks/`：自定义 React Hooks。

## 开始使用

### 环境要求

- Node.js 18+
- 一个 Google AI API Key (用于教义摘要功能)

### 安装步骤

1. 克隆或下载项目。
2. 在根目录运行安装命令：
   ```bash
   npm install
   ```
3. 创建 `.env` 文件并添加您的 API Key：
   ```env
   GOOGLE_GENAI_API_KEY=您的_API_KEY
   ```
4. 启动开发服务器：
   ```bash
   npm run dev
   ```
5. 访问 `http://localhost:9002` 即可预览应用。

---

愿此平台能为您带来片刻的宁静与内心的觉悟。