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
const requestsRef = db.ref('requests');
const approvedRef = db.ref('approved');
const rolesRef = db.ref('roles');
const removedRef = db.ref('removed');

// ===== Вайтлист (постоянные участники) =====
const allowedNicks = [
    "NK_BLACKANGEL", "KAVAAPARAT_GPOALT", "MER3OST", "SAINE",
    "MANICMIDAS", "KOT", "MHAXIE"
];

// Одобренные через заявки (из базы)
let approvedNicks = [];
// Удалённые лидером (из базы)
let removedNicks = [];

function allNicks() {
    return [...new Set(allowedNicks.concat(approvedNicks))].filter(n => !removedNicks.includes(n));
}

// ===== Роли =====
const LEADER_NICK = "NK_BLACKANGEL";
const CO_LEADER_NICKS = ["MER3OST", "KAVAAPARAT_GPOALT", "SAINE", "MANICMIDAS"];

// Роли из базы (если админ менял — база главнее дефолта)
let rolesData = {};

function getRole(nick) {
    if (rolesData[nick]) return rolesData[nick];
    if (nick === LEADER_NICK) return 'leader';
    if (CO_LEADER_NICKS.includes(nick)) return 'coleader';
    return 'member';
}

function getNickClass(nick) {
    const role = getRole(nick);
    if (role === 'leader') return 'leader';
    if (role === 'coleader') return 'coleader';
    return 'member';
}

function getRoleName(nick) {
    const role = getRole(nick);
    if (role === 'leader') return 'Лидер';
    if (role === 'coleader') return 'Со-лидер';
    return 'Участник';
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
const adminBackBtn = document.getElementById('adminBackBtn');
const adminReports = document.getElementById('adminReports');
const adminRequests = document.getElementById('adminRequests');
const adminRoles = document.getElementById('adminRoles');
const adminInfo = document.getElementById('adminInfo');
const sectionReports = document.getElementById('sectionReports');
const sectionRequests = document.getElementById('sectionRequests');
const sectionRoles = document.getElementById('sectionRoles');
const tabReports = document.getElementById('tabReports');
const tabRequests = document.getElementById('tabRequests');
const tabRoles = document.getElementById('tabRoles');
const hdrReportsBtn = document.getElementById('hdrReportsBtn');
const hdrRequestsBtn = document.getElementById('hdrRequestsBtn');
const hdrRolesBtn = document.getElementById('hdrRolesBtn');
const errorMsg = document.getElementById('errorMsg');
const successMsg = document.getElementById('successMsg');
const submitBtn = document.getElementById('submitBtn');
const backBtn = document.getElementById('backBtn');
const requestBtn = document.getElementById('requestBtn');
const forgotBtn = document.getElementById('forgotBtn');
const messages = document.getElementById('messages');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const passwordInput = document.getElementById('passwordInput');
const membersList = document.getElementById('membersList');
const onlineCount = document.getElementById('onlineCount');

let currentNick = null;
let currentOnlineRef = null;
let lastOnlineData = {};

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
function renderMembers() {
    membersList.innerHTML = '';
    let onlineTotal = 0;

    allNicks().forEach(nick => {
        const isOnline = !!(lastOnlineData && lastOnlineData[nick]);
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

    onlineCount.textContent = onlineTotal + '/' + allNicks().length;
}

onlineRef.on('value', (snap) => {
    lastOnlineData = snap.val() || {};
    renderMembers();
});

approvedRef.on('value', (snap) => {
    approvedNicks = snap.val() ? Object.keys(snap.val()) : [];
    renderMembers();
    renderRoles();
});

removedRef.on('value', (snap) => {
    removedNicks = snap.val() ? Object.keys(snap.val()) : [];
    renderMembers();
    renderRoles();
});

rolesRef.on('value', (snap) => {
    rolesData = snap.val() || {};
    renderMembers();
    renderRoles();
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
    requestBtn.classList.add('hidden');
    forgotBtn.classList.add('hidden');
    hideLeaderButtons();
    successMsg.textContent = '';
    errorMsg.textContent = '';
    showPage('login');
}

function enterClan(nick) {
    currentNick = nick;
    localStorage.setItem('drakeNick', nick);
    goOnline(nick);
    updateLeaderButtons();
    showClanPage();
}

// ===== Кнопки лидера в шапке =====
function updateLeaderButtons() {
    const isLeader = currentNick === LEADER_NICK;
    document.querySelectorAll('.leader-only').forEach(btn => {
        btn.classList.toggle('hidden', !isLeader);
    });
}

function hideLeaderButtons() {
    document.querySelectorAll('.leader-only').forEach(btn => {
        btn.classList.add('hidden');
    });
}

// Открыть админку без пароля (лидер уже вошёл на сайт)
function openAdminAsLeader(section) {
    showPage('admin');
    adminLogin.classList.add('hidden');
    adminPanel.classList.remove('hidden');
    showSection(section);
    loadReports();
    loadRequests();
    renderRoles();
}

hdrReportsBtn.addEventListener('click', () => openAdminAsLeader('reports'));
hdrRequestsBtn.addEventListener('click', () => openAdminAsLeader('requests'));
hdrRolesBtn.addEventListener('click', () => openAdminAsLeader('roles'));

// ===== Переключение вкладок админки =====
function showSection(name) {
    sectionReports.classList.toggle('hidden', name !== 'reports');
    sectionRequests.classList.toggle('hidden', name !== 'requests');
    sectionRoles.classList.toggle('hidden', name !== 'roles');
}

tabReports.addEventListener('click', () => showSection('reports'));
tabRequests.addEventListener('click', () => showSection('requests'));
tabRoles.addEventListener('click', () => showSection('roles'));

adminBackBtn.addEventListener('click', () => {
    if (currentNick) {
        showClanPage();
    } else {
        showPage('login');
    }
});

// ===== Кнопка «Вступить» =====
submitBtn.addEventListener('click', async () => {
    const nick = document.getElementById('nickname').value.trim().toUpperCase();
    const pass = passwordInput.value;

    if (!nick) {
        errorMsg.textContent = 'Введи ник.';
        return;
    }
    if (pass.length < 4) {
        errorMsg.textContent = 'Пароль — минимум 4 символа.';
        return;
    }

    // Ник удалён из клана — предлагаем отправить заявку
    if (removedNicks.includes(nick)) {
        errorMsg.textContent = 'Этот ник удалён из клана. Можешь отправить запрос на повторное вступление.';
        requestBtn.classList.remove('hidden');
        passwordInput.value = '';
        return;
    }

    // Ник не в вайтлисте и не одобрен — предлагаем отправить заявку
    if (!allowedNicks.includes(nick)) {
        const okSnap = await approvedRef.child(nick).once('value');
        if (!okSnap.exists()) {
            errorMsg.textContent = 'Такого ника нет в клане. Можешь отправить запрос на вступление.';
            requestBtn.classList.remove('hidden');
            passwordInput.value = '';
            return;
        }
    }

    submitBtn.disabled = true;
    errorMsg.textContent = '';
    forgotBtn.classList.add('hidden');
    requestBtn.classList.add('hidden');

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

// ===== Кнопка «Отправить запрос на вступление» =====
requestBtn.addEventListener('click', async () => {
    const nick = document.getElementById('nickname').value.trim().toUpperCase();
    if (!nick) {
        errorMsg.textContent = 'Введи ник.';
        return;
    }
    try {
        const snap = await requestsRef.once('value');
        const reqs = snap.val() || {};
        const already = Object.values(reqs).some(r => r.nick === nick && r.status === 'new');
        if (already) {
            errorMsg.textContent = 'Запрос на этот ник уже отправлен. Жди решения админа.';
            requestBtn.classList.add('hidden');
            return;
        }

        await requestsRef.push({ nick: nick, time: new Date().toLocaleString(), status: 'new' });
        errorMsg.textContent = '';
        successMsg.textContent = 'Запрос отправлен. Админ рассмотрит его и добавит ник.';
        requestBtn.classList.add('hidden');
    } catch (e) {
        errorMsg.textContent = 'Не удалось отправить запрос. Попробуй позже.';
    }
});

// ===== Кнопка «Забыл пароль» — отправка репорта =====
forgotBtn.addEventListener('click', async () => {
    const nick = document.getElementById('nickname').value.trim().toUpperCase();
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
if (savedNick && allNicks().includes(savedNick) && location.hash !== '#admin') {
    enterClan(savedNick);
}

// ===== Админка по адресу сайт/#admin (вход по паролю) =====
if (location.hash === '#admin') {
    showPage('admin');
}

adminLoginBtn.addEventListener('click', () => {
    if (adminPass.value === ADMIN_PASS) {
        adminLogin.classList.add('hidden');
        adminPanel.classList.remove('hidden');
        showSection('reports');
        loadReports();
        loadRequests();
        renderRoles();
    } else {
        adminInfo.textContent = 'Неверный админ-пароль.';
        adminInfo.className = 'info info-error';
    }
});

// ===== Репорты (сброс пароля) =====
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

// ===== Заявки на вступление =====
function loadRequests() {
    requestsRef.on('value', (snap) => {
        adminRequests.innerHTML = '';
        const reqs = snap.val();
        let hasNew = false;

        if (!reqs) {
            adminRequests.innerHTML = '<p class="empty">Заявок нет.</p>';
            return;
        }

        Object.keys(reqs).forEach(key => {
            const r = reqs[key];
            if (r.status !== 'new') return;
            hasNew = true;

            const row = document.createElement('div');
            row.className = 'report-row';

            const label = document.createElement('span');
            label.className = 'report-label';
            label.textContent = r.nick + ' — ' + (r.time || '');

            const buttons = document.createElement('div');
            buttons.className = 'report-buttons';

            const acceptBtn = document.createElement('button');
            acceptBtn.className = 'btn btn-small';
            acceptBtn.textContent = 'Принять';
            acceptBtn.addEventListener('click', async () => {
                if (!allowedNicks.includes(r.nick)) {
                    await approvedRef.child(r.nick).set(true);
                    }
                await removedRef.child(r.nick).remove(); // если ник раньше удаляли — снимаем пометку
                await requestsRef.child(key).remove();
                adminInfo.textContent = 'Ник ' + r.nick + ' добавлен. Теперь он может зарегистрироваться.';
                adminInfo.className = 'info';
            });

            const denyBtn = document.createElement('button');
            denyBtn.className = 'btn btn-small btn-danger';
            denyBtn.textContent = 'Отклонить';
            denyBtn.addEventListener('click', async () => {
                await requestsRef.child(key).remove();
                adminInfo.textContent = 'Заявка от ' + r.nick + ' отклонена.';
                adminInfo.className = 'info';
            });

            buttons.appendChild(acceptBtn);
            buttons.appendChild(denyBtn);
            row.appendChild(label);
            row.appendChild(buttons);
            adminRequests.appendChild(row);
        });

        if (!hasNew) {
            adminRequests.innerHTML = '<p class="empty">Новых заявок нет.</p>';
        }
    });
}

// ===== Роли участников (только лидер) =====
function renderRoles() {
    if (!adminRoles) return;
    adminRoles.innerHTML = '';

    allNicks().forEach(nick => {
        const role = getRole(nick);
        const isApproved = approvedNicks.includes(nick);

        const row = document.createElement('div');
        row.className = 'report-row';

        const label = document.createElement('span');
        label.className = 'report-label';
        const nameSpan = document.createElement('b');
        nameSpan.className = 'msg-nick ' + getNickClass(nick);
        nameSpan.textContent = nick;
        const roleSpan = document.createElement('span');
        roleSpan.textContent = ' — ' + getRoleName(nick);
        label.appendChild(nameSpan);
        label.appendChild(roleSpan);

        const buttons = document.createElement('div');
        buttons.className = 'report-buttons';

        if (nick !== LEADER_NICK) {
            if (role === 'member') {
                const promoteBtn = document.createElement('button');
                promoteBtn.className = 'btn btn-small';
                promoteBtn.textContent = 'Повысить';
                promoteBtn.addEventListener('click', async () => {
                    await rolesRef.child(nick).set('coleader');
                    adminInfo.textContent = nick + ' теперь со-лидер.';
                    adminInfo.className = 'info';
                });
                buttons.appendChild(promoteBtn);
            }

            if (role === 'coleader') {
                const demoteBtn = document.createElement('button');
                demoteBtn.className = 'btn btn-small';
                demoteBtn.textContent = 'Понизить';
                demoteBtn.addEventListener('click', async () => {
                    await rolesRef.child(nick).set('member');
                    adminInfo.textContent = nick + ' теперь участник.';
                    adminInfo.className = 'info';
                });
                buttons.appendChild(demoteBtn);
            }

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'btn btn-small btn-danger';
            deleteBtn.textContent = 'Удалить аккаунт';
            deleteBtn.addEventListener('click', async () => {
                const confirmDel = confirm('Удалить аккаунт ' + nick + '? Он потеряет пароль и сможет вернуться только через заявку.');
                if (!confirmDel) return;
                await usersRef.child(nick).remove();      // пароль стёрт
                await rolesRef.child(nick).remove();      // роль сброшена
                await onlineRef.child(nick).remove();     // убираем из онлайна
                await removedRef.child(nick).set(true);   // ник удалён из клана
                if (isApproved) {
                    await approvedRef.child(nick).remove(); // ник добавлен через заявку — убираем из списка
                }
                adminInfo.textContent = 'Аккаунт ' + nick + ' удалён.';
                adminInfo.className = 'info';
            });
            buttons.appendChild(deleteBtn);
        }

        row.appendChild(label);
        row.appendChild(buttons);
        adminRoles.appendChild(row);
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
