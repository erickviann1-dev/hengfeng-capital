import React, { useEffect, useRef, useState } from 'react';
import { route, pageInfo } from './content';
import { CAREER_ROLES, HIRING_STEPS } from './careersData';
import './careers-pages.css';

const tr = locale => (zh, en) => (locale === 'zh' ? zh : en);
const MAX_CV_BYTES = 5 * 1024 * 1024; // 5 MB

function Arrow() {
  return (
    <svg className="phase-arrow" viewBox="0 0 32 16" aria-hidden="true">
      <path d="M1 8h28M23 2l6 6-6 6" />
    </svg>
  );
}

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

/* =========================================================================
   LAYER 2: Dedicated Open Roles Page (/zh/open-roles/ & /en/open-roles/)
   ========================================================================= */
export function OpenRolesPage({ locale }) {
  const t = tr(locale);
  const [deptFilter, setDeptFilter] = useState('all');
  const [trackFilter, setTrackFilter] = useState('all');
  const [locFilter, setLocFilter] = useState('all');
  const [openRole, setOpenRole] = useState(CAREER_ROLES[0].id);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const dept = params.get('dept');
    const track = params.get('track');
    const loc = params.get('loc');
    const role = params.get('role');
    if (['quant', 'macro', 'fundamental', 'equity'].includes(dept)) setDeptFilter(dept);
    if (['fulltime', 'intern'].includes(track)) setTrackFilter(track);
    if (['beijing', 'hongkong', 'newyork'].includes(loc)) setLocFilter(loc);
    if (role && CAREER_ROLES.some(r => r.id === role)) setOpenRole(role);
  }, []);

  const filteredRoles = CAREER_ROLES.filter(r => {
    const deptOk = deptFilter === 'all' || r.department === deptFilter;
    const trackOk = trackFilter === 'all' || r.tracks.includes(trackFilter);
    const locOk = locFilter === 'all' || r.locations.includes(locFilter);
    return deptOk && trackOk && locOk;
  });

  useEffect(() => {
    if (filteredRoles.length > 0 && !filteredRoles.some(r => r.id === openRole)) {
      setOpenRole(filteredRoles[0].id);
    }
  }, [deptFilter, trackFilter, locFilter]);

  return (
    <div className="careers-portal">
      <section className="careers-portal-hero">
        <div className="wrap">
          <nav className="breadcrumbs breadcrumbs--light" aria-label={t('面包屑导航', 'Breadcrumb')}>
            <a href={route(locale)}>{t('首页', 'Home')}</a>
            <span aria-hidden="true">/</span>
            <a href={route(locale, 'culture')}>{pageInfo.culture[locale]}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{t('开放岗位', 'Open Roles')}</span>
          </nav>

          <div className="careers-portal-masthead">
            <div>
              <p className="phase-kicker">OPEN ROLES · HENGFENG CAPITAL</p>
              <h1>{t('开放岗位', 'Open Opportunities')}</h1>
              <p className="careers-portal-deck">
                {t(
                  '我们以严苛的研究标准招募具备独立思考能力与实证素养的宏观、基本面、权益及量化投研人才。按研究方向、岗位类型或工作地点筛选，点击岗位阅读完整职责并进入独立申请页提交履历。',
                  'We recruit independent thinkers across global macro, fundamental research, equities and quantitative investing. Filter by discipline, track or office hub to review full role mandates and submit your application directly.'
                )}
              </p>
            </div>

            <dl className="careers-portal-stats" aria-label={t('招聘概览', 'Recruiting overview')}>
              <div>
                <dt>{t('开放岗位', 'OPEN ROLES')}</dt>
                <dd>{CAREER_ROLES.length}</dd>
              </div>
              <div>
                <dt>{t('办公坐标', 'OFFICES')}</dt>
                <dd>{t('北京 · 香港 · 纽约', 'Beijing · Hong Kong · New York')}</dd>
              </div>
              <div>
                <dt>{t('招募方向', 'DISCIPLINES')}</dt>
                <dd>{t('全球宏观 · 量化 · 基本面 · 权益', 'Macro · Quant · Fundamental · Equity')}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="careers-board-section" aria-labelledby="open-roles-board-title">
        <div className="wrap">
          <h2 className="sr-only" id="open-roles-board-title">{t('岗位筛选与详情列表', 'Filter and browse open positions')}</h2>

          <div className="phase-role-filters" role="region" aria-label={t('筛选开放岗位', 'Filter open roles')}>
            <div className="phase-filter-group">
              <span>{t('职能方向', 'DISCIPLINE')}</span>
              <div>
                {[
                  ['all', t('全部', 'All')],
                  ['macro', t('全球宏观', 'Global Macro')],
                  ['quant', t('量化研究', 'Quantitative')],
                  ['fundamental', t('基本面研究', 'Fundamental')],
                  ['equity', t('权益投资', 'Equities')],
                ].map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    className={deptFilter === val ? 'is-active' : ''}
                    onClick={() => setDeptFilter(val)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="phase-filter-group">
              <span>{t('岗位类型', 'TRACK')}</span>
              <div>
                {[
                  ['all', t('全部', 'All')],
                  ['fulltime', t('全职', 'Full-Time')],
                  ['intern', t('实习生', 'Internship')],
                ].map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    className={trackFilter === val ? 'is-active' : ''}
                    onClick={() => setTrackFilter(val)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="phase-filter-group">
              <span>{t('工作地点', 'LOCATION')}</span>
              <div>
                {[
                  ['all', t('全部', 'All')],
                  ['beijing', t('北京', 'Beijing')],
                  ['hongkong', t('香港', 'Hong Kong')],
                  ['newyork', t('纽约（美国）', 'New York (US)')],
                ].map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    className={locFilter === val ? 'is-active' : ''}
                    onClick={() => setLocFilter(val)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="careers-board-count">
            {t(
              `当前显示 ${filteredRoles.length} / ${CAREER_ROLES.length} 个开放岗位`,
              `Showing ${filteredRoles.length} of ${CAREER_ROLES.length} open positions`
            )}
          </p>

          <div className="phase-role-list">
            {filteredRoles.length === 0 ? (
              <div className="phase-role-empty">
                <p>
                  {t(
                    '当前筛选条件下暂无对应岗位。您可重置筛选，或直接提交开放性申请向投研团队介绍您的研究背景。',
                    'No positions match your selected filters. Reset filters or submit a general application directly.'
                  )}
                </p>
                <div className="careers-empty-actions">
                  <button
                    type="button"
                    onClick={() => {
                      setDeptFilter('all');
                      setTrackFilter('all');
                      setLocFilter('all');
                    }}
                  >
                    {t('重置全部筛选', 'Reset filters')}
                  </button>
                  <a className="mlp-btn mlp-btn--dark" href={`${route(locale, 'apply')}?role=general`}>
                    <span>{t('开放性投递', 'General Application')}</span>
                    <Arrow />
                  </a>
                </div>
              </div>
            ) : (
              filteredRoles.map(roleItem => {
                const expanded = openRole === roleItem.id;
                return (
                  <article key={roleItem.id} className={`phase-role-item${expanded ? ' is-open' : ''}`}>
                    <button
                      type="button"
                      className="phase-role-trigger"
                      aria-expanded={expanded}
                      aria-controls={`role-panel-${roleItem.id}`}
                      onClick={() => setOpenRole(expanded ? '' : roleItem.id)}
                    >
                      <span className="phase-role-main">
                        <span className="phase-role-dept">{roleItem.departmentLabel[locale]}</span>
                        <strong>{roleItem.title[locale]}</strong>
                      </span>
                      <span className="phase-role-meta">
                        <span>{roleItem.trackLabel[locale]}</span>
                        <em>{roleItem.locationLabel[locale]}</em>
                      </span>
                      <span className="phase-role-plus" aria-hidden="true" />
                    </button>

                    <div id={`role-panel-${roleItem.id}`} className="phase-role-collapse" aria-hidden={!expanded}>
                      <div className="phase-role-body">
                        <p className="phase-role-summary">{roleItem.summary[locale]}</p>
                        <div className="phase-role-cols">
                          <div>
                            <h4>{t('你将参与的工作', 'What You Will Work On')}</h4>
                            <ul>
                              {roleItem.work[locale].map(line => (
                                <li key={line}>{line}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4>{t('我们期待的你', 'What We Look For')}</h4>
                            <ul>
                              {roleItem.lookingFor[locale].map(line => (
                                <li key={line}>{line}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <div className="phase-role-actions">
                          <a className="careers-solid-btn" href={`${route(locale, 'apply')}?role=${roleItem.id}`}>
                            <span>{t('申请此岗位', 'Apply for this role')}</span>
                            <Arrow />
                          </a>
                          <span className="phase-role-email-hint">
                            {t('或直接发送履历至 contact@hengfengcap.com', 'Or email your CV to contact@hengfengcap.com')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>

          <div className="careers-general-strip">
            <div>
              <p className="phase-kicker">GENERAL CONSIDERATION</p>
              <h3>{t('未看到完全匹配的头衔？欢迎直接发起开放性投递。', 'Do not see an exact title? Submit a general candidacy.')}</h3>
              <p>
                {t(
                  '对于具备突出宏观洞察、深厚产业链一线研究能力或顶尖数理建模素养的候选人，恒峰资本始终保持长期开放对话。',
                  'For exceptional macro thinkers, field fundamental analysts and quantitative researchers, our door remains open year-round.'
                )}
              </p>
            </div>
            <a className="careers-solid-btn" href={`${route(locale, 'apply')}?role=general`}>
              <span>{t('前往独立申请页', 'Open Application Portal')}</span>
              <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section className="phase-hiring phase-section" aria-labelledby="roles-hiring-title">
        <div className="wrap">
          <div className="phase-heading">
            <div>
              <p className="phase-kicker">HOW WE HIRE</p>
              <h2 id="roles-hiring-title">{t('交流与评估流程', 'The Hiring Experience')}</h2>
            </div>
            <p>
              {t(
                '透明、直接、以真实问题为核心。整个过程由投研与工程团队直接参与，重视深度思考而非应试技巧。',
                'Direct, transparent and centered on real problems—led by researchers and engineers who value depth of thought over rehearsed answers.'
              )}
            </p>
          </div>
          <div className="phase-hiring-grid">
            {HIRING_STEPS.map(s => (
              <article key={s.code}>
                <p className="phase-hiring-step">
                  <span>{s.step}</span>
                  <em>{s.code}</em>
                </p>
                <h3>{s.title[locale]}</h3>
                <p>{s.body[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* =========================================================================
   LAYER 3: Dedicated Distraction-Free Application Page (/zh/apply/ & /en/apply/)
   Inspired by Two Sigma (persistent role dossier) + Point72 (checklist) + Citadel
   ========================================================================= */
const GENERAL_ROLE = {
  id: 'general',
  departmentLabel: { zh: '开放性投递', en: 'General Consideration' },
  title: { zh: '开放性投研与量化申请', en: 'General Research & Quantitative Candidacy' },
  trackLabel: { zh: '全职 / 实习生', en: 'Full-Time / Internship' },
  locationLabel: { zh: '北京 · 香港 · 纽约（美国）', en: 'Beijing · Hong Kong · New York (US)' },
  tracks: ['fulltime', 'intern'],
  locations: ['beijing', 'hongkong', 'newyork'],
  summary: {
    zh: '面向全球宏观、量化研究、基本面产业研究与核心工程背景的长期优秀候选人。投研与招募团队将直接审阅您的背景并与匹配方向负责人对接。',
    en: 'For strong candidates across global macro, quantitative research, primary industry research and core systems engineering. Reviewed directly by our research and recruiting team.',
  },
};

export function CareerApplyPage({ locale }) {
  const t = tr(locale);
  const allSelectableRoles = [...CAREER_ROLES, GENERAL_ROLE];

  const [roleId, setRoleId] = useState(CAREER_ROLES[0].id);
  const [stage, setStage] = useState(CAREER_ROLES[0].tracks[0]);
  const [locationPref, setLocationPref] = useState(CAREER_ROLES[0].locations[0]);
  const [school, setSchool] = useState('');
  const [degree, setDegree] = useState('master');
  const [cvFile, setCvFile] = useState(null);
  const [cvError, setCvError] = useState('');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState(null);

  const fileInputRef = useRef(null);
  const requestId = useRef(null);
  const pending = useRef(false);

  const stageLabels = {
    fulltime: t('全职', 'Full-Time'),
    intern: t('实习生', 'Internship'),
  };
  const locationLabels = {
    beijing: t('北京', 'Beijing'),
    hongkong: t('香港', 'Hong Kong'),
    newyork: t('纽约（美国）', 'New York (US)'),
  };
  const degreeOptions = [
    ['phd', t('博士（PhD）', 'PhD / Doctorate')],
    ['master', t('硕士（Master）', 'Master’s Degree')],
    ['bachelor', t('本科（Bachelor）', 'Bachelor’s Degree')],
    ['other', t('其他', 'Other')],
  ];

  const activeRole = allSelectableRoles.find(r => r.id === roleId) || CAREER_ROLES[0];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramRole = params.get('role');
    if (paramRole && allSelectableRoles.some(r => r.id === paramRole)) {
      const found = allSelectableRoles.find(r => r.id === paramRole);
      setRoleId(found.id);
      setStage(found.tracks[0]);
      setLocationPref(found.locations[0]);
    }
  }, []);

  const handleRoleSwitch = nextId => {
    const found = allSelectableRoles.find(r => r.id === nextId);
    if (!found) return;
    setRoleId(found.id);
    if (!found.tracks.includes(stage)) setStage(found.tracks[0]);
    if (!found.locations.includes(locationPref)) setLocationPref(found.locations[0]);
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

  async function submitApplication(event) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const values = new FormData(form);
    const applicantName = String(values.get('name') ?? '').trim();
    const applicantEmail = String(values.get('email') ?? '').trim();
    const rawNote = String(values.get('note') ?? '').trim();
    const stageLabel = stageLabels[stage] || stage;
    const locLabel = locationLabels[locationPref] || locationPref;
    const degreeLabel = degreeOptions.find(([v]) => v === degree)?.[1] || degree;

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
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          id: requestId.current,
          name: applicantName,
          email: applicantEmail,
          role: activeRole.id,
          roleLabel: activeRole.title[locale],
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
        if (appResult.ok === true) storedWithCv = true;
      } else if (appRes.status !== 404 && appRes.status !== 405) {
        if (appRes.status === 400 || appRes.status === 413) throw new Error('invalid');
        throw new Error('unavailable');
      }

      if (!storedWithCv) {
        const prefixParts = [t('人才投递', 'Careers'), activeRole.title[locale], stageLabel, locLabel];
        if (school.trim()) prefixParts.push(`${t('学校', 'School')}: ${school.trim()}`);
        if (degreeLabel) prefixParts.push(`${t('学历', 'Degree')}: ${degreeLabel}`);
        if (cvFile?.name) prefixParts.push(`CV: ${cvFile.name}`);
        const composed = `[${prefixParts.join(' | ')}]\n${rawNote || (cvFile?.name ? t(`已附简历：${cvFile.name}`, `Attached CV: ${cvFile.name}`) : '')}`
          .trim()
          .slice(0, 500);

        const fallbackRes = await fetch(`${baseApi}/api/contact`, {
          method: 'POST',
          credentials: 'omit',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            id: requestId.current,
            name: applicantName,
            email: applicantEmail,
            inquiry: composed,
            locale,
          }),
        });
        const fallbackJson = await fallbackRes.json();
        if (!fallbackRes.ok || fallbackJson.ok !== true) {
          if (fallbackRes.status === 400) throw new Error('invalid');
          throw new Error('unavailable');
        }
      }

      setSubmittedSummary({
        name: applicantName,
        roleTitle: activeRole.title[locale],
        locationLabel: locLabel,
        cvName: cvFile?.name || '',
        storedWithCv,
      });
      form.reset();
      setSchool('');
      clearCv();
      requestId.current = null;
      setStatus('sent');
    } catch (caught) {
      if (caught.message === 'invalid') {
        setError(t('请检查姓名、电子邮箱及必填字段格式。', 'Please check your name, email address and required fields.'));
      } else {
        setError(
          t(
            '在线提交通道暂时不可用，您可直接发送简历至 contact@hengfengcap.com。',
            'The online portal is temporarily unavailable. You may email your resume directly to contact@hengfengcap.com.'
          )
        );
      }
      setStatus('error');
    } finally {
      window.clearTimeout(timeout);
      pending.current = false;
    }
  }

  return (
    <div className="careers-apply-page">
      <section className="careers-apply-hero">
        <div className="wrap">
          <nav className="breadcrumbs breadcrumbs--light" aria-label={t('面包屑导航', 'Breadcrumb')}>
            <a href={route(locale)}>{t('首页', 'Home')}</a>
            <span aria-hidden="true">/</span>
            <a href={route(locale, 'culture')}>{pageInfo.culture[locale]}</a>
            <span aria-hidden="true">/</span>
            <a href={route(locale, 'open-roles')}>{t('开放岗位', 'Open Roles')}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{t('在线申请', 'Apply')}</span>
          </nav>

          <p className="phase-kicker">CANDIDATE APPLICATION · CONFIDENTIAL</p>
          <h1>{t('岗位在线申请', 'Submit Your Application')}</h1>
          <p className="careers-apply-deck">
            {t(
              '本申请通道专用于投研与量化人才投递，所有候选人资料均由投研及招募团队严格保密审阅。',
              'This dedicated portal is exclusively for research and quantitative candidates. All submissions are reviewed confidentially by our recruiting and investment teams.'
            )}
          </p>
        </div>
      </section>

      <section className="careers-apply-body">
        <div className="wrap careers-apply-grid">
          {/* Left Sticky Role Dossier & Checklist (Two Sigma × Point72) */}
          <aside className="apply-sidebar" aria-label={t('岗位摘要与材料清单', 'Role summary and checklist')}>
            <div className="apply-dossier-card">
              <div className="apply-role-switcher">
                <label htmlFor="apply-role-select">{t('当前申请岗位', 'SELECTED POSITION')}</label>
                <select
                  id="apply-role-select"
                  value={activeRole.id}
                  onChange={e => handleRoleSwitch(e.target.value)}
                >
                  {allSelectableRoles.map(item => (
                    <option key={item.id} value={item.id}>
                      {item.title[locale]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="apply-dossier-meta">
                <p className="apply-dossier-dept">{activeRole.departmentLabel[locale]}</p>
                <h2>{activeRole.title[locale]}</h2>
                <dl className="apply-dossier-facts">
                  <div>
                    <dt>{t('岗位类型', 'TRACK')}</dt>
                    <dd>{activeRole.trackLabel[locale]}</dd>
                  </div>
                  <div>
                    <dt>{t('开放地点', 'LOCATIONS')}</dt>
                    <dd>{activeRole.locationLabel[locale]}</dd>
                  </div>
                </dl>
                <p className="apply-dossier-summary">{activeRole.summary[locale]}</p>
              </div>

              <a className="apply-back-roles" href={`${route(locale, 'open-roles')}?role=${activeRole.id}`}>
                <span>{t('查看完整岗位职责（JD）', 'Review full job description')}</span>
                <Arrow />
              </a>
            </div>

            <div className="apply-checklist">
              <p className="phase-kicker">APPLICATION CHECKLIST</p>
              <h3>{t('申请材料清单', 'Before You Apply')}</h3>
              <ul>
                <li>
                  <span>01</span>
                  <div>
                    <strong>{t('个人履历（CV / Resume）', 'Curriculum Vitae / Resume')}</strong>
                    <p>{t('建议上传中英文 PDF 或 Word 文件（5 MB 以内），清晰呈现学术、竞赛或买方实盘/研究经历。', 'PDF or Word file (up to 5 MB) outlining academic, research or buy-side experience.')}</p>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <strong>{t('院校与任职背景', 'Academic & Institutional Background')}</strong>
                    <p>{t('注明当前就读院校或任职机构及最高学历。', 'Include your current university or institution and highest completed or ongoing degree.')}</p>
                  </div>
                </li>
                <li>
                  <span>03</span>
                  <div>
                    <strong>{t('代表性研究简述（选填）', 'Brief Research Note (Optional)')}</strong>
                    <p>{t('可用数句话概括您最引以为傲的一篇宏观分析、产业深研或量化建模工作。', 'Optionally share a concise note on a macro thesis, field study or quantitative model you built.')}</p>
                  </div>
                </li>
              </ul>

              <p className="apply-privacy-footnote">
                {t(
                  '您提交的申请资料与简历文件仅用于恒峰资本内部人才评估，严格保密留存 60 天后自动清理，绝不对外披露。如需邮件补充材料，可发送至 ',
                  'Submitted materials and resumes are used solely for internal candidate evaluation, retained confidentially for 60 days, and never shared externally. For supplementary material, email '
                )}
                <a href="mailto:contact@hengfengcap.com">contact@hengfengcap.com</a>
                {t('。', '.')}
              </p>
            </div>
          </aside>

          {/* Right Distraction-Free Application Form */}
          <div className="apply-form-panel">
            {status === 'sent' && submittedSummary ? (
              <div className="apply-success" role="status" aria-live="polite">
                <p className="phase-kicker">APPLICATION RECEIVED</p>
                <h2>{t('感谢您申请恒峰资本', 'Thank you for applying to Hengfeng Capital')}</h2>
                <p className="apply-success-lead">
                  {t(
                    `${submittedSummary.name}，我们已收到您针对「${submittedSummary.roleTitle}（${submittedSummary.locationLabel}）」提交的申请材料${submittedSummary.cvName ? `（含简历：${submittedSummary.cvName}）` : ''}。`,
                    `${submittedSummary.name}, we have received your application for ${submittedSummary.roleTitle} (${submittedSummary.locationLabel})${submittedSummary.cvName ? ` with resume (${submittedSummary.cvName})` : ''}.`
                  )}
                </p>
                <p className="apply-success-body">
                  {t(
                    '招募与投研团队会认真审阅每一份投递。由于申请量较大，如您的研究背景与当前开放需求匹配，我们将通过邮件与您取得联系。',
                    'Our recruiting and research teams review every submission carefully. Due to volume, we will reach out by email if your background aligns with current team needs.'
                  )}
                </p>
                <div className="apply-success-actions">
                  <a className="mlp-btn mlp-btn--dark" href={route(locale, 'open-roles')}>
                    <span>{t('返回开放岗位', 'Back to Open Roles')}</span>
                    <Arrow />
                  </a>
                  <button
                    type="button"
                    className="apply-reset-btn"
                    onClick={() => {
                      setStatus('idle');
                      setSubmittedSummary(null);
                    }}
                  >
                    {t('继续申请其他岗位', 'Apply for another role')}
                  </button>
                </div>
              </div>
            ) : (
              <form className="apply-form" onSubmit={submitApplication} noValidate>
                <div className="apply-form-section">
                  <p className="apply-step-label">01 · {t('意向选择', 'PREFERENCES')}</p>

                  <div className="apply-pill-row">
                    <div className="apply-field">
                      <span className="apply-field-label">{t('意向工作地点', 'Preferred Office Location')} *</span>
                      <div className="apply-pills" role="radiogroup" aria-label={t('意向工作地点', 'Preferred office location')}>
                        {activeRole.locations.map(loc => (
                          <button
                            key={loc}
                            type="button"
                            role="radio"
                            aria-checked={locationPref === loc}
                            className={locationPref === loc ? 'is-active' : ''}
                            onClick={() => setLocationPref(loc)}
                          >
                            {locationLabels[loc]}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="apply-field">
                      <span className="apply-field-label">{t('岗位类型', 'Position Track')} *</span>
                      <div className="apply-pills" role="radiogroup" aria-label={t('岗位类型', 'Position track')}>
                        {activeRole.tracks.map(tk => (
                          <button
                            key={tk}
                            type="button"
                            role="radio"
                            aria-checked={stage === tk}
                            className={stage === tk ? 'is-active' : ''}
                            onClick={() => setStage(tk)}
                          >
                            {stageLabels[tk]}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="apply-form-section">
                  <p className="apply-step-label">02 · {t('候选人信息', 'CANDIDATE DETAILS')}</p>

                  <div className="apply-two-col">
                    <label className="apply-field">
                      <span className="apply-field-label">{t('姓名', 'Full Name')} *</span>
                      <input
                        name="name"
                        type="text"
                        required
                        maxLength={80}
                        autoComplete="name"
                        placeholder={t('请输入您的姓名', 'Your full name')}
                      />
                    </label>

                    <label className="apply-field">
                      <span className="apply-field-label">{t('电子邮箱', 'Email Address')} *</span>
                      <input
                        name="email"
                        type="email"
                        required
                        maxLength={120}
                        autoComplete="email"
                        placeholder="name@example.com"
                      />
                    </label>
                  </div>

                  <div className="apply-two-col">
                    <label className="apply-field">
                      <span className="apply-field-label">{t('当前学校 / 任职机构', 'Current School / Institution')} *</span>
                      <input
                        name="school"
                        type="text"
                        required
                        maxLength={120}
                        value={school}
                        onChange={e => setSchool(e.target.value)}
                        placeholder={t('例如：清华大学 / 某买方机构', 'e.g. Columbia University / Buy-side firm')}
                      />
                    </label>

                    <label className="apply-field">
                      <span className="apply-field-label">{t('最高学历', 'Highest Degree')} *</span>
                      <select
                        name="degree"
                        value={degree}
                        onChange={e => setDegree(e.target.value)}
                      >
                        {degreeOptions.map(([val, label]) => (
                          <option key={val} value={val}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>

                <div className="apply-form-section">
                  <p className="apply-step-label">03 · {t('履历与研究背景', 'RESUME & RESEARCH PROFILE')}</p>

                  <div className="apply-field">
                    <span className="apply-field-label">{t('上传个人简历（CV / Resume）', 'Attach Resume / CV')}</span>
                    <div className={`apply-cv-box${cvFile ? ' has-file' : ''}`}>
                      <input
                        ref={fileInputRef}
                        id="apply-cv-input"
                        type="file"
                        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        onChange={handleCvChange}
                        className="apply-cv-native"
                      />
                      {cvFile ? (
                        <div className="apply-cv-selected">
                          <div>
                            <strong>{cvFile.name}</strong>
                            <span>{formatFileSize(cvFile.size)}</span>
                          </div>
                          <button type="button" onClick={clearCv}>
                            {t('移除', 'Remove')}
                          </button>
                        </div>
                      ) : (
                        <label htmlFor="apply-cv-input" className="apply-cv-trigger">
                          <strong>{t('选择 PDF 或 Word 简历文件', 'Select PDF or Word resume file')}</strong>
                          <span>{t('支持 .pdf / .doc / .docx，文件大小 ≤ 5 MB', 'Accepts .pdf, .doc, .docx up to 5 MB')}</span>
                        </label>
                      )}
                    </div>
                    {cvError && <p className="apply-field-error" role="alert">{cvError}</p>}
                  </div>

                  <label className="apply-field">
                    <span className="apply-field-label">{t('研究背景与补充说明（选填）', 'Research Background / Note (Optional)')}</span>
                    <textarea
                      name="note"
                      rows={5}
                      maxLength={380}
                      placeholder={t(
                        '简述您的核心研究方向、代表性模型/宏观分析或可到岗时间……',
                        'Briefly highlight your primary research focus, representative work or availability...'
                      )}
                    />
                  </label>
                </div>

                {error && (
                  <p className="apply-submit-error" role="alert">
                    {error}
                  </p>
                )}

                <div className="apply-submit-bar">
                  <button type="submit" className="apply-submit-btn" disabled={status === 'sending'}>
                    <span>{status === 'sending' ? t('正在提交申请…', 'Submitting application…') : t('提交岗位申请', 'Submit Application')}</span>
                    <Arrow />
                  </button>
                  <span className="apply-submit-note">
                    {t('提交即表示您知悉并同意我们的', 'By submitting, you acknowledge our ')}
                    <a href={route(locale, 'legal')}>{t('法律与隐私声明', 'Legal & Privacy Notice')}</a>
                    {t('。', '.')}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
