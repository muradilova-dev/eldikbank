function toggleTheme() {
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
  document.getElementById('themeBtn').innerHTML = document.body.classList.contains('dark') ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

function toggleLang() {
  const btn = document.getElementById('langBtn');
  const newLang = btn.textContent === 'РУ' ? 'КЫ' : 'РУ';
  btn.textContent = newLang;
  localStorage.setItem('lang', newLang);
  
  document.querySelectorAll('[data-ky]').forEach(el => {
    el.textContent = newLang === 'КЫ' ? el.dataset.ky : el.dataset.ru;
  });
}

function openBiometry() {
  document.getElementById('bioModal').style.display = 'flex';
}

function giveMoney() {
  alert('Готово! 85 000 сом зачислены на вашу карту ElBank');
  document.getElementById('getMoneyBtn').textContent = 'Зачислено!';
  document.getElementById('getMoneyBtn').style.background = '#00A65A';
  document.getElementById('getMoneyBtn').disabled = true;
  document.getElementById('bioModal').style.display = 'none';
}

document.addEventListener('DOMContentLoaded', () => {
  // Тема
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    document.getElementById('themeBtn').innerHTML = '<i class="fas fa-sun"></i>';
  }

  // Язык
  const savedLang = localStorage.getItem('lang') || 'РУ';
  document.getElementById('langBtn').textContent = savedLang;
  toggleLang(); // применить
});