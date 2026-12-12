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

// ===== Вайтлист =====
const allowedNicks = [
    "NK_BLACKANGEL", "KAVAAPARAT_GPOALT", "MER3OST", "SAINE",
    "MANICMIDAS", "KOT", "MHAXIE"
];

// ===== Элементы =====
const loginForm = document.getElementById('loginForm');
const clanPage = document.getElementById('clanPage');
const errorMsg = document.getElementById('errorMsg');
const successMsg = document.getElementById('successMsg');
const submitBtn = document.getElementById('submitBtn');
const backBtn = document.getElementById('backBtn');
const messages = document.getElementById('messages');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const passwordInput = document.getElementById('passwordInput');

let currentNick = null;

// Хеш пароля (SHA-256). В базе лежит только хеш, не сам пароль.
async function hashPassword(p) {
    if (window.crypto && crypto.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(p));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    // запасной вариант, если crypto.subtle недоступен
    let h = 0;
    for (let i = 0; i < p.length; i++) { h = (h * 31 + p.charCodeAt(i)) | 0; }
    return 'fb' + (h + 2147483647).toString(16);
}

function showClanPage() {
    loginForm.classList.add('hidden');
    clanPage.classList.remove('hidden');
    clanPage.classList.add('flex');
}

function logout() {
    localStorage.removeItem('drakeNick');
    currentNick = null;
    clanPage.classList.add('hidden');
    clanPage.classList.remove('flex');
    loginForm.classList.remove('hidden');
    passwordInput.value = '';
    successMsg.textContent = '';
    errorMsg.textContent = '';
}

// Вход: запоминаем ник в этом браузере
function enterClan(nick) {
    currentNick = nick;
    localStorage.setItem('drakeNick', nick);
    successMsg.textContent = 'Ты в клане.';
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

    try {
        const h = await hashPassword(pass);
        const snap = await usersRef.child(nick).once('value');

        if (snap.exists()) {
            // Аккаунт уже существует — проверяем пароль
            if (snap.val().passHash !== h) {
                errorMsg.textContent = 'Неверный пароль.';
                passwordInput.value = '';
                return;
            }
            enterClan(nick);
        } else {
            // Регистрация: закрепляем ник за этим паролем
            const result = await usersRef.child(nick).transaction(cur => {
                if (cur === null) {
                    return { passHash: h, created: Date.now() };
                }
                return; // кто-то успел раньше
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

// ===== Кнопка «Назад к входу» =====
backBtn.addEventListener('click', logout);

// ===== Автовход =====
// В этом браузере уже входили — пароль не спрашиваем.
const savedNick = localStorage.getItem('drakeNick');
if (savedNick && allowedNicks.includes(savedNick) && usersRef) {
    currentNick = savedNick;
    showClanPage();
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
    nickSpan.textContent = m.nick + ': ';
    const textSpan = document.createElement('span');
    textSpan.textContent = m.text;
    const timeSpan = document.createElement('span');
    timeSpan.textContent = ' (' + (m.time || '') + ')';
    div.appendChild(nickSpan);
    div.appendChild(textSpan);
    div.appendChild(timeSpan);
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
});
