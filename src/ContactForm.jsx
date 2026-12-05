import React, { useEffect, useRef, useState } from 'react';
import { CAREER_ROLES } from './careersData';

const MAX_CV_BYTES = 5 * 1024 * 1024; // 5 MB

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const comma = result.indexOf(',');
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.onerror = () => reject(new Error('file_read'));
    reader.readAsDataURL(file);
  });
}

export function ContactForm({ locale }) {
  const t = (zh, en) => (locale === 'zh' ? zh : en);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [topic, setTopic] = useState('');
  const [role, setRole] = useState(CAREER_ROLES[0].id);
  const [stage, setStage] = useState('fulltime');
  const [locationPref, setLocationPref] = useState('beijing');
  const [school, setSchool] = useState('');
  const [degree, setDegree] = useState('master');
  const [cvFile, setCvFile] = useState(null);
  const [cvError, setCvError] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState(null);

  const fileInputRef = useRef(null);
  const requestId = useRef(null);
  const pending = useRef(false);
  const isCareers = topic === 'careers';

  const topicLabels = locale === 'zh'
    ? { institutional: '机构合作与研究交流', careers: '人才加入（投研 · 量化）', other: '媒体及其他事项' }
    : { institutional: 'Institutional & research enquiries', careers: 'Careers: Research & Quantitative', other: 'Media & other enquiries' };

  const stageOptions = [
    ['fulltime', t('全职', 'Full-Time')],
    ['intern', t('实习生', 'Internship')],
  ];

  const locationOptions = [
    ['beijing', t('北京', 'Beijing')],
    ['hongkong', t('香港', 'Hong Kong')],
    ['newyork', t('纽约（美国）', 'New York (US)')],
  ];

  const degreeOptions = [
    ['phd', t('博士（PhD）', 'PhD / Doctorate')],
    ['master', t('硕士（Master）', 'Master’s Degree')],
    ['bachelor', t('本科（Bachelor）', 'Bachelor’s Degree')],
    ['other', t('其他', 'Other')],
  ];

  const syncRoleDefaults = roleId => {
    const found = CAREER_ROLES.find(r => r.id === roleId);
    if (!found) return;
    if (!found.tracks.includes(stage)) setStage(found.tracks[0]);
    if (!found.locations.includes(locationPref)) setLocationPref(found.locations[0]);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const topicParam = params.get('topic');
    const roleParam = params.get('role');
    const trackParam = params.get('track');
    if (['careers', 'institutional', 'other'].includes(topicParam)) setTopic(topicParam);
    if (roleParam && CAREER_ROLES.some(r => r.id === roleParam)) {
      const matched = CAREER_ROLES.find(r => r.id === roleParam);
      setTopic('careers');
      setRole(matched.id);
      setStage(matched.tracks[0]);
      setLocationPref(matched.locations[0]);
    } else if (trackParam) {
      const trackToRole = { macro: 'global-macro', quant: 'quant-researcher', fundamental: 'fundamental-analyst', equity: 'equity-analyst' };
      const mapped = trackToRole[trackParam];
      if (mapped) {
        const matched = CAREER_ROLES.find(r => r.id === mapped);
        if (matched) {
          setRole(matched.id);
          setStage(matched.tracks[0]);
          setLocationPref(matched.locations[0]);
        }
      }
    }
  }, []);

  const handleRoleChange = nextRole => {
    setRole(nextRole);
    syncRoleDefaults(nextRole);
  };

  const handleCvChange = event => {
    const file = event.target.files?.[0];
    setCvError('');
    if (!file) {
      setCvFile(null);
      return;
    }
    const ext = file.name.toLowerCase().split('.').pop();
    if (!['pdf', 'doc', 'docx'].includes(ext)) {
      setCvError(t('请上传 PDF、DOC 或 DOCX 格式的简历文件。', 'Please attach a PDF, DOC or DOCX resume file.'));
      event.target.value = '';
      setCvFile(null);
      return;
    }
    if (file.size > MAX_CV_BYTES) {
      setCvError(t('简历文件大小请控制在 5 MB 以内。', 'Resume file size must be under 5 MB.'));
      event.target.value = '';
      setCvFile(null);
      return;
    }
    setCvFile(file);
  };

  const clearCv = () => {
    setCvFile(null);
    setCvError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const formatFileSize = bytes => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const buildPrefix = () => {
    if (!topic) return '';
    if (!isCareers) return `[${t('联络事由', 'Topic')}: ${topicLabels[topic]}]\n`;
    const roleObj = CAREER_ROLES.find(r => r.id === role);
    const roleLabel = roleObj ? roleObj.title[locale] : t('开放性投递', 'General Application');
    const stageLabel = stageOptions.find(([v]) => v === stage)?.[1] || stage;
    const locLabel = locationOptions.find(([v]) => v === locationPref)?.[1] || locationPref;
    const degreeLabel = degreeOptions.find(([v]) => v === degree)?.[1] || degree;
    const parts = [t('人才投递', 'Careers'), roleLabel, stageLabel, locLabel];
    if (school.trim()) parts.push(`${t('学校', 'School')}: ${school.trim()}`);
    if (degreeLabel) parts.push(`${t('学历', 'Degree')}: ${degreeLabel}`);
    if (cvFile?.name) parts.push(`CV: ${cvFile.name}`);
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
    const fallbackNote = isCareers && cvFile?.name
      ? t(`已选择简历文件：${cvFile.name}`, `Selected CV file: ${cvFile.name}`)
      : '';
    const composedInquiry = (inquiryPrefix + (rawNote || fallbackNote)).trim().slice(0, 500);
    const applicantName = String(values.get('name')).trim();
    const roleObj = CAREER_ROLES.find(r => r.id === role);

    pending.current = true;
    setStatus('sending');
    setError('');
    requestId.current ??= crypto.randomUUID();
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const host = window.location.hostname;
      const isProd = host === 'hengfengcap.com' || host === 'www.hengfengcap.com';
      const baseApi = isProd ? 'https://analytics.hengfengcap.com' : '';
      let storedWithCv = false;

      if (isCareers) {
        const stageLabel = stageOptions.find(([v]) => v === stage)?.[1] || stage;
        const locLabel = locationOptions.find(([v]) => v === locationPref)?.[1] || locationPref;
        const degreeLabel = degreeOptions.find(([v]) => v === degree)?.[1] || degree;
        const cvPayload = cvFile
          ? {
              filename: cvFile.name,
              mime: cvFile.type || 'application/octet-stream',
              size: cvFile.size,
              base64: await readFileAsBase64(cvFile),
            }
          : null;

        const appRes = await fetch(`${baseApi}/api/applications`, {
          method: 'POST',
          credentials: 'omit',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            id: requestId.current,
            name: applicantName,
            email: String(values.get('email')).trim(),
            role,
            roleLabel: roleObj ? roleObj.title[locale] : role,
            track: stage,
            trackLabel: stageLabel,
            location: locationPref,
            locationLabel: locLabel,
            school: school.trim(),
            degree,
            degreeLabel,
            note: rawNote,
            locale,
            cv: cvPayload,
          }),
        });

        if (appRes.ok) {
          const appResult = await appRes.json();
          if (appResult.ok === true) {
            storedWithCv = true;
          }
        } else if (appRes.status !== 404 && appRes.status !== 405) {
          if (appRes.status === 400 || appRes.status === 413) throw new Error('invalid');
          throw new Error('unavailable');
        }
      }

      if (!storedWithCv) {
        const endpoint = `${baseApi}/api/contact`;
        const response = await fetch(endpoint, {
          method: 'POST',
          credentials: 'omit',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            id: requestId.current,
            name: applicantName,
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
      }

      setSubmittedSummary({
        name: applicantName,
        roleTitle: roleObj ? roleObj.title[locale] : t('开放性投递', 'General Application'),
        cvName: cvFile?.name || '',
        storedWithCv,
      });
      setStatus('success');
      form.reset();
      clearCv();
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
    const mailSubject = submittedSummary
      ? encodeURIComponent(`[${submittedSummary.roleTitle}] ${submittedSummary.name} - CV`)
      : '';
    return (
      <div className="contact-confirmation" role="status" aria-live="polite">
        <span className="confirmation-line" />
        <h3>{isCareers ? t('已收到您的岗位申请', 'Application Received') : t('感谢您的关注', 'Thank you for your interest')}</h3>
        <p>
          {isCareers
            ? t(
                '您的申请信息已提交，对应方向的投研团队将滚动审阅并在合适时直接与您联系。',
                'Your application has been submitted. Our research team reviews applications on a rolling basis and will contact you directly if there is a fit.'
              )
            : t(
                '您的信息已收悉并转交对应团队审阅。如事项与恒峰资本相关业务或研究方向契合，我们将直接与您联系。',
                'Your enquiry has been received and routed to the appropriate team for review. Where relevant, a member of our team will contact you directly.'
              )}
        </p>
        {isCareers && submittedSummary?.cvName && !submittedSummary?.storedWithCv && (
          <p className="contact-confirmation-cv">
            {t(
              `已登记简历文件：${submittedSummary.cvName}。如需同步发送 PDF 原件至招聘邮箱，可点击下方链接：`,
              `Recorded CV file: ${submittedSummary.cvName}. To also send the PDF attachment directly to our recruiting inbox:`
            )}{' '}
            <a href={`mailto:contact@hengfengcap.com?subject=${mailSubject}`}>contact@hengfengcap.com</a>
          </p>
        )}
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
          <option value="careers">{t('人才加入（投研 · 量化）', 'Careers: Research & Quantitative')}</option>
          <option value="other">{t('媒体及其他事项', 'Media & other enquiries')}</option>
        </select>
      </div>

      {isCareers && (
        <>
          <div className="contact-field contact-field--topic">
            <label htmlFor="contact-role">{t('意向岗位', 'Position of interest')}</label>
            <select
              id="contact-role"
              name="role"
              value={role}
              onChange={e => handleRoleChange(e.target.value)}
              disabled={status === 'sending'}
            >
              {CAREER_ROLES.map(item => (
                <option key={item.id} value={item.id}>
                  {item.title[locale]}（{item.locationLabel[locale]}）
                </option>
              ))}
            </select>
          </div>

          <div className="contact-field">
            <label htmlFor="contact-stage">{t('申请类别', 'Position type')}</label>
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
            <label htmlFor="contact-school">{t('当前学校 / 机构', 'Current university or institution')}</label>
            <input
              id="contact-school"
              name="school"
              type="text"
              maxLength={80}
              required
              value={school}
              onChange={e => setSchool(e.target.value)}
              placeholder={t('例如：清华大学 / Columbia University', 'e.g., Tsinghua University / Columbia University')}
              disabled={status === 'sending'}
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-degree">{t('最高学历', 'Highest degree')}</label>
            <select
              id="contact-degree"
              name="degree"
              required
              value={degree}
              onChange={e => setDegree(e.target.value)}
              disabled={status === 'sending'}
            >
              {degreeOptions.map(([val, label]) => (
                <option key={val} value={val}>{label}</option>
              ))}
            </select>
          </div>

          <div className="contact-field contact-field--cv">
            <label htmlFor="contact-cv">{t('上传简历（CV）', 'Resume / CV')}</label>
            <div className={`contact-cv-upload${cvFile ? ' has-file' : ''}`}>
              <input
                ref={fileInputRef}
                id="contact-cv"
                name="cv"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleCvChange}
                disabled={status === 'sending'}
              />
              {cvFile ? (
                <div className="contact-cv-selected">
                  <div>
                    <strong>{cvFile.name}</strong>
                    <span>{formatFileSize(cvFile.size)}</span>
                  </div>
                  <button
                    type="button"
                    className="contact-cv-clear"
                    onClick={clearCv}
                    disabled={status === 'sending'}
                  >
                    {t('重新选择', 'Replace')}
                  </button>
                </div>
              ) : (
                <label className="contact-cv-trigger" htmlFor="contact-cv">
                  <span className="contact-cv-title">{t('点击选择简历文件（PDF / Word）', 'Attach resume / CV (PDF or Word)')}</span>
                  <span className="contact-cv-hint">{t('支持 .pdf / .doc / .docx，大小不超过 5 MB', 'Supports .pdf, .doc, .docx up to 5 MB')}</span>
                </label>
              )}
            </div>
            {cvError && <p className="contact-cv-error" role="alert">{cvError}</p>}
          </div>
        </>
      )}

      <div className="contact-field contact-field--inquiry">
        <label htmlFor="contact-inquiry">
          {isCareers
            ? t('补充说明（选填）', 'Additional notes (optional)')
            : t('联系事项', 'Enquiry')}
        </label>
        <textarea
          id="contact-inquiry"
          name="inquiry"
          rows={isCareers ? 3 : 2}
          maxLength={maxFreeChars}
          required={!isCareers || !cvFile}
          disabled={status === 'sending'}
          placeholder={
            isCareers
              ? t(
                  '可简述您的代表性研究经历、可入职/实习时间或其他需要说明的信息。',
                  'Optionally highlight key research work, earliest start date or other relevant notes.'
                )
              : t('请简要说明您的合作方向或交流主题。', 'Please briefly describe your area of interest or enquiry.')
          }
        />
      </div>

      <p className="contact-form-note">
        {isCareers
          ? t(
              '您提交的信息与简历仅用于招聘评估并严格保密。我们将审慎评估每一份申请，并直接联系背景高度契合的候选人。',
              'Information and materials submitted are kept strictly confidential and used solely for recruiting evaluation. We review every application carefully and contact candidates directly where there is a strong fit.'
            )
          : t(
              '您提交的信息仅用于机构内部审阅与联络并严格保密。如涉及相关合作或研究交流，对应团队将在审阅后与您联系。',
              'Information submitted is kept strictly confidential for internal review. Where relevant, a member of the appropriate team will be in touch.'
            )}
      </p>
      {error && <p className="contact-form-error" role="alert">{error}</p>}
      <button className="contact-submit" type="submit" disabled={status === 'sending'}>
        <span>
          {status === 'sending'
            ? t('正在提交', 'Submitting')
            : isCareers
            ? t('提交申请', 'Submit application')
            : t('提交', 'Submit')}
        </span>
        <svg className="arrow" viewBox="0 0 32 16" aria-hidden="true">
          <path d="M0 8h29M23 2l6 6-6 6" />
        </svg>
      </button>
    </form>
  );
}
