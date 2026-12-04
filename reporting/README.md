# 恒峰资本研究报告格式 V1

状态：版式样稿已完成，尚未发布至官网。2026年12月5日。

## 交付文件

- `design/research-pdf/Hengfeng-Research-Sample-v1.pdf`：9页机构研究报告样稿。
- `design/research-pdf/Hengfeng-Research-Style-v1.pdf`：1页版式规范。
- `design/research-pdf/validation.json`：原文、分页、链接、字体及边界校验结果。

样稿使用官网文章《人民币升值、产业升级与权益市场的再定价》，保留原发布日期2026年11月9日、正文、重点标记及来源。这是版式制作，未更新研究数据；封面和页脚明确标记“版式样稿 V1”。

## 格式

A4竖版；封面、核心判断与目录、单栏研究正文、资料来源与重要说明。沿用官网标志和港口配图，以石墨灰、古铜色和暖白为主。正文10.5 pt、行距18 pt，左右边距22 mm。目录、PDF书签、原文和来源链接可点击，中文字体以子集嵌入。

`template.json`记录颜色、字号和品牌信息；`build_report.py`生成PDF，`verify_report.py`检查原文完整性、目标页码、字体嵌入和页面边界，同时输出预览图片。保留的原文快照为 `sample-article.html`。

本地生成顺序：

```powershell
python -X utf8 reporting/build_report.py
python -X utf8 reporting/verify_report.py
```

依赖：Python、ReportLab、BeautifulSoup、Pillow、PyMuPDF、pypdf；当前项目的`.tools/fonts/`内思源宋体及Cormorant Garamond，以及Windows微软雅黑字体。品牌标志和封面图使用现有`public/assets/`资源。预览PNG和内容核对中间文件可重复生成。

## 未完成

- 用户审阅后的正式版定稿。
- 全部文章批量导出，包括英文报告及图表版式校验。
- 官网页面直接下载入口、文件名和版本管理。
- 发布前检查研究内容的时效性和重要说明。

本次未修改官网页面和在线下载入口。
