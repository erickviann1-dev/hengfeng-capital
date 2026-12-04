import React from 'react';
import './strategy-platform.css';
import { InvestmentProcess } from './InvestmentProcess';

export function StrategyPlatform({ locale }) {
  const zh = locale === 'zh';
  return <section className="strategy-platform" id="investment-platform" aria-labelledby="strategy-platform-title">
    <div className="wrap">
      <div className="strategy-platform-banner">
        <img src="/assets/strategy-platform-architecture.jpg" width="1920" height="1080" alt="" loading="eager" decoding="async"/>
        <div className="strategy-platform-shade" aria-hidden="true"/>
        <div className="strategy-platform-statement">
          <p className="strategy-platform-eyebrow">OUR INVESTMENT APPROACH</p>
          <blockquote>
            <p id="strategy-platform-title">{zh ? <>以独立研究发现机会，<br/>以协同决策配置资本。</> : <>Independent research.<br/>Shared expertise.<br/>Disciplined allocation.</>}</p>
            <footer>{zh ? '恒峰资本 · 投资方法' : 'HENGFENG CAPITAL · OUR APPROACH'}</footer>
          </blockquote>
          <p className="strategy-platform-deck">{zh ? '将产业调研、宏观分析与量化验证纳入同一决策框架，以估值、流动性和风险预算约束资本配置。' : 'Industry research, macroeconomic analysis and quantitative validation inform a common decision framework, with capital allocation governed by valuation, liquidity and risk budgets.'}</p>
        </div>
      </div>
      <InvestmentProcess locale={locale}/>
    </div>
  </section>;
}
