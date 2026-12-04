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

构建产物位于 `dist/`，可部署至支持目录索引的静态托管服务。开发服务器使用 Vite 的回退路由，正式构建为每个语言和页面生成独立目录。`SITE_ORIGIN` 可覆盖正式域名，默认使用保留的原项目预览域名。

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
- `src/investment-directory.css`：首页纯排版投资策略目录，不含重复照片。
- `src/institutional-refinement.css`：统一机构版式与滚动导航。
- `design/INSTITUTIONAL-REFINEMENT.md`：黑石官网参考范围与本轮视觉决策。
- `src/home-editorial.css`：首页两处摄影模块的局部样式。
- `src/InstitutionalPages.jsx` 与 `src/institutional.css`：机构内页与站内研究目录。
- `src/editorial-layout.css`：研究页单栏阅读规范；机构页网格在 `src/institutional.css`。
- `src/ResearchArticle.jsx`、`src/researchContent.js`、`src/research-articles.css`：独立研究内容页、双语文案与样式。
- `design/CONTENT-SOURCES.md`：旧站内容来源、迁移边界及域名记录。
- `scripts/build.mjs`：构建、HTML 预渲染与基础 SEO 元数据。

## 素材与真实性

Logo 山峰直接使用用户提供的 `微信图片_20261019134528_11_2.png`，原始像素不变，仅通过 CSS 按比例显示并遮去画布留白。导航采用原始山峰图形加可访问文字组合；横版和完整 Logo 原件也保留在 `public/assets/`。当前目录未发现 SVG，收到正式 SVG 后可直接替换图像源，无需重新绘制图形。

山峦图由内置 imagegen 生成，为品牌意象，不代表真实办公位置。最终网页使用约 75 KB 的 WebP。生成提示词见 `design/ASSETS.md`。

中文标题使用思源宋体 Noto Serif SC，英文展示文字使用 Cormorant Garamond；正文使用系统无衬线字体。字体均存放在本地，附 SIL OFL 许可证。字体子集在本机处理，网站不依赖外部字体请求。修改文案后，新增字符如不在字体子集中会由系统宋体回退；可使用 `.tools/fonts/` 缓存的完整字体运行本地优化脚本扩充字集。素材准备和浏览器验收脚本使用本次工作环境的工具路径，网站运行与构建不依赖这些辅助脚本。

## 域名上线状态

用户已选择使用 `ewalpha.cn`，并授权公众访问。原部署已切换为 public；`ewalpha.cn` 与 `www.ewalpha.cn` 的接入配置已创建，DNS 和 HTTPS 验证尚未完成。

`npm.cmd run build` 继续构建设计预览（禁止索引）。`npm.cmd run build:public` 构建 `https://ewalpha.cn` 版本，生成中英文 canonical、sitemap.xml、允许索引的 robots.txt，以及旧研究路径的站内跳转。`SITE_ORIGIN` 可覆盖域名。

2026-10-19 最新恢复检查：当前 Sites 连接对原 project_id 返回 project_not_found，原项目仍不可访问，主目录保留原项目 ID。已在独立目录 `../hengfeng-capital-review-20261019` 创建公众审阅站 https://hengfeng-capital-review.aurorahero9.chatgpt.site ，使用单独的项目 ID。尚未修改阿里云 DNS。应恢复原账号/工作空间的 Sites 访问权限后，再同步源码并发布公开版本，核验 DNS 和 HTTPS。详细记录与解析清单位于上级目录 `ewalpha-domain-setup.md`，旧解析备份位于 `ewalpha-dns-before-20261019.json`。

未新增基金规模、收益、历史业绩、团队履历、监管牌照或未经确认的联系方式。

## 验收

已完成正式构建。浏览器验证了十六个中英文路由在 1440、768、390、320 像素屏宽下的横向布局、图片加载、语言导航及主要交互；未发现运行时、资源或 hydration 错误。截图及详细结果保存在 `design/`。


## 联系表单

联系页只向访客收集姓名、邮箱和联系事项，展示北京、香港、纽约三个城市名称，不公开机构邮箱、电话或街道地址。提交会在后端保存成功后才显示成功提示。

当前本地预览使用 `server/local-contact.js`，记录保存于 `.local-data/contact-submissions.jsonl`，该目录被排除在 Git 和交付压缩包之外。在线审阅站位于相邻目录 `../hengfeng-capital-review-20261019`，已升级为 Vinext 服务器并使用 Sites D1 的 `contact_requests` 表。可通过当前站点的 Sites 数据库工具查看提交记录；公开网站不提供记录查询接口。

在线服务器源码、数据库 schema 与迁移均保留在审阅站目录。主目录继续保留原项目 ID，不应将静态构建直接覆盖审阅站的服务器部署。表单单元与浏览器验证见 `server/contact-handler.test.mjs`、`scripts/qa-contact.mjs` 和 `design/contact-verification.json`。
