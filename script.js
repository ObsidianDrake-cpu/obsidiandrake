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
const onlineRef = db.ref('online');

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

let currentNick = null;
let myOnlineRef = null;

function showClanPage() {
    loginForm.classList.add('hidden');
    clanPage.classList.remove('hidden');
    clanPage.classList.add('flex');
}

function logout() {
    if (myOnlineRef) {
        myOnlineRef.onDisconnect().cancel();
        myOnlineRef.remove();
        myOnlineRef = null;
    }
    localStorage.removeItem('drakeNick');
    currentNick = null;
    clanPage.classList.add('hidden');
    clanPage.classList.remove('flex');
    loginForm.classList.remove('hidden');
    successMsg.textContent = '';
    errorMsg.textContent = '';
}

// Вход под ником: запоминаем и занимаем слот
function enterClan(nick) {
    currentNick = nick;
    localStorage.setItem('drakeNick', nick);

    if (myOnlineRef) {
        myOnlineRef.onDisconnect().cancel();
    }
    myOnlineRef = onlineRef.child(nick);
    myOnlineRef.set({ since: Date.now() });
    myOnlineRef.onDisconnect().remove();

    successMsg.textContent = 'Ты в клане.';
    showClanPage();
}

// ===== Кнопка «Вступить» (ручной вход) =====
submitBtn.addEventListener('click', () => {
    const nick = document.getElementById('nickname').value.trim().toUpperCase();
    if (!nick) {
        errorMsg.textContent = 'Введи ник.';
        return;
    }
    if (!allowedNicks.includes(nick)) {
        errorMsg.textContent = 'Этого ника нет в списке. Доступ запрещён.';
        document.getElementById('nickname').value = '';
        return;
    }

    submitBtn.disabled = true;
    errorMsg.textContent = '';

    onlineRef.child(nick).once('value')
        .then(snap => {
            if (snap.exists()) {
                throw new Error('Занят');
            }
            return enterClan(nick);
        })
        .catch(err => {
            if (err.message === 'Занят') {
                errorMsg.textContent = 'Этот ник сейчас использует кто-то другой.';
            } else {
                errorMsg.textContent = 'Не удалось войти. Проверь интернет и попробуй ещё раз.';
            }
        })
        .finally(() => {
            submitBtn.disabled = false;
        });
});

// ===== Автовход =====
// Если ник уже сохранён в этом браузере — это точно тот же человек,
// поэтому просто занимаем слот заново, без проверки «занят/свободен».
const savedNick = localStorage.getItem('drakeNick');
if (savedNick && allowedNicks.includes(savedNick)) {
    enterClan(savedNick);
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
