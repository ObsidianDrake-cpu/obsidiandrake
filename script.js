// ===== Firebase. ВПИШИ СВОИ ЗНАЧЕНИЯ В ТРИ ПУСТЫХ ПОЛЯ =====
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

// ===== Вайтлист =====
const allowedNicks = [
    "NK_BLACKANGEL", "KAVAAPARAT_GPOALT", "MER3OST", "SAINE",
    "MANICMIDAS", "KOT", "MHAXIE", "SOLOVAROV1"
];

// ===== Логин =====
const loginForm = document.getElementById('loginForm');
const clanPage = document.getElementById('clanPage');
const errorMsg = document.getElementById('errorMsg');
const successMsg = document.getElementById('successMsg');
const submitBtn = document.getElementById('submitBtn');
const backBtn = document.getElementById('backBtn');

let currentNick = '';

submitBtn.addEventListener('click', () => {
    const nick = document.getElementById('nickname').value.trim().toUpperCase();
    if (!nick) {
        errorMsg.textContent = 'Введи ник.';
        return;
    }
    if (allowedNicks.includes(nick)) {
        currentNick = nick;
        successMsg.textContent = 'Ты в клане.';
        clanPage.classList.remove('hidden');
        clanPage.classList.add('flex');
    } else {
        errorMsg.textContent = 'Этого ника нет в списке. Доступ запрещён.';
        document.getElementById('nickname').value = '';
    }
});

backBtn.addEventListener('click', () => {
    clanPage.classList.add('hidden');
    clanPage.classList.remove('flex');
    errorMsg.textContent = '';
    successMsg.textContent = '';
});

// ===== Чат =====
const messages = document.getElementById('messages');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');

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
