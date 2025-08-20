let deferredPrompt;
const tabs = document.querySelectorAll('.tab');
const screens = document.querySelectorAll('[data-screen]');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  const installBtn = document.getElementById('installBtn');
  if (installBtn) installBtn.style.display = 'inline-block';
});

function showScreen(name){
  screens.forEach(s => s.style.display = (s.dataset.screen === name ? 'block':'none'));
  tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  history.replaceState({}, '', `#${name}`);
}
tabs.forEach(t => t.addEventListener('click', () => showScreen(t.dataset.tab)));
showScreen(location.hash?.replace('#','') || 'home');

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js', { scope:'./' }).catch(console.error);
  });
}

// Link buttons
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-url]');
  if (btn) {
    const url = btn.getAttribute('data-url');
    window.open(url, '_blank');
  }
});

// Simple calculator
function parseNum(v){ return Number(String(v).replace(/,/g,'')) || 0; }
document.getElementById('calc-run')?.addEventListener('click', () => {
  const a = parseNum(document.getElementById('calc-a').value);
  const b = parseNum(document.getElementById('calc-b').value);
  const op = document.getElementById('calc-op').value;
  let res = 0;
  if(op==='+') res = a+b;
  else if(op==='-') res = a-b;
  else if(op==='*') res = a*b;
  else if(op==='/') res = b!==0 ? a/b : '0으로 나눌 수 없습니다';
  document.getElementById('calc-out').textContent = String(res);
});

// Profit calculator (selling price - purchase price - fees)
document.getElementById('profit-run')?.addEventListener('click', () => {
  const buy = parseNum(document.getElementById('profit-buy').value);
  const sell = parseNum(document.getElementById('profit-sell').value);
  const fee = parseNum(document.getElementById('profit-fee').value);
  const profit = sell - buy - fee;
  const roi = buy ? (profit / buy * 100) : 0;
  document.getElementById('profit-out').innerHTML = `이익: ${profit.toLocaleString()} (ROI: ${roi.toFixed(2)}%)`;
});

// "Average price" mock search (placeholder for GPT)
document.getElementById('avg-run')?.addEventListener('click', () => {
  const q = document.getElementById('avg-q').value.trim();
  const out = document.getElementById('avg-out');
  if(!q){ out.textContent = '검색어를 입력하세요.'; return; }
  out.innerHTML = `
    <b>검색어</b>: ${q}<br>
    <small>샘플 응답: 실제 평균 시세 연동 자리 (현재는 예시 텍스트)</small><br>
    · 최근 거래가(예시): 35,000원 ~ 42,000원<br>
    · 평균(예시): 38,500원<br>
  `;
});