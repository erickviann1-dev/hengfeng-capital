# 恒峰资本 · HENGFENG CAPITAL

五个核心页面、完整中英文版本的机构网站。React 19 + Vite，组件化原生 CSS；构建时预渲染十六个 HTML 页面，支持直接打开内页与搜索引擎读取正文。

## 查看与运行

```powershell
npm.cmd install
npm.cmd run dev
```

正式构建及本地验收：

```powershell
npm.cmd run build
npm.cmd run preview
```

构建产物位于 `dist/`，可部署至支持目录索引的静态托管服务。开发服务器使用 Vite 的回退路由，正式构建为每个语言和页面生成独立目录。`SITE_ORIGIN` 可覆盖正式域名，默认使用当前私密预览域名。

## 页面

| 页面 | 中文 | English |
|---|---|---|
| 首页 | `/zh/` | `/en/` |
| 关于我们 | `/zh/about/` | `/en/about/` |
| 投资策略 | `/zh/strategies/` | `/en/strategies/` |
| 投资理念 | `/zh/philosophy/` | `/en/philosophy/` |
| 联系我们 | `/zh/contact/` | `/en/contact/` |
| 宏观与汇率研究 | `/zh/research/global-macro/` | `/en/research/global-macro/` |
| 量化权益研究 | `/zh/research/quantitative-equity/` | `/en/research/quantitative-equity/` |
| 美元流动性研究 | `/zh/research/dollar-liquidity/` | `/en/research/dollar-liquidity/` |

`/` 默认为中文首页。语言切换保留当前栏目。网站包含移动菜单、策略锚点、面包屑、回到顶部、法律与隐私说明对话框、跳过导航链接和 reduced motion 支持。

## 交付文件

- `design/home-desktop.png`：首页桌面完整设计图。
- `design/home-mobile.png`：首页移动完整设计图。
- `design/*-desktop.png`：核心内页及三个研究内页设计图。
- `design/home-*-hero.png`：首屏单独预览。
- `design/SPECIFICATIONS.md`：颜色、字体、布局、组件与素材规范。
- `design/verification.json`：浏览器验收结果。
- `src/App.jsx`：共享导航、页脚、双语页面与交互。
- `src/content.js`：双语栏目、研究框架及 SEO 描述。
- `src/styles.css`：视觉系统与响应式样式。
- `src/institutional-refinement.css`：统一机构版式、滚动导航和首页策略预览。
- `design/INSTITUTIONAL-REFINEMENT.md`：黑石官网参考范围与本轮视觉决策。
- `src/home-editorial.css`：首页两处摄影模块的局部样式。
- `src/InstitutionalPages.jsx` 与 `src/institutional.css`：机构内页与站内研究目录。
- `src/ResearchArticle.jsx`、`src/researchContent.js`、`src/research-articles.css`：独立研究内容页、双语文案与样式。
- `design/CONTENT-SOURCES.md`：旧站内容来源、迁移边界及域名记录。
- `scripts/build.mjs`：构建、HTML 预渲染与基础 SEO 元数据。

## 素材与真实性

Logo 山峰直接使用用户提供的 `微信图片_20261019134528_11_2.png`，原始像素不变，仅通过 CSS 按比例显示并遮去画布留白。导航采用原始山峰图形加可访问文字组合；横版和完整 Logo 原件也保留在 `public/assets/`。当前目录未发现 SVG，收到正式 SVG 后可直接替换图像源，无需重新绘制图形。

山峦图由内置 imagegen 生成，为品牌意象，不代表真实办公位置。最终网页使用约 75 KB 的 WebP。生成提示词见 `design/ASSETS.md`。

中文标题使用思源宋体 Noto Serif SC，英文展示文字使用 Cormorant Garamond；正文使用系统无衬线字体。字体均存放在本地，附 SIL OFL 许可证。字体子集在本机处理，网站不依赖外部字体请求。修改文案后，新增字符如不在字体子集中会由系统宋体回退；可重新下载完整字体并运行本地字体优化脚本扩充字集。素材准备和浏览器验收脚本使用本次工作环境的工具路径，网站运行与构建不依赖这些辅助脚本。

## 预览状态与正式公开前事项

当前为私密设计预览，HTML 与 robots.txt 均禁止搜索收录。每页已设置独立标题、描述、canonical、语言替代链接及 Open Graph 元数据。

正式公开前需由公司确认：法律实体与中文全称、可披露业务与策略、团队及资质信息、邮箱和办公地址、法律与隐私文本，以及适用的备案信息。现有相关文案均为设计占位或明确待确认状态，未展示基金规模、收益、历史业绩、团队履历或监管牌照。

完成以上内容确认并切换正式域名后，再调整 `index.html` 的 robots 元标签及 `scripts/build.mjs` 中的 robots 输出并提供正式 sitemap。不要将本版本的占位内容作为已核实的公司事实发布。

## 验收

已完成正式构建。浏览器验证了十六个中英文路由在 1440、768、390、320 像素屏宽下的横向布局、图片加载、语言导航及主要交互；未发现运行时、资源或 hydration 错误。截图及详细结果保存在 `design/`。
