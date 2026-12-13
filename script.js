// ============================================================
//  OBSIDIAN DRAKE — Firebase Authentication + Realtime Database
// ============================================================

// ==== 1. Конфиг ====
const firebaseConfig = {
  apiKey: "AIzaSyCDet1mAdeuqWeLBim1GP8y3262_jraD1Q",
  authDomain: "obsidiandrake-52a73.firebaseapp.com",
  databaseURL: "https://obsidiandrake-52a73-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "obsidiandrake-52a73",
  storageBucket: "obsidiandrake-52a73.firebasestorage.app",
  messagingSenderId: "445753363339",
  appId: "1:445753363339:web:59c5cf9ad899460d55bd8e",
  measurementId: "G-WHM0F0XRF5"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
const auth = firebase.auth();

// ==== 2. Состояние ====
let myUid = null, myNick = null, myRole = "member";
let usersCache = {}, statusCache = {}, roleMap = {};

const $ = (id) => document.getElementById(id);
const show = (el) => el.style.display = "";
const hide = (el) => el.style.display = "none";
const err = (m) => $("loginError").textContent = m;

function translateError(e) {
  const map = {
    "auth/email-already-in-use": "Такой email уже занят — попробуй другой",
    "auth/invalid-email": "Некорректный email",
    "auth/weak-password": "Слабый пароль: минимум 6 символов",
    "auth/invalid-credential": "Неверный email или пароль",
    "auth/wrong-password": "Неверный пароль",
    "auth/user-not-found": "Аккаунт не найден",
    "auth/too-many-requests": "Слишком много попыток, подожди немного"
  };
  return map[e.code] || ("Ошибка: " + e.message);
}

// ==== 3. Вход / заявка / сброс пароля ====
$("loginBtn").addEventListener("click", () => {
  err("");
  auth.signInWithEmailAndPassword($("emailInput").value.trim(), $("passInput").value)
    .catch((e) => err(translateError(e)));
});

$("resetPassBtn").addEventListener("click", () => {
  const email = $("emailInput").value.trim();
  if (!email) return err("Впиши email, на который прислать письмо");
  auth.sendPasswordResetEmail(email)
    .then(() => err("Письмо для сброса отправлено ✓"))
    .catch((e) => err(translateError(e)));
});

$("joinBtn").addEventListener("click", async () => {
  err("");
  const email = $("emailInput").value.trim();
  const pass = $("passInput").value;
  const nick = $("nickInput").value.trim();

  if (!email) return err("Впиши email");
  if (pass.length < 6) return err("Пароль: минимум 6 символов");
  if (nick.length < 3 || nick.length > 20) return err("Ник: от 3 до 20 символов");

  const lower = nick.toLowerCase();

  // Уже вошёл в аккаунт (заявка раньше отправлялась)
  if (auth.currentUser) {
    const uid = auth.currentUser.uid;
    const usersSnap = await db.ref("users/" + uid).get();
    if (usersSnap.exists()) return err("Ты уже в клане");

    const ok = await db.ref("approved/" + lower).get();
    if (ok.exists()) {
      try {
        await claimNick(uid, nick);
        location.reload();
      } catch (e) {
        err(e.message);
      }
      return;
    }

    const myReq = await db.ref("requests").orderByChild("uid").equalTo(uid).get();
    if (myReq.exists()) return err("Заявка уже отправлена — жди одобрения лидера");

    try {
      await db.ref("requests").push({ uid, email, nick, ts: Date.now() });
      err("Заявка отправлена! Жди одобрения лидера ✓");
    } catch (e) {
      err(translateError(e));
    }
    return;
  }

  // Ещё не вошёл: проверяем только занятость ника
  const busy = await db.ref("nicks/" + lower).get();
  if (busy.exists()) return err("Такой ник уже занят");

  try {
    let uid;
    try {
      const cred = await auth.createUserWithEmailAndPassword(email, pass);
      uid = cred.user.uid;
    } catch (e) {
      // Аккаунт с таким email уже есть — входим с этим же паролем
      if (e.code === "auth/email-already-in-use") {
        const cred = await auth.signInWithEmailAndPassword(email, pass);
        uid = cred.user.uid;
      } else {
        throw e;
      }
    }

    // После входа: если ник уже одобрен — сразу заводим в клан
    const ok = await db.ref("approved/" + lower).get();
    if (ok.exists()) {
      await claimNick(uid, nick);
      location.reload();
      return;
    }

    const myReq = await db.ref("requests").orderByChild("uid").equalTo(uid).get();
    if (myReq.exists()) return err("Заявка уже отправлена — жди одобрения лидера");

    await db.ref("requests").push({ uid, email, nick, ts: Date.now() });
    err("Заявка отправлена! Жди одобрения лидера ✓");
  } catch (e) {
    err(translateError(e));
  }
});

// Одобрение ника сильнее бана: если approved есть — removed игнорируем и снимаем
async function claimNick(uid, nick) {
  const lower = nick.toLowerCase();
  const [busy, ok] = await Promise.all([
    db.ref("nicks/" + lower).get(),
    db.ref("approved/" + lower).get()
  ]);
  if (busy.exists() && busy.val() !== uid) throw new Error("Такой ник уже занят");
  if (!ok.exists()) throw new Error("Твоя заявка ещё не одобрена");
  await db.ref("removed/" + lower).remove();
  await db.ref("users/" + uid).set({ nick, email: auth.currentUser.email });
  await db.ref("nicks/" + lower).set(uid);
}

// ==== 4. Сессия ====
auth.onAuthStateChanged(async (user) => {
  hide($("loginForm")); hide($("clanPage")); hide($("adminPanel"));
  if (!user) { show($("loginForm")); return; }

  myUid = user.uid;
  const snap = await db.ref("users/" + user.uid).get();
  if (!snap.exists()) {
    show($("loginForm"));
    $("nickInput").style.display = "";
    err("Заявка на рассмотрении. Впиши ник и нажми «Подать заявку».");
    return;
  }
  myNick = snap.val().nick;
  const roleSnap = await db.ref("roles/" + user.uid).get();
  const rv = roleSnap.val();
  myRole = (rv && typeof rv === "object") ? (rv.role || "member") : (rv || "member");

  show($("clanPage"));
  $("hdrAdminBtn").style.display = (myRole === "leader") ? "" : "none";
  startListeners();
});

$("hdrLogoutBtn").addEventListener("click", () => auth.signOut());

// ==== 5. Онлайн-статус ====
function startPresence() {
  const myStatus = db.ref("status/" + myUid);
  db.ref(".info/connected").on("value", (s) => {
    if (s.val()) {
      myStatus.onDisconnect().set("offline");
      myStatus.set("online");
    }
  });
}

// ==== 6. Чат ====
$("sendBtn").addEventListener("click", sendChat);
$("chatInput").addEventListener("keydown", (e) => { if (e.key === "Enter") sendChat(); });

function sendChat() {
  const text = $("chatInput").value.trim();
  if (!text || !myUid) return;
  db.ref("chat").push({ uid: myUid, nick: myNick, role: myRole, text, ts: Date.now() })
    .then(() => $("chatInput").value = "")
    .catch((e) => alert("Не отправилось: " + e.message));
}

// ==== 7. Общие слушатели ====
let started = false;
function startListeners() {
  if (started) return;
  started = true;

  startPresence();

  db.ref("chat").limitToLast(100).on("value", (snap) => {
    const box = $("chatBox");
    box.innerHTML = "";
    snap.forEach((ch) => {
      const m = ch.val();
      const row = document.createElement("div");
      row.className = "chatMsg";
      const who = document.createElement("b");
      who.className = "role-" + (m.role || "member");
      who.textContent = m.nick + ": ";
      const text = document.createElement("span");
      text.textContent = m.text;
      row.append(who, text);
      box.appendChild(row);
    });
    box.scrollTop = box.scrollHeight;
  });

  db.ref("users").on("value", (s) => { usersCache = s.val() || {}; renderMembers(); });
  db.ref("status").on("value", (s) => { statusCache = s.val() || {}; renderMembers(); });
  db.ref("roles").on("value", (s) => { roleMap = s.val() || {}; renderMembers(); });

  if (myRole === "leader") {
    db.ref("requests").on("value", renderRequests);
  }
}

// ==== 8. Список участников ====
const roleOrder = (r) => r === "leader" ? 0 : r === "coleader" ? 1 : 2;
const roleOf = (uid) => {
  const r = roleMap[uid];
  return (r && typeof r === "object") ? (r.role || "member") : (r || "member");
};

function renderMembers() {
  const list = $("membersList");
  list.innerHTML = "";
  const entries = Object.entries(usersCache)
    .sort((a, b) => roleOrder(roleOf(a[0])) - roleOrder(roleOf(b[0])));
  let online = 0;
  entries.forEach(([uid, u]) => {
    const st = statusCache[uid] === "online" ? "online" : "offline";
    if (st === "online") online++;
    const li = document.createElement("li");
    const dot = document.createElement("span");
    dot.className = "dot " + st;
    const name = document.createElement("span");
    name.className = "role-" + roleOf(uid);
    name.textContent = u.nick + (uid === myUid ? " (ты)" : "");
    li.append(dot, name);
    list.appendChild(li);
  });
  $("membersCount").textContent = online + "/" + entries.length;
}

// ==== 9. Панель лидера ====
$("hdrAdminBtn").addEventListener("click", () => show($("adminPanel")));
$("adminCloseBtn").addEventListener("click", () => hide($("adminPanel")));

function switchTab(name) {
  ["requests", "roles", "users"].forEach((t) => {
    $("section" + t[0].toUpperCase() + t.slice(1)).style.display = (t === name) ? "" : "none";
  });
  if (name === "roles") renderRoles();
  if (name === "users") renderUsers();
}
$("tabRequestsBtn").addEventListener("click", () => switchTab("requests"));
$("tabRolesBtn").addEventListener("click", () => switchTab("roles"));
$("tabUsersBtn").addEventListener("click", () => switchTab("users"));

function renderRequests(snap) {
  const tbl = $("tblRequests");
  tbl.innerHTML = "<tr><th>Ник</th><th>Действия</th></tr>";
  Object.entries(snap.val() || {}).forEach(([rid, r]) => {
    const tr = document.createElement("tr");
    const td1 = document.createElement("td");
    td1.textContent = r.nick;
    const td2 = document.createElement("td");
    const ok = document.createElement("button");
    ok.textContent = "Одобрить";
    ok.onclick = async () => {
      const lower = r.nick.toLowerCase();
      // Одобрение снимает старый бан и сразу заводит в клан
      await db.ref("removed/" + lower).remove();
      await db.ref("approved/" + lower).set(true);
      if (r.uid) {
        await db.ref("users/" + r.uid).set({ nick: r.nick, email: r.email || "" });
        await db.ref("nicks/" + lower).set(r.uid);
      }
      await db.ref("requests/" + rid).remove();
    };
    const no = document.createElement("button");
    no.textContent = "Игнорировать";
    no.onclick = () => db.ref("requests/" + rid).remove();
    td2.append(ok, no);
    tr.append(td1, td2);
    tbl.appendChild(tr);
  });
}

function renderRoles() {
  const tbl = $("tblRoles");
  tbl.innerHTML = "<tr><th>Ник</th><th>Роль</th><th>Действия</th></tr>";
  Object.entries(usersCache).forEach(([uid, u]) => {
    const r = roleOf(uid);
    const tr = document.createElement("tr");
    const tdN = document.createElement("td");
    tdN.textContent = u.nick;
    tdN.className = "role-" + r;
    const tdR = document.createElement("td");
    tdR.textContent = r === "leader" ? "лидер" : r === "coleader" ? "со-лидер" : "участник";
    const tdA = document.createElement("td");
    if (r === "member") {
      const up = document.createElement("button");
      up.textContent = "Повысить";
      up.onclick = () => db.ref("roles/" + uid).set({ role: "coleader" });
      tdA.append(up);
    }
    if (r === "coleader") {
      const down = document.createElement("button");
      down.textContent = "Понизить";
      down.onclick = () => db.ref("roles/" + uid).set({ role: "member" });
      tdA.append(down);
    }
    tr.append(tdN, tdR, tdA);
    tbl.appendChild(tr);
  });
}

function renderUsers() {
  const tbl = $("tblUsers");
  tbl.innerHTML = "<tr><th>Ник</th><th>Действия</th></tr>";
  Object.entries(usersCache).forEach(([uid, u]) => {
    const tr = document.createElement("tr");
    const td1 = document.createElement("td");
    td1.textContent = u.nick;
    const td2 = document.createElement("td");
    if (uid !== myUid) {
      const del = document.createElement("button");
      del.textContent = "Удалить";
      del.onclick = async () => {
        if (!confirm("Удалить " + u.nick + " из клана?")) return;
        const lower = u.nick.toLowerCase();
        await db.ref("users/" + uid).remove();
        await db.ref("nicks/" + lower).remove();
        await db.ref("roles/" + uid).remove();
        await db.ref("status/" + uid).remove();
        await db.ref("approved/" + lower).remove(); // аннулируем одобрение
        await db.ref("removed/" + lower).set(true);
      };
      td2.append(del);
    }
    tr.append(td1, td2);
    tbl.appendChild(tr);
  });
}

