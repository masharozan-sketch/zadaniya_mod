const form = document.querySelector('.formly');

const regLogin = document.querySelector('#reg_login');
const auLogin = document.querySelector('#au_login');


if (regLogin) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const v = {
      login: document.querySelector('#reg_login').value.trim(),
      password: document.querySelector('#reg_password').value,
      full_name: document.querySelector('#reg_fio').value.trim(),
      phone: document.querySelector('#reg_phone').value.trim(),
      email: document.querySelector('#reg_email').value.trim()
    };

    if (!/^[a-zA-Z0-9]{6,}$/.test(v.login)) return alert('Логин: латиница и цифры, ≥6');
    if (v.password.length < 8) return alert('Пароль: минимум 8 символов');
    if (!/^[А-Яа-яЁё\s]+$/.test(v.full_name)) return alert('ФИО: только кириллица');
    if (!/^8\(\d{3}\)\d{3}-\d{2}-\d{2}$/.test(v.phone)) return alert('Телефон: 8(XXX)XXX-XX-XX');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return alert('Email неверный');

    try {
      const r = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(v)
      });
      const d = await r.json();
      if (!r.ok) return alert(d.error || 'Ошибка');
      alert(`Вы успешно зарегистрировались, ${v.full_name}!`);
      location.href = 'au.html';
    } catch {
      alert('Сервер недоступен');
    }
  });
}


if (auLogin) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const login = document.querySelector('#au_login').value.trim();
    const password = document.querySelector('#au_password').value;

    if (!login) return alert('Введите логин');
    if (!password) return alert('Введите пароль');

    try {
      const r = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ login, password })
      });
      const d = await r.json();
      if (!r.ok) return alert(d.error || 'Ошибка');
      alert('Вы вошли!');
    } catch {
      alert('Сервер недоступен');
    }
  });
}