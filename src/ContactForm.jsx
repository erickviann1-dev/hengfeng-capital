import React, { useRef, useState } from 'react';

export function ContactForm({ locale }) {
  const t = (zh, en) => locale === 'zh' ? zh : en;
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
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
        body: JSON.stringify({ id: requestId.current, name: String(values.get('name')).trim(), email: String(values.get('email')).trim(), inquiry: String(values.get('inquiry') ?? '').trim(), locale }),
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
    <div className="contact-field"><label htmlFor="contact-name">{t('姓名', 'Name')}</label><input id="contact-name" name="name" type="text" autoComplete="name" maxLength={80} required disabled={status === 'sending'} /></div>
    <div className="contact-field"><label htmlFor="contact-email">{t('邮箱', 'Email')}</label><input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required disabled={status === 'sending'} /></div>
    <div className="contact-field contact-field--inquiry"><label htmlFor="contact-inquiry">{t('联系事项', 'Enquiry')}</label><textarea id="contact-inquiry" name="inquiry" rows="2" maxLength={500} required disabled={status === 'sending'} placeholder={t('请简要说明您的合作方向或交流主题。', 'Please briefly describe your area of interest or enquiry.')} /></div>
    <p className="contact-form-note">{t('我们仅将姓名、邮箱和联系事项用于回应您的联系请求。', 'We use your name, email and enquiry only to respond to your request.')}</p>
    {error && <p className="contact-form-error" role="alert">{error}</p>}
    <button className="contact-submit" type="submit" disabled={status === 'sending'}><span>{status === 'sending' ? t('正在提交', 'Submitting') : t('提交', 'Submit')}</span><svg className="arrow" viewBox="0 0 32 16" aria-hidden="true"><path d="M0 8h29M23 2l6 6-6 6"/></svg></button>
  </form>;
}
