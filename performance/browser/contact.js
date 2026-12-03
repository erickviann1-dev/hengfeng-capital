const requests = new WeakMap();
export async function submitContact(form) {
  if (form.dataset.sending === 'true' || !form.reportValidity()) return;
  const zh = document.documentElement.lang.startsWith('zh');
  let status = form.querySelector('[data-form-status]');
  if (!status) { status = document.createElement('p'); status.dataset.formStatus = ''; status.setAttribute('role', 'status'); form.append(status); }
  if (location.protocol === 'file:' || document.documentElement.dataset.hfPreview === 'true') {
    status.textContent = zh ? '本地预览：表单校验通过，未发送任何信息。' : 'Local preview: validation passed. No information was sent.'; return;
  }
  const data = new FormData(form), fields = [...form.querySelectorAll('button,input,textarea')];
  const id = requests.get(form) || crypto.randomUUID(); requests.set(form, id);
  form.dataset.sending = 'true'; form.setAttribute('aria-busy', 'true'); fields.forEach(field => field.disabled = true);
  status.textContent = zh ? '正在提交' : 'Submitting';
  const controller = new AbortController(), timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch('https://analytics.hengfengcap.com/api/contact', { method: 'POST', credentials: 'omit', signal: controller.signal,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ id, name: String(data.get('name') || '').trim(), email: String(data.get('email') || '').trim(), inquiry: String(data.get('inquiry') || '').trim(), locale: zh ? 'zh' : 'en' }) });
    const result = await response.json(); if (!response.ok || result.ok !== true) throw new Error('unavailable');
    form.reset(); requests.delete(form); status.textContent = zh ? '您的信息已收到。感谢您的关注。' : 'Your details have been received. Thank you for your interest.';
  } catch { status.textContent = zh ? '暂时无法提交，请稍后重试。' : 'We could not submit your details. Please try again shortly.'; }
  finally { clearTimeout(timeout); form.dataset.sending = 'false'; form.setAttribute('aria-busy', 'false'); fields.forEach(field => field.disabled = false); }
  form.addEventListener('input', () => requests.delete(form), { once: true });
}
