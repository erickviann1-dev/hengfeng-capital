# 素材记录

## 用户提供的两张摄影作品 · 首页改版

- `public/assets/city-dusk.webp`：用户提供的城市暮色照片，缩放至 2560 px 宽并转换为 WebP，约 234 KB。用于首页“关于恒峰资本”的大幅摄影区域，不表示实际办公地点。
- `public/assets/deer-study.webp`：用户提供的黑白鹿群照片，保留原尺寸并转换为 WebP，约 596 KB。用于首页核心理念背景，桌面展示两只鹿，手机按主鹿位置裁切。

两张原照片保留在工作目录。网站通过 CSS 设置显示范围、渐层和文字布局，没有生成替代图像或重绘摄影主体。图片均懒加载，并移除导出文件的拍摄元数据。

## 原始 Logo

来源：用户提供的 `logo/` 文件夹。

- `public/assets/logo-mark.png`：原件 `微信图片_20261019134528_11_2.png`，网站实际使用的山峰图形。
- `public/assets/logo-horizontal.png`：原件 `微信图片_20261019134528_9_2.png`，横版原件保留。
- `public/assets/logo-full.png`：原件 `微信图片_20261019134530_13_2.png`，完整原件保留。

以上为文件直接复制，没有对图形做 AI 生成、矢量追踪、修形或像素改写。

## 山峦品牌意象

工具：内置 imagegen；用途为网站背景与品牌意象，非真实办公地点或资产业绩佐证。

原始生成图片 `public/assets/mountains.png`；网页优化文件 `public/assets/mountains.webp`。优化仅为格式转换与压缩。

最终提示词：

> Use case: photorealistic-natural. Asset type: ultra-wide website landscape hero photograph for Hengfeng Capital, sophisticated institutional investment research firm. Primary request: an atmospheric fine art photograph of distant monumental alpine mountain ranges at blue hour, layered jagged rocky ridgelines receding into mist. Wide 2.4:1 panoramic composition, mountain peaks concentrated in lower 60 percent, deep empty navy sky in upper 40 percent for overlaid website typography. A tall main peak slightly to the right of center and layered ridges to left. Lighting: last muted champagne glints on a few ridge edges, cool slate and warm grey rock, dark deep navy foreground, delicate atmospheric haze. Restrained, timeless, quiet, cinematic editorial large-format landscape photography with authentic natural texture. No text, no logo, no chart, no buildings, no people, no stars, no exaggerated orange sun or vivid purple. This is an illustrative brand landscape, not a specific office or location. Deliver a beautiful polished wide bitmap photograph.

## 字体

Google Fonts 提供的 Noto Serif SC 和 Cormorant Garamond。下载通用字体后在本机生成 WOFF2 子集，未发送源文件或页面文字至字体服务。字体与 SIL OFL 授权位于 `public/assets/fonts/`。网页运行时无外部字体请求。
