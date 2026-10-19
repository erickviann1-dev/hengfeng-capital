# 内容迁移记录 · 2026-10-19

## 来源

用户确认 `C:/Users/魏来/Desktop/山顶资本/` 中的原网站为本人网站，并要求将适合的内容迁入恒峰资本网站，采用简洁的私募机构表达。

| 迁入内容 | 原始来源 | 新站位置 |
|---|---|---|
| 中美利率、汇率与政策分歧的研究方向 | `portfolio-hub/research-desk/research-desk.js`；`https://ewalpha.cn/usdcny-tracker/` | 宏观与汇率研究独立内页，策略及理念页入口 |
| 量化权益、市场状态、信号与持有期研究 | 同上；`https://ewalpha.cn/bean-model/` | 量化权益研究独立内页，首页、策略及理念页入口 |
| 美元流动性与人民币资产工作论文 | `portfolio-hub/index.html` 与 Research Desk 论文条目；`https://ssrn.com/abstract=6645380` | 美元流动性与人民币资产站内摘要页，文末保留原论文署名和来源 |
| 研究验证、执行成本、风险约束的研究原则 | Research Desk 的 `work.*`、`desk.*` 文案 | 关于我们、投资策略、投资理念 |

原站主页、USD/CNY 和 Bean Model 三个网址在 2026-10-19 检查时均返回 HTTP 200。SSRN 链接为原站已有引用，本次请求遭 SSRN 的自动访问挑战，未据此声称论文已通过同行评审或验证其结论。

## 编辑边界

迁移的是研究方向与研究原则，重新编辑为三个中英文站内内容页。宏观和量化入口均留在恒峰资本网站，不再跳转 ewalpha.cn，不嵌入个人站仪表盘。流动性页面为工作论文摘要，文末保留 Erick Wei 署名及 SSRN 原文引用；没有新增公司任职、团队身份、牌照、办公地点、资产规模、基金收益或投资业绩。

原站中的历史回测、胜率、平均回报、账户模拟及样本规模均未迁入机构官网。没有迁入实时行情、模型参数、技术教程、数据获取说明或交易细节。

原站个人学历和大学邮箱未自动改成基金团队履历或官方联系方式。用户明确要求暂不迁移联系方式，researchEmail 保持 null。正文中的设计占位说明及教程式流程已移除，真实性与适用的法律边界留在内部记录及法律说明中。

## 已找到的域名

**ewalpha.cn**

- 原配置：`C:/Users/魏来/Desktop/山顶资本/portfolio-hub/CNAME`。
- 部署记录：`portfolio-hub/CHANGELOG.md` 的 `domain-v1 / 2026-06-06` 条目。
- 当前 NS：`dns11.hichina.com`、`dns12.hichina.com`（阿里云域名解析）。
- 主域名当前 A 记录：GitHub Pages 的四个 `185.199.108–111.153` 地址。
- `www.ewalpha.cn` 当前 CNAME：`erickviann1-dev.github.io`。
- `https://ewalpha.cn/` 检查时返回 HTTP 200，标题为个人研究网站。

本次只查找和核实域名，没有修改 DNS、迁移托管、绑定新站或更改域名续费设置。域名购买订单、注册账户与到期日未从这些部署文件中核实。
