import zh from './rmb-equity-repricing.zh.js';
import en from './rmb-equity-repricing.en.js';

export const rmbEquityRepricing = {
  id: 'view-rmb-equity-repricing',
  slug: 'rmb-equity-repricing',
  topic: { zh: 'A股市场', en: 'CHINA EQUITIES' },
  image: 'global-macro-port.webp',
  imageAlt: { zh: '港口的集装箱和装卸吊机', en: 'Shipping containers and cranes at a port' },
  title: {
    zh: '人民币升值、产业升级与权益市场的再定价',
    en: 'Renminbi Appreciation, Industrial Upgrading and Equity Repricing',
  },
  date: { zh: '2026年11月9日', en: '9 November 2026' },
  dateISO: '2026-11-09',
  view: {
    zh: '人民币升值如何影响出口产业竞争力与企业结汇？我们分析这些变化与股票融资供给放缓，是否可能推动权益估值先于盈利修复。',
    en: 'How might a stronger renminbi change export competitiveness and corporate currency conversion? We examine whether these shifts and slower equity issuance could lift valuations before earnings recover.',
  },
  takeaway: { zh: zh.takeaway, en: en.takeaway },
  introduction: { zh: zh.introduction, en: en.introduction },
  sections: zh.sections.map((section, index) => ({
    title: { zh: section.title, en: en.sections[index].title },
    paragraphs: { zh: section.paragraphs, en: en.sections[index].paragraphs },
  })),
  disclosure: { zh: zh.disclosure, en: en.disclosure },
  sources: [
    {
      title: { zh: '国家外汇管理局：2026年8月银行结售汇数据', en: 'SAFE: Bank foreign-exchange settlement and sales, August 2026' },
      href: 'https://www.safe.gov.cn/safe/2026/0915/27897.html',
    },
    {
      title: { zh: '国家外汇管理局：2026年9月银行结售汇数据', en: 'SAFE: Bank foreign-exchange settlement and sales, September 2026' },
      href: 'https://www.safe.gov.cn/shanghai/2026/1027/2569.html',
    },
    {
      title: { zh: '国家外汇管理局：2026年9月外汇市场形势答记者问', en: 'SAFE: Q&A on the foreign-exchange market in September 2026' },
      href: 'https://www.safe.gov.cn/gansu/2026/1023/2679.html',
    },
    {
      title: { zh: '每日经济新闻：2026年10月A股及港股IPO月报', en: 'National Business Daily: October 2026 mainland and Hong Kong IPO review' },
      href: 'https://www.nbd.com.cn/articles/2026-11-03/4637226.html',
    },
    {
      title: { zh: '新华社：中国人民银行上调金融机构外汇存款准备金率', en: 'Xinhua: PBOC announcement on the foreign-currency deposit reserve requirement' },
      href: 'https://www.xinhuanet.com/fortune/20261103/80f848e7f7e547b2a7b72ef4c64c3262/c.html',
    },
  ],
};
