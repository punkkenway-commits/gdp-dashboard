const setLang = (lang) => {
  document.querySelectorAll('.i18n').forEach(el=>{
    const val = el.getAttribute(`data-${lang}`);
    if (val) el.textContent = val;
  });
  document.documentElement.lang = (lang==='ar')?'ar':'en';
  document.documentElement.dir = (lang==='ar')?'rtl':'ltr';
  document.getElementById('btn-ar').classList.toggle('active', lang==='ar');
  document.getElementById('btn-en').classList.toggle('active', lang==='en');
};
document.getElementById('btn-ar').onclick=()=>setLang('ar');
document.getElementById('btn-en').onclick=()=>setLang('en');
setLang('ar');

const apiInput = document.getElementById('api-url');
const fileInput = document.getElementById('file-input');
const statusEl = document.getElementById('status');
const recsEl = document.getElementById('recs');
const extractedEl = document.getElementById('extracted');

document.getElementById('clear').onclick = ()=>{
  statusEl.textContent = "";
  recsEl.innerHTML = "";
  extractedEl.value = "";
  fileInput.value = "";
};

document.getElementById('analyze').onclick = async ()=>{
  const url = apiInput.value.trim();
  if (!url) {
    statusEl.textContent = "أدخل رابط API صالح (مثال: https://your-api/api/analyze)";
    return;
  }
  const files = Array.from(fileInput.files || []);
  if (!files.length) {
    statusEl.textContent = "ارفع ملفاتك أولاً / Please upload files first.";
    return;
  }

  const fd = new FormData();
  files.forEach(f => fd.append("files", f, f.name));

  statusEl.textContent = "جاري الإرسال والتحليل...";
  recsEl.innerHTML = "";
  extractedEl.value = "";

  try {
    const resp = await fetch(url, { method: "POST", body: fd });
    if (!resp.ok) {
      const t = await resp.text();
      throw new Error(`HTTP ${resp.status}: ${t}`);
    }
    const data = await resp.json();
    (data.recommendations||[]).forEach(r=>{
      const li = document.createElement('li'); li.textContent = r; recsEl.appendChild(li);
    });
    extractedEl.value = data.extracted || "";
    statusEl.textContent = "تم / Done.";
  } catch (e) {
    statusEl.textContent = "خطأ: " + e.message;
  }
};
