import React, { useEffect, useRef, useState } from 'react';

export function ContactForm({ locale }) {
  const t = (zh, en) => locale === 'zh' ? zh : en;
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [topic, setTopic] = useState('');
  const topicLabels = locale === 'zh'
    ? { institutional: '机构合作与研究交流', careers: '人才加入（投研 · 量化 · 工程）', other: '媒体及其他事项' }
    : { institutional: 'Institutional & research enquiries', careers: 'Careers: Research · Quant · Engineering', other: 'Media & other enquiries' };
  const inquiryPrefix = topic ? `[${t('联络事由', 'Topic')}: ${topicLabels[topic]}]\n` : '';
  useEffect(() => { const value = new URLSearchParams(window.location.search).get('topic'); if (['careers','institutional','other'].includes(value)) setTopic(value); }, []);
  const requestId = useRef(null);
  const pending = useRef(false);

  async function submit(event) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = new FormData(form);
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
        body: JSON.stringify({ id: requestId.current, name: String(values.get('name')).trim(), email: String(values.get('email')).trim(), inquiry: inquiryPrefix + String(values.get('inquiry') ?? '').trim(), locale }),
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
      setError(cause.message === 'invalid' ? t('请检查姓名、邮箱和联系事项后重新提交。', 'Please check your name, email and enquiry, then try again.') : t('暂时无法提交，请稍后重试。', 'We could not submit your details. Please try again shortly.'));
    } finally {
      window.clearTimeout(timeout);
      pending.current = false;
    }
  }

  if (status === 'success') return <div className="contact-confirmation" role="status" aria-live="polite"><span className="confirmation-line"/><h3>{t('感谢您的关注', 'Thank you for your interest')}</h3><p>{t('您的信息已收到。', 'Your details have been received.')}</p></div>;

  return <form className="contact-form" onSubmit={submit} onChange={() => { requestId.current = null; if (status === 'error') { setStatus('idle'); setError(''); } }} aria-label={t('联系恒峰资本', 'Contact Hengfeng Capital')} aria-busy={status === 'sending'}>
    <div className="contact-field contact-field--topic"><label htmlFor="contact-topic">{t('联络事由', 'Enquiry topic')}</label><select id="contact-topic" name="topic" required value={topic} onChange={e => setTopic(e.target.value)} disabled={status === 'sending'}><option value="">{t('请选择', 'Please select')}</option><option value="institutional">{t('机构合作与研究交流','Institutional & research enquiries')}</option><option value="careers">{t('人才加入（投研 · 量化 · 工程）','Careers: Research · Quant · Engineering')}</option><option value="other">{t('媒体及其他事项','Media & other enquiries')}</option></select></div>
    <div className="contact-field"><label htmlFor="contact-name">{t('姓名 / 所属机构（机构选填）', 'Name / organisation (organisation optional)')}</label><input id="contact-name" name="name" type="text" autoComplete="name" maxLength={80} required disabled={status === 'sending'} /></div>
    <div className="contact-field"><label htmlFor="contact-email">{t('邮箱', 'Email')}</label><input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required disabled={status === 'sending'} /></div>
    <div className="contact-field contact-field--inquiry"><label htmlFor="contact-inquiry">{t('联系事项', 'Enquiry')}</label><textarea id="contact-inquiry" name="inquiry" rows="2" maxLength={500 - inquiryPrefix.length} required disabled={status === 'sending'} placeholder={t('请简要说明您的合作方向或交流主题。', 'Please briefly describe your area of interest or enquiry.')} /></div>
    <p className="contact-form-note">{t('我们仅将您提交的信息用于回应您的联系请求，对应团队通常会在 2 个工作日内回复。', 'We use the information you submit only to respond to your enquiry. The relevant team will usually reply within 2 working days.')}</p>
    {error && <p className="contact-form-error" role="alert">{error}</p>}
    <button className="contact-submit" type="submit" disabled={status === 'sending'}><span>{status === 'sending' ? t('正在提交', 'Submitting') : t('提交', 'Submit')}</span><svg className="arrow" viewBox="0 0 32 16" aria-hidden="true"><path d="M0 8h29M23 2l6 6-6 6"/></svg></button>
  </form>;
}
