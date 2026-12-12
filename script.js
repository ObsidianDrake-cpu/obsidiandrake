// ===== Firebase =====
const firebaseConfig = {
    apiKey: "ВПИШИ",
    authDomain: "ВПИШИ",
    databaseURL: "https://obsidiandrake-52a73-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "obsidiandrake",
    storageBucket: "ВПИШИ",
    messagingSenderId: "ВПИШИ",
    appId: "ВПИШИ"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();
const chatRef = db.ref('chat');
const usersRef = db.ref('users');
const reportsRef = db.ref('reports');
const onlineRef = db.ref('online');

// ===== Вайтлист =====
const allowedNicks = [
    "NK_BLACKANGEL", "KAVAAPARAT_GPOALT", "MER3OST", "SAINE",
    "MANICMIDAS", "KOT", "MHAXIE"
];

// ===== Роли =====
const LEADER_NICK = "NK_BLACKANGEL";
const CO_LEADER_NICKS = ["MER3OST", "KAVAAPARAT_GPOALT", "SAINE", "MANICMIDAS"];

function getNickClass(nick) {
    if (nick === LEADER_NICK) return "leader";
    if (CO_LEADER_NICKS.includes(nick)) return "coleader";
    return "member";
}

function getRoleName(nick) {
    if (nick === LEADER_NICK) return "Лидер";
    if (CO_LEADER_NICKS.includes(nick)) return "Со-лидер";
    return "Участник";
}

// ===== Админ-пароль (ЗАМЕНИ на свой!) =====
const ADMIN_PASS = "DRAGON-2024";

// ===== Элементы =====
const loginForm = document.getElementById('loginForm');
const clanPage = document.getElementById('clanPage');
const adminPage = document.getElementById('adminPage');
const adminLogin = document.getElementById('adminLogin');
const adminPanel = document.getElementById('adminPanel');
const adminPass = document.getElementById('adminPass');
const adminLoginBtn = document.getElementById('adminLoginBtn');
const adminReports = document.getElementById('adminReports');
const adminInfo = document.getElementById('adminInfo');
const errorMsg = document.getElementById('errorMsg');
const successMsg = document.getElementById('successMsg');
const submitBtn = document.getElementById('submitBtn');
const backBtn = document.getElementById('backBtn');
const forgotBtn = document.getElementById('forgotBtn');
const messages = document.getElementById('messages');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const passwordInput = document.getElementById('passwordInput');
const membersList = document.getElementById('membersList');
const onlineCount = document.getElementById('onlineCount');

let currentNick = null;
let currentOnlineRef = null;

// Хеш пароля (SHA-256)
async function hashPassword(p) {
    if (window.crypto && crypto.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(p));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 0;
    for (let i = 0; i < p.length; i++) { h = (h * 31 + p.charCodeAt(i)) | 0; }
    return 'fb' + (h + 2147483647).toString(16);
}

// Показать только одну из трёх страниц
function showPage(page) {
    loginForm.classList.toggle('hidden', page !== 'login');
    clanPage.classList.toggle('hidden', page !== 'clan');
    adminPage.classList.toggle('hidden', page !== 'admin');
}

// Пометить себя как онлайн (и автоудаление при закрытии страницы)
function goOnline(nick) {
    if (currentOnlineRef) {
        currentOnlineRef.onDisconnect().cancel();
        currentOnlineRef.remove();
    }
    currentOnlineRef = onlineRef.child(nick);
    currentOnlineRef.set(true);
    currentOnlineRef.onDisconnect().remove();
}

// ===== Список участников =====
function renderMembers(online) {
    membersList.innerHTML = '';
    let onlineTotal = 0;

    allowedNicks.forEach(nick => {
        const isOnline = !!(online && online[nick]);
        if (isOnline) onlineTotal++;

        const row = document.createElement('div');
        row.className = 'member-row' + (isOnline ? ' online' : '');

        const dot = document.createElement('span');
        dot.className = 'member-dot';

        const name = document.createElement('span');
        name.className = 'msg-nick ' + getNickClass(nick);
        name.textContent = nick;

        const role = document.createElement('span');
        role.className = 'member-role';
        role.textContent = getRoleName(nick);

        row.appendChild(dot);
        row.appendChild(name);
        row.appendChild(role);

        if (nick === currentNick) {
            const you = document.createElement('span');
            you.className = 'member-you';
            you.textContent = '(ты)';
            row.appendChild(you);
        }

        membersList.appendChild(row);
    });

    onlineCount.textContent = onlineTotal + '/' + allowedNicks.length;
}

onlineRef.on('value', (snap) => {
    renderMembers(snap.val());
});

// ===== Навигация =====
function showClanPage() {
    showPage('clan');
}

function logout() {
    if (currentOnlineRef) {
        currentOnlineRef.onDisconnect().cancel();
        currentOnlineRef.remove();
        currentOnlineRef = null;
    }
    localStorage.removeItem('drakeNick');
    currentNick = null;
    passwordInput.value = '';
    forgotBtn.classList.add('hidden');
    successMsg.textContent = '';
    errorMsg.textContent = '';
    showPage('login');
}

function enterClan(nick) {
    currentNick = nick;
    localStorage.setItem('drakeNick', nick);
    goOnline(nick);
    showClanPage();
}

// ===== Кнопка «Вступить» =====
submitBtn.addEventListener('click', async () => {
    const nick = document.getElementById('nickname').value.trim().toUpperCase();
    const pass = passwordInput.value;

    if (!nick) {
        errorMsg.textContent = 'Введи ник.';
        return;
    }
    if (!allowedNicks.includes(nick)) {
        errorMsg.textContent = 'Этого ника нет в списке. Доступ запрещён.';
        document.getElementById('nickname').value = '';
        return;
    }
    if (pass.length < 4) {
        errorMsg.textContent = 'Пароль — минимум 4 символа.';
        return;
    }

    submitBtn.disabled = true;
    errorMsg.textContent = '';
    forgotBtn.classList.add('hidden');

    try {
        const h = await hashPassword(pass);
        const snap = await usersRef.child(nick).once('value');

        if (snap.exists()) {
            if (snap.val().passHash !== h) {
                errorMsg.textContent = 'Неверный пароль.';
                passwordInput.value = '';
                forgotBtn.classList.remove('hidden');
                return;
            }
            enterClan(nick);
        } else {
            const result = await usersRef.child(nick).transaction(cur => {
                if (cur === null) {
                    return { passHash: h, created: Date.now() };
                }
                return;
            });
            if (result.committed) {
                enterClan(nick);
            } else {
                errorMsg.textContent = 'Ник только что занял кто-то другой.';
            }
        }
    } catch (e) {
        errorMsg.textContent = 'Не удалось войти. Проверь интернет и попробуй ещё раз.';
    } finally {
        submitBtn.disabled = false;
    }
});

// ===== Кнопка «Забыл пароль» — отправка репорта =====
forgotBtn.addEventListener('click', async () => {
    const nick = document.getElementById('nickname').value.trim().toUpperCase();
    if (!allowedNicks.includes(nick)) {
        errorMsg.textContent = 'Такого ника нет в списке.';
        return;
    }
    try {
        await reportsRef.push({ nick: nick, time: new Date().toLocaleString(), status: 'new' });
        errorMsg.textContent = '';
        successMsg.textContent = 'Репорт отправлен. Жди сброса от админа.';
        forgotBtn.classList.add('hidden');
    } catch (e) {
        errorMsg.textContent = 'Не удалось отправить репорт. Попробуй позже.';
    }
});

// ===== Кнопка «Назад к входу» =====
backBtn.addEventListener('click', logout);

// ===== Автовход =====
const savedNick = localStorage.getItem('drakeNick');
if (savedNick && allowedNicks.includes(savedNick) && location.hash !== '#admin') {
    enterClan(savedNick);
}

// ===== Админка: открывается только по адресу сайт/#admin =====
if (location.hash === '#admin') {
    showPage('admin');
}

adminLoginBtn.addEventListener('click', () => {
    if (adminPass.value === ADMIN_PASS) {
        adminLogin.classList.add('hidden');
        adminPanel.classList.remove('hidden');
        loadReports();
    } else {
        adminInfo.textContent = 'Неверный админ-пароль.';
        adminInfo.className = 'info info-error';
    }
});

// Загрузка и показ репортов
function loadReports() {
    reportsRef.on('value', (snap) => {
        adminReports.innerHTML = '';
        const reports = snap.val();
        let hasNew = false;

        if (!reports) {
            adminReports.innerHTML = '<p class="empty">Репортов пока нет.</p>';
            return;
        }

        Object.keys(reports).forEach(key => {
            const r = reports[key];
            if (r.status !== 'new') return;
            hasNew = true;

            const row = document.createElement('div');
            row.className = 'report-row';

            const label = document.createElement('span');
            label.className = 'report-label';
            label.textContent = r.nick + ' — ' + (r.time || '');

            const buttons = document.createElement('div');
            buttons.className = 'report-buttons';

            const ignoreBtn = document.createElement('button');
            ignoreBtn.className = 'btn btn-small';
            ignoreBtn.textContent = 'Игнорировать';
            ignoreBtn.addEventListener('click', async () => {
                await reportsRef.child(key).update({ status: 'ignored' });
                adminInfo.textContent = 'Репорт по ' + r.nick + ' закрыт. Аккаунт не тронут.';
                adminInfo.className = 'info';
            });

            const resetBtn = document.createElement('button');
            resetBtn.className = 'btn btn-small btn-danger';
            resetBtn.textContent = 'Сбросить аккаунт';
            resetBtn.addEventListener('click', async () => {
                await usersRef.child(r.nick).remove();
                await reportsRef.child(key).remove();
                adminInfo.textContent = 'Аккаунт ' + r.nick + ' сброшен. Он может зарегистрироваться заново.';
                adminInfo.className = 'info';
            });

            buttons.appendChild(ignoreBtn);
            buttons.appendChild(resetBtn);
            row.appendChild(label);
            row.appendChild(buttons);
            adminReports.appendChild(row);
        });

        if (!hasNew) {
            adminReports.innerHTML = '<p class="empty">Новых репортов нет.</p>';
        }
    });
}

// ===== Чат =====
chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text || !currentNick) return;
    chatRef.push({ nick: currentNick, text: text, time: new Date().toLocaleTimeString() });
    chatInput.value = '';
});

chatRef.limitToLast(200).on('child_added', (snap) => {
    const m = snap.val();
    const div = document.createElement('div');
    div.className = 'message';

    const nickSpan = document.createElement('b');
    nickSpan.className = 'msg-nick ' + getNickClass(m.nick);
    nickSpan.textContent = m.nick + ': ';

    const textSpan = document.createElement('span');
    textSpan.className = 'msg-text';
    textSpan.textContent = m.text;

    const timeSpan = document.createElement('span');
    timeSpan.className = 'msg-time';
    timeSpan.textContent = ' (' + (m.time || '') + ')';

    div.appendChild(nickSpan);
    div.appendChild(textSpan);
    div.appendChild(timeSpan);
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
});
