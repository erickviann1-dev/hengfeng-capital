import React from 'react';
import { pageInfo, route } from './content';
import './legal-monograph.css';

const LEGAL_SECTIONS = [
  {
    id: 'informational-purpose',
    num: '01',
    code: 'INFORMATIONAL PURPOSE ONLY',
    zh: {
      title: '网站性质与非受托边界',
      body: [
        '本网站由恒峰资本（Hengfeng Capital）维护，仅供介绍本机构的研究框架、投资纪律、团队文化与一般性机构信息。网站全部内容均属通用参考资料，未考虑任何特定访问者的投资目标、财务状况、风险承受能力或税务及法律处境。',
        '访问或浏览本网站并不在访问者与恒峰资本之间建立任何投资顾问关系、受托责任（Fiduciary Duty）或商业合伙关系。如您已作为合规机构伙伴与本机构签署正式基金文件或投资协议，相关正式书面协议条款优先于本网站公开声明适用。',
      ],
    },
    en: {
      title: 'Informational Purpose & Non-Fiduciary Scope',
      body: [
        'This website is maintained by Hengfeng Capital solely to introduce our research framework, investment discipline, institutional culture and general corporate information. All materials are provided for informational purposes only and have been prepared without regard to the investment objectives, financial condition, risk tolerance or legal and tax circumstances of any specific visitor.',
        'Accessing this website does not create an advisory, fiduciary, client or partnership relationship with Hengfeng Capital. Where a visitor has entered into formal fund governing documents or institutional agreements with us, those executed written terms supersede this public notice.',
      ],
    },
  },
  {
    id: 'no-offer',
    num: '02',
    code: 'NO OFFER · QUALIFIED INVESTORS ONLY',
    zh: {
      title: '非公开要约与合格投资者限定',
      body: [
        '本网站任何文字、图表、研究摘要或影像均不构成出售或认购任何证券、私募基金份额或其他金融工具的要约、要约邀请、公开募集、推介、投资建议或收益承诺，亦不得作为任何投资或交易决策的依据。',
        '任何潜在投资安排或基金产品（如有）仅可通过正式的保密私募备忘录（Confidential Information Memorandum）及相关法律文件，在适用法律允许的司法辖区内，专门面向符合法定适当性与专业标准的合格投资者、机构投资者或专业投资者（包括适用辖区下的合格机构投资者 / 专业投资者 / Accredited Investor / Qualified Purchaser 等）审慎提供。本网站不设任何线上认购或面向社会公众的理财渠道。',
      ],
    },
    en: {
      title: 'No Offer or Solicitation; Qualified Investors Only',
      body: [
        'Nothing contained on this website constitutes an offer to sell, a solicitation of an offer to buy, a public offering, recommendation, investment advice or guarantee of returns with respect to any security, private fund interest or financial instrument, nor may any content be relied upon in connection with any investment decision.',
        'Any offering or solicitation can and will be made solely by means of formal confidential offering documentation (such as a Confidential Information Memorandum), only in jurisdictions where lawful, and exclusively to eligible institutional, professional or qualified investors meeting applicable statutory suitability and sophistication standards. Hengfeng Capital does not offer investment products to the general public.',
      ],
    },
  },
  {
    id: 'risk-continuity',
    num: '03',
    code: 'INVESTMENT RISK & STRATEGY CONTINUITY',
    zh: {
      title: '投资风险、策略延续性与过往表现',
      body: [
        '跨市场宏观与量化投资涉及显著的市场、流动性、杠杆、跨境汇率与模型风险。投资价值可能大幅波动，投资者可能面临部分乃至全部本金损失的风险。任何决策均须基于独立审慎判断、正式法律文件及独立法律、税务与会计顾问意见。',
        '本网站无法亦不保证其中明示或隐含的任何研究目标、假设前提、风控预期或投资方法在过去已实现或将在未来实现，亦不保证文中描述的任何策略、资产覆盖或研究流程会以相同方式持续运行。任何过往表现、历史回测、条件随机对照、情景分析或模拟结果（如有）均受制于特定样本周期与方法假设，绝不预示亦不保证未来业绩。',
      ],
    },
    en: {
      title: 'Investment Risk, Strategy Continuity & Past Performance',
      body: [
        'Global macro and systematic quantitative investing involves substantial market, liquidity, currency, leverage and model risks, including the risk of significant or total loss of capital. Any investment decision should rest solely on formal legal documentation, independent judgment and advice from qualified legal, tax and accounting advisers.',
        'No assurances can be given that any aims, assumptions, risk frameworks or objectives expressed or implied on this website were or will be realized, or that any strategies or research activities described herein have continued or will continue in the same manner. Past performance, back-tests, conditional controls, scenario analyses or hypothetical results, where referenced, are subject to inherent methodological limitations and are neither indicative nor a guarantee of future results.',
      ],
    },
  },
  {
    id: 'insights-conflicts',
    num: '04',
    code: 'INSIGHTS · CONFLICTS · FORWARD-LOOKING',
    zh: {
      title: '研究观点、潜在利益冲突与前瞻陈述',
      body: [
        '本网站「研究观点」与研究框架栏目所载分析反映发布当日基于公开资料与研究逻辑形成的独立观察，可能随市场结构、流动性与政策变化而随时修正，恕不另行通知。恒峰资本及其管理的投资组合可能在任何时点持有与网站讨论观点存在显著差异、甚至方向相反的市场看法或实质性金融头寸。',
        '凡涉及「预期」「判断」「倾向」「可能」「情景」等面向未来事件或经济路径的表述均属前瞻性陈述，包含高度不确定性，实际结果可能与当前推演大相径庭。本网站一切材料均须结合全文、脚注、假设前提与免责条款完整阅读；任何局部摘录均自动适用本声明的全部约束。',
      ],
    },
    en: {
      title: 'Market Perspectives, Potential Conflicts & Forward-Looking Statements',
      body: [
        'Perspectives published under Insights and Research reflect independent judgments as of their publication date and may change at any time without notice. Hengfeng Capital and its managed vehicles may hold market views or significant financial interests that materially differ from—or run contrary to—positions, sectors or macroeconomic theses discussed on this website.',
        'Statements involving words such as "expect," "believe," "anticipate," "scenario," "may" or "will" constitute forward-looking statements subject to substantial uncertainty; actual outcomes may differ materially. All website materials must be consulted in their entirety—every disclaimer, restriction and hedge clause applies equally to any partial excerpt.',
      ],
    },
  },
  {
    id: 'jurisdiction',
    num: '05',
    code: 'JURISDICTION & CROSS-BORDER ACCESS',
    zh: {
      title: '跨司法辖区与地域适用限制',
      body: [
        '本网站并非面向任何在当地法律或监管制度下禁止发布、分发或访问此类机构信息的司法辖区或特定人士。访问者有责任自行了解并严格遵守其所在司法辖区的适用法律、外汇与证券监管规定。',
        '本网站提供简体中文与英文双语版本以便全球专业读者阅览；如不同语言表述之间存在细微语义差异，应结合适用法律及双方签署的正式文件口径理解。',
      ],
    },
    en: {
      title: 'Jurisdictional & Cross-Border Restrictions',
      body: [
        'This website is not directed to any person in any jurisdiction where the publication, distribution or availability of such institutional information is prohibited by law or regulation. Visitors are solely responsible for understanding and complying with all local laws and regulatory restrictions applicable to their access.',
        'Where content is presented in both Simplified Chinese and English for institutional convenience, any nuance between translations should be read alongside applicable law and relevant executed documentation.',
      ],
    },
  },
  {
    id: 'fraud-notice',
    num: '06',
    code: 'BRAND MISUSE & IMPERSONATION ALERT',
    highlight: true,
    zh: {
      title: '品牌仿冒与防诈骗重要提示',
      body: [
        '近期全球资产管理行业屡见不法分子冒用知名私募机构名义开展非法荐股或集资活动。恒峰资本郑重声明：本机构仅面向合规合格机构开展专业资产管理与研究交流，绝不通过任何公开广告、社交媒体招揽社会公众投资，亦未开发或授权任何面向散户的手机交易 App、微信群、Telegram 群、WhatsApp 荐股群或个人代客理财账户。',
        '请认准恒峰资本唯一官方网站域名 hengfengcap.com 及官方联络邮箱后缀 @hengfengcap.com。任何非上述官方域名或邮箱发起的「高收益保本理财」「内部原始股」「代客操盘」或付费入职邀请，均应直接推定为欺诈与冒用行为。本机构保留追究侵权者法律责任的权利，但对第三方未经授权的冒用或欺诈行为不承担监控义务或赔偿责任；如发现可疑仿冒线索，欢迎发送至 contact@hengfengcap.com 核实。',
      ],
    },
    en: {
      title: 'Brand Misuse & Impersonation Awareness Notice',
      body: [
        'Impersonation schemes targeting global asset managers have become increasingly prevalent. Hengfeng Capital does not advertise or solicit investments from the general public, does not operate retail mobile trading applications, and maintains no public WeChat, Telegram or WhatsApp stock-tip or investment groups.',
        'Our sole official web domain is hengfengcap.com and official email addresses end exclusively in @hengfengcap.com. Any public solicitation, guaranteed-return pitch or unauthorized recruitment request originating outside these verified channels should be presumed fraudulent. While we reserve all legal rights against misuse of our brand, Hengfeng Capital disclaims any duty or liability for third-party fraud. Suspected impersonation may be reported to contact@hengfengcap.com.',
      ],
    },
  },
  {
    id: 'careers-data',
    num: '07',
    code: 'CAREERS & CANDIDATE PRIVACY',
    zh: {
      title: '招聘信息边界与候选人履历保护',
      body: [
        '本网站「文化与人才」「开放岗位」及「在线申请」栏目所列岗位描述仅作招募信息介绍，不构成具有法律约束力的雇佣要约或录用承诺；恒峰资本保留随时调整、暂停或撤回相关岗位需求的权利。',
        '候选人通过独立在线申请通道主动提交的姓名、联络方式、学术与机构背景及个人简历（CV）文件，仅限于恒峰资本内部招募与投研团队评估使用，全程采取严格保密机制并自提交日起 60 天后自动清理，绝不对外出售或用于任何商业营销。',
      ],
    },
    en: {
      title: 'No Offer of Employment & Candidate Data Protection',
      body: [
        'Role descriptions published under Culture & Careers, Open Roles and our Apply portal are informational only and do not constitute a binding offer of employment. Hengfeng Capital reserves the right to modify or withdraw any open position at any time.',
        'Personal details and resumes (CVs) voluntarily submitted through our dedicated application portal are used solely for internal recruiting evaluation, handled under strict confidentiality, automatically purged after 60 days, and never sold or disclosed for commercial marketing.',
      ],
    },
  },
  {
    id: 'ip-ai-restrictions',
    num: '08',
    code: 'INTELLECTUAL PROPERTY · ANTI-SCRAPING · AI BAN',
    zh: {
      title: '知识产权、反自动化抓取与 AI 模型训练限制',
      body: [
        '除明确标注来源的第三方公开引用资料外，本网站的全部原创研究文章、宏观与量化框架、界面设计、影像素材、商标与标识（「恒峰资本」「HENGFENG CAPITAL」及其图形徽标）均受适用知识产权法律保护。未经恒峰资本事先书面授权，严禁任何机构或个人出于商业目的复制、镜像、改写、再分发或作为竞品基准使用。',
        '未经书面许可，明确禁止使用任何自动化爬虫、脚本、抓取工具提取本网站内容，亦严禁将本网站的任何文字、研究逻辑、图表或媒体素材用于训练、微调、测试或评估任何人工智能系统或大语言模型（LLM）。',
      ],
    },
    en: {
      title: 'Intellectual Property, Anti-Scraping & AI / LLM Training Prohibition',
      body: [
        'Except where third-party sources are expressly credited, all original research essays, frameworks, visual designs, audiovisual media and trademarks ("Hengfeng Capital" and its emblem) are protected by applicable intellectual-property laws and may not be reproduced, mirrored, republished or used for competitive benchmarking without prior written consent.',
        'Automated scraping, crawling or bulk extraction of this website is strictly prohibited. Without express written authorization, no portion of this website’s text, research methodologies or media assets may be used to train, test, fine-tune or evaluate any artificial intelligence system or large language model (LLM).',
      ],
    },
  },
  {
    id: 'liability-links',
    num: '09',
    code: 'THIRD-PARTY MATERIAL & LIMITATION OF LIABILITY',
    zh: {
      title: '第三方资料、外部链接与责任豁免',
      body: [
        '本网站在研究复盘中可能引用央行、财政部、外汇交易中心等公开机构数据源或提供外部链接，仅供专业查证便利。恒峰资本不控制亦不对外部网站的内容准确性、持续可用性或安全性承担责任。',
        '本网站按「现状（As-Is）」提供，不就信息完整性、实时性或网络传输不中断作出任何明示或默示担保。在适用法律允许的最大范围内，恒峰资本及其关联方与团队成员不对因访问、使用或无法使用本网站所引致的任何直接、间接或附带损失承担责任。',
      ],
    },
    en: {
      title: 'Third-Party Material, External Links & Limitation of Liability',
      body: [
        'Where research records cite public central bank, treasury or market data sources or link to third-party sites, such references are provided solely for verification convenience. Hengfeng Capital does not control and accepts no responsibility for third-party content or availability.',
        'This website is provided on an "as-is" and "as-available" basis without express or implied warranties of accuracy, completeness or uninterrupted operation. To the fullest extent permitted by applicable law, Hengfeng Capital and its affiliates disclaim liability for any direct, indirect or consequential loss arising from use of, or inability to access, this site.',
      ],
    },
  },
  {
    id: 'privacy-governance',
    num: '10',
    code: 'WEBSITE TELEMETRY & PRIVACY GOVERNANCE',
    zh: {
      title: '网站运行分析与隐私治理',
      body: [
        '为保障站点安全稳定运行并评估公开研究内容的阅读质量，本网站记录基础访问元数据（访问时间、浏览页面、来源页、停留时长、阅读深度、设备类型、IP 地址及由网络服务提供的概略地区）。详细访问日志仅留存 90 天即自动清除，严格用于站点运维、反异常攻击与匿名访问分析，绝不用于出售或建立商业广告画像。',
        '本网站使用轻量级本地浏览器标识区分回访次数，不植入任何第三方跨站广告追踪 Cookie。如您就本声明、隐私处理或合规事宜有任何问询，请联络官方邮箱 contact@hengfengcap.com。',
      ],
    },
    en: {
      title: 'Website Telemetry & Privacy Governance',
      body: [
        'To maintain security, operational reliability and anonymous readership diagnostics, this website logs basic telemetry (timestamp, page viewed, referrer, duration, scroll depth, device metadata, IP address and network-level approximate region). Detailed access logs are retained for 90 days and used exclusively for site security and operations—never sold or used for advertising profiling.',
        'We use a first-party local browser identifier to distinguish visits and deploy zero third-party advertising cookies. Questions regarding this notice, privacy governance or compliance may be directed to contact@hengfengcap.com.',
      ],
    },
  },
];

export function LegalPage({ locale }) {
  const t = (zh, en) => (locale === 'zh' ? zh : en);

  return (
    <div className="legal-monograph">
      <section className="legal-mono-hero">
        <div className="wrap">
          <nav className="breadcrumbs" aria-label={t('面包屑导航', 'Breadcrumb')}>
            <a href={route(locale)}>{t('首页', 'Home')}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{pageInfo.legal[locale]}</span>
          </nav>

          <div className="legal-mono-head">
            <div>
              <p className="legal-mono-kicker">LEGAL &amp; REGULATORY DISCLOSURES · HENGFENG CAPITAL</p>
              <h1>{pageInfo.legal[locale]}</h1>
              <p className="legal-mono-deck">
                {t(
                  '清晰界定信息披露边界、合格投资者门槛与品牌安全准则，是机构级审慎治理与长期互信的基石。',
                  'Clear boundaries around informational scope, investor eligibility and brand integrity form the foundation of institutional governance and enduring trust.'
                )}
              </p>
            </div>

            <dl className="legal-mono-meta">
              <div>
                <dt>{t('生效与修订日期', 'LAST UPDATED')}</dt>
                <dd>{t('2026 年 12 月', 'December 2026')}</dd>
              </div>
              <div>
                <dt>{t('唯一官方域名', 'OFFICIAL DOMAIN')}</dt>
                <dd>hengfengcap.com</dd>
              </div>
              <div>
                <dt>{t('合规与防冒用联络', 'COMPLIANCE CONTACT')}</dt>
                <dd><a href="mailto:contact@hengfengcap.com">contact@hengfengcap.com</a></dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="legal-mono-body">
        <div className="wrap legal-mono-grid">
          <aside className="legal-mono-aside" aria-label={t('条款目录与官方核验', 'Disclosure index and verification')}>
            <div className="legal-verify-box">
              <p className="legal-verify-kicker">OFFICIAL VERIFICATION</p>
              <h2>{t('官方渠道核验', 'Verified Official Channels')}</h2>
              <p>
                {t(
                  '恒峰资本不面向社会公众募集资金，无公开荐股群或零售交易 App。一切官方沟通均仅通过 @hengfengcap.com 邮箱进行。',
                  'Hengfeng Capital does not solicit the general public and operates no retail trading apps or public chat groups. All official email originates strictly from @hengfengcap.com.'
                )}
              </p>
              <a className="legal-verify-link" href="#fraud-notice">
                {t('阅读完整反仿冒与防诈骗提示 →', 'Read full Impersonation Alert →')}
              </a>
            </div>

            <nav className="legal-toc" aria-label={t('声明条款索引', 'Legal sections navigation')}>
              <p className="legal-toc-title">{t('条款索引 · CONTENTS', 'CONTENTS')}</p>
              <ol>
                {LEGAL_SECTIONS.map(sec => (
                  <li key={sec.id}>
                    <a href={`#${sec.id}`}>
                      <span>{sec.num}</span>
                      <strong>{sec[locale].title}</strong>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="legal-mono-clauses">
            {LEGAL_SECTIONS.map(sec => (
              <article
                key={sec.id}
                id={sec.id}
                className={`legal-clause${sec.highlight ? ' legal-clause--alert' : ''}`}
              >
                <header className="legal-clause-head">
                  <span className="legal-clause-num">{sec.num}</span>
                  <div>
                    <p className="legal-clause-code">{sec.code}</p>
                    <h2>{sec[locale].title}</h2>
                  </div>
                </header>
                <div className="legal-clause-body">
                  {sec[locale].body.map(para => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
