export function openPrivacy(zh) {
  let dialog = document.querySelector('.legal-native');
  if (!dialog) {
    dialog = document.createElement('dialog'); dialog.className = 'legal-native'; dialog.setAttribute('aria-labelledby', 'hf-privacy-title');
    const box = document.createElement('div'); box.className = 'dialog';
    const button = document.createElement('button'); button.className = 'dialog-close'; button.textContent = '×'; button.setAttribute('aria-label', zh ? '关闭' : 'Close');
    button.addEventListener('click', () => dialog.close()); box.append(button);
    const heading = document.createElement('h2'); heading.id = 'hf-privacy-title'; heading.textContent = zh ? '隐私说明' : 'Privacy Notice'; box.append(heading);
    const paragraphs = zh ? [
      '我们仅收集您通过联系表单主动提交的姓名、邮箱和联系事项，用于回应您的联系请求。本网站不设账户注册或线上认购功能。',
      '为了解网站使用情况并维护安全与稳定运行，我们会记录访问时间、浏览页面、来源页面、停留时长、阅读深度、设备信息、IP 地址及由网络服务提供的概略地区。详细访问记录保存 90 天，仅用于网站分析、运行维护与安全防护，不用于出售或建立广告画像。',
      '我们使用本地浏览器标识区分访问次数，不设置广告追踪用途的第三方 Cookie。请勿通过非正式渠道发送身份证明、账户资料或其他敏感信息。'
    ] : [
      'We collect only the name, email address and enquiry you choose to submit through the contact form, to respond to your request. This website does not offer account registration or online subscriptions.',
      'To understand website use and maintain security and reliable operation, we record visit time, pages viewed, referring page, time spent, reading depth, device information, IP address and approximate location supplied by the network service. Detailed visit records are retained for 90 days and used only for website analytics, operations and security, not for sale or advertising profiles.',
      'We use a local browser identifier to distinguish visits and do not set third-party cookies for advertising tracking. Please do not send identification, account details or other sensitive information through unofficial channels.'
    ];
    paragraphs.forEach(text => { const p = document.createElement('p'); p.textContent = text; box.append(p); });
    dialog.append(box); document.body.append(dialog); dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  }
  dialog.showModal();
}
