import React, { useEffect, useRef, useState } from 'react';
import { CAREER_ROLES } from './careersData';

export function ContactForm({ locale }) {
  const t = (zh, en) => (locale === 'zh' ? zh : en);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [topic, setTopic] = useState('');
  const [role, setRole] = useState('general');
  const [stage, setStage] = useState('experienced');
  const [locationPref, setLocationPref] = useState('flexible');
  const [org, setOrg] = useState('');
  const [profileUrl, setProfileUrl] = useState('');

  const topicLabels = locale === 'zh'
    ? { institutional: '机构合作与研究交流', careers: '人才加入（投研 · 量化 · 工程）', other: '媒体及其他事项' }
    : { institutional: 'Institutional & research enquiries', careers: 'Careers: Research · Quant · Engineering', other: 'Media & other enquiries' };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const topicParam = params.get('topic');
    const roleParam = params.get('role');
    const trackParam = params.get('track');
    if (['careers', 'institutional', 'other'].includes(topicParam)) setTopic(topicParam);
    if (roleParam && CAREER_ROLES.some(r => r.id === roleParam)) {
      setTopic('careers');
      setRole(roleParam);
      if (roleParam === 'research-intern') setStage('intern');
    } else if (trackParam) {
      const trackToRole = { macro: 'global-macro', quant: 'quant-equity', engineering: 'research-systems-engineer' };
      if (trackToRole[trackParam]) setRole(trackToRole[trackParam]);
    }
  }, []);

  const requestId = useRef(null);
  const pending = useRef(false);
  const isCareers = topic === 'careers';

  const stageOptions = [
    ['experienced', t('全职 · 社招', 'Full-Time · Experienced')],
    ['newgrad', t('全职 · 应届校招', 'Full-Time · New Grad')],
    ['intern', t('实习生', 'Internship')],
    ['dialogue', t('长期研究交流', 'Long-Term Dialogue')],
  ];

  const locationOptions = [
    ['flexible', t('北京 / 香港 / 纽约（灵活）', 'Flexible (Beijing / Hong Kong / New York)')],
    ['beijing', t('北京', 'Beijing')],
    ['hongkong', t('香港', 'Hong Kong')],
    ['newyork', t('纽约', 'New York')],
  ];

  const buildPrefix = () => {
    if (!topic) return '';
    if (!isCareers) return `[${t('联络事由', 'Topic')}: ${topicLabels[topic]}]\n`;
    const roleObj = CAREER_ROLES.find(r => r.id === role);
    const roleLabel = roleObj ? roleObj.title[locale] : t('开放性综合评估', 'General Consideration');
    const stageLabel = stageOptions.find(([v]) => v === stage)?.[1] || stage;
    const locLabel = locationOptions.find(([v]) => v === locationPref)?.[1] || locationPref;
    const parts = [t('人才加入', 'Careers'), roleLabel, stageLabel, locLabel];
    if (org.trim()) parts.push(org.trim());
    if (profileUrl.trim()) parts.push(profileUrl.trim());
    return `[${parts.join(' | ')}]\n`;
  };

  const inquiryPrefix = buildPrefix();
  const maxFreeChars = Math.max(120, 500 - inquiryPrefix.length);

  async function submit(event) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const rawNote = String(values.get('inquiry') ?? '').trim();
    const composedInquiry = (inquiryPrefix + rawNote).slice(0, 500);

    pending.current = true;
    setStatus('sending');
    setError('');
    requestId.current ??= crypto.randomUUID();
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const host = window.location.hostname;
      const endpoint = host === 'hengfengcap.com' || host === 'www.hengfengcap.com'
        ? 'https://analytics.hengfengcap.com/api/contact'
        : '/api/contact';
      const response = await fetch(endpoint, {
        method: 'POST',
        credentials: 'omit',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          id: requestId.current,
          name: String(values.get('name')).trim(),
          email: String(values.get('email')).trim(),
          inquiry: composedInquiry,
          locale,
        }),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        if (response.status === 400) throw new Error('invalid');
        throw new Error('unavailable');
      }
      setStatus('success');
      form.reset();
    } catch (cause) {
      setStatus('error');
      setError(
        cause.message === 'invalid'
          ? t('请检查姓名、邮箱和填写内容后重新提交。', 'Please check your name, email and details, then try again.')
          : t('暂时无法提交，请稍后重试。', 'We could not submit your details. Please try again shortly.')
      );
    } finally {
      window.clearTimeout(timeout);
      pending.current = false;
    }
  }

  if (status === 'success') {
    return (
      <div className="contact-confirmation" role="status" aria-live="polite">
        <span className="confirmation-line" />
        <h3>{isCareers ? t('已收到您的投递意向', 'Application Interest Received') : t('感谢您的关注', 'Thank you for your interest')}</h3>
        <p>
          {isCareers
            ? t('您的信息已收到。投研或工程团队将滚动审阅并在合适时直接与您联系；如需附送完整 PDF 简历或研究样本，亦可发送至 contact@hengfengcap.com。', 'Your details have been received. Our research and engineering teams review submissions on a rolling basis; PDF resumes or research samples may also be sent to contact@hengfengcap.com.')
            : t('您的信息已收到。对应团队通常会在 2 个工作日内回复。', 'Your details have been received. The relevant team will usually reply within 2 working days.')}
        </p>
      </div>
    );
  }

  return (
    <form
      className={`contact-form${isCareers ? ' contact-form--careers' : ''}`}
      onSubmit={submit}
      onChange={() => {
        requestId.current = null;
        if (status === 'error') {
          setStatus('idle');
          setError('');
        }
      }}
      aria-label={t('联系恒峰资本', 'Contact Hengfeng Capital')}
      aria-busy={status === 'sending'}
    >
      <div className="contact-field contact-field--topic">
        <label htmlFor="contact-topic">{t('联络事由', 'Enquiry topic')}</label>
        <select
          id="contact-topic"
          name="topic"
          required
          value={topic}
          onChange={e => setTopic(e.target.value)}
          disabled={status === 'sending'}
        >
          <option value="">{t('请选择', 'Please select')}</option>
          <option value="institutional">{t('机构合作与研究交流', 'Institutional & research enquiries')}</option>
          <option value="careers">{t('人才加入（投研 · 量化 · 工程）', 'Careers: Research · Quant · Engineering')}</option>
          <option value="other">{t('媒体及其他事项', 'Media & other enquiries')}</option>
        </select>
      </div>

      {isCareers && (
        <>
          <div className="contact-careers-banner">
            <p>
              {t(
                '无需传统求职信。一份投递将自动纳入恒峰全部合适方向与城市的综合评估；如需附送正式 PDF 简历或研究笔记，亦可发送至 contact@hengfengcap.com（标题注明【意向岗位】姓名）。',
                'No cover letter required. One submission is reviewed across all relevant roles and locations. Formal PDF resumes or independent research samples may also be emailed to contact@hengfengcap.com.'
              )}
            </p>
          </div>

          <div className="contact-field contact-field--topic">
            <label htmlFor="contact-role">{t('意向岗位 / 研究方向', 'Role or discipline of interest')}</label>
            <select
              id="contact-role"
              name="role"
              value={role}
              onChange={e => setRole(e.target.value)}
              disabled={status === 'sending'}
            >
              {CAREER_ROLES.map(item => (
                <option key={item.id} value={item.id}>
                  {item.title[locale]}
                </option>
              ))}
              <option value="general">{t('开放性综合评估（由团队综合匹配）', 'General consideration (cross-team review)')}</option>
            </select>
          </div>

          <div className="contact-field">
            <label htmlFor="contact-stage">{t('申请类别', 'Candidate track')}</label>
            <select
              id="contact-stage"
              name="stage"
              value={stage}
              onChange={e => setStage(e.target.value)}
              disabled={status === 'sending'}
            >
              {stageOptions.map(([val, label]) => (
                <option key={val} value={val}>{label}</option>
              ))}
            </select>
          </div>

          <div className="contact-field">
            <label htmlFor="contact-location">{t('意向工作地点', 'Preferred location')}</label>
            <select
              id="contact-location"
              name="locationPref"
              value={locationPref}
              onChange={e => setLocationPref(e.target.value)}
              disabled={status === 'sending'}
            >
              {locationOptions.map(([val, label]) => (
                <option key={val} value={val}>{label}</option>
              ))}
            </select>
          </div>
        </>
      )}

      <div className="contact-field">
        <label htmlFor="contact-name">
          {isCareers ? t('姓名', 'Full name') : t('姓名 / 所属机构（机构选填）', 'Name / organisation (organisation optional)')}
        </label>
        <input id="contact-name" name="name" type="text" autoComplete="name" maxLength={80} required disabled={status === 'sending'} />
      </div>

      <div className="contact-field">
        <label htmlFor="contact-email">{t('邮箱', 'Email')}</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required disabled={status === 'sending'} />
      </div>

      {isCareers && (
        <>
          <div className="contact-field">
            <label htmlFor="contact-org">{t('当前机构或就读院校（选填）', 'Current organisation or university (optional)')}</label>
            <input
              id="contact-org"
              name="org"
              type="text"
              maxLength={80}
              value={org}
              onChange={e => setOrg(e.target.value)}
              placeholder={t('例如：某买方机构 / 清华大学 / MIT', 'e.g., Investment firm or university')}
              disabled={status === 'sending'}
            />
          </div>
          <div className="contact-field">
            <label htmlFor="contact-profile">{t('个人主页 / LinkedIn / GitHub（选填）', 'LinkedIn / GitHub / portfolio (optional)')}</label>
            <input
              id="contact-profile"
              name="profileUrl"
              type="url"
              maxLength={120}
              value={profileUrl}
              onChange={e => setProfileUrl(e.target.value)}
              placeholder="https://"
              disabled={status === 'sending'}
            />
          </div>
        </>
      )}

      <div className="contact-field contact-field--inquiry">
        <label htmlFor="contact-inquiry">
          {isCareers ? t('背景亮点、代表研究或项目说明', 'Background highlights, research notes or projects') : t('联系事项', 'Enquiry')}
        </label>
        <textarea
          id="contact-inquiry"
          name="inquiry"
          rows={isCareers ? 4 : 2}
          maxLength={maxFreeChars}
          required
          disabled={status === 'sending'}
          placeholder={
            isCareers
              ? t(
                  '请简述您最有代表性的研究思考、策略/工程成果或期望交流的问题（请勿包含涉及前雇主保密义务的敏感资料）。',
                  'Briefly describe your most representative research thinking, technical work or questions you would like to discuss (please omit confidential prior-employer material).'
                )
              : t('请简要说明您的合作方向或交流主题。', 'Please briefly describe your area of interest or enquiry.')
          }
        />
      </div>

      <p className="contact-form-note">
        {t(
          '我们仅将您提交的信息用于回应您的联系请求，对应团队通常会在 2 个工作日内回复。',
          'We use the information you submit only to respond to your enquiry. The relevant team will usually reply within 2 working days.'
        )}
      </p>
      {error && <p className="contact-form-error" role="alert">{error}</p>}
      <button className="contact-submit" type="submit" disabled={status === 'sending'}>
        <span>
          {status === 'sending'
            ? t('正在提交', 'Submitting')
            : isCareers
            ? t('提交人才投递意向', 'Submit application interest')
            : t('提交', 'Submit')}
        </span>
        <svg className="arrow" viewBox="0 0 32 16" aria-hidden="true">
          <path d="M0 8h29M23 2l6 6-6 6" />
        </svg>
      </button>
    </form>
  );
}
