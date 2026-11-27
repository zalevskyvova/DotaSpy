const STORAGE_PID_KEY = "dota_spy_player_id";
const STORAGE_NAME_KEY = "dota_spy_player_name";
const STORAGE_ROOM_KEY = "dota_spy_room_code";
const STORAGE_LANG_KEY = "dota_spy_lang";

const TRANSLATIONS = {
    en: {
        pageTitle: "Dota 2 Spy",
        roomLabel: "Room",
        copyLink: "Copy link",
        copied: "Copied",
        leave: "Leave",
        authHeadline: "One secret Dota 2 item, one hidden spy",
        authSubhead:
            "Create a private room for your voice call. Every player receives the same Dota 2 item except one Spy, with a fresh speaking order each round.",
        nicknameLabel: "Nickname",
        namePlaceholder: "Your name",
        createRoom: "Create room",
        orDivider: "or join with a code",
        roomCodePlaceholder: "Room code or link",
        joinRoom: "Join",
        previewRound: "Round 03",
        turnOrder: "Turn order",
        waitingToDeal: "Waiting to deal",
        speaksFirst: "Speaks first",
        hideCard: "Hide card",
        showCard: "Show card",
        waitingTitle: "Ready for the first round",
        waitingDesc:
            "Share the room link with your party. When everyone is in, the host deals the first Dota 2 item.",
        cardHiddenTitle: "Card hidden",
        cardHiddenDesc: "Select Show card whenever you need to check your role again",
        spySeal: "Spy",
        spyTitle: "No item assigned",
        spyDesc: "Listen to the clues from other players and blend in without revealing you are the spy",
        hostHint: "Deals a new item and shuffles turn order",
        dealFirst: "Deal first round",
        dealNext: "Deal next round",
        playersTitle: "Players",
        yourNickname: "Your nickname",
        displayNamePlaceholder: "Display name",
        save: "Save",
        hostTag: "Host",
        youTag: "You",
        offlineTag: "Offline",
        youSpeaker: "You",
        roundLabel: (n) => `Round ${String(n).padStart(2, "0")}`,
        turnTitle: (n) => `Turn ${String(n).padStart(2, "0")}`,
        removePlayerTitle: "Remove player",
        defaultPlayer: (n) => `Player ${n}`,
        goldUnit: "gold",
        errCreate: "Could not create room",
        errConnect: "Could not reach the server",
        errEnterCode: "Enter a room code or invite link",
        errJoin: "Could not join room",
        errJoinConnect: "Could not connect to room",
        errKicked: "The host removed you from the room",
        errAction: "Could not complete action",
        errNetwork: "Connection to the server was lost",
        errEmptyName: "Nickname cannot be empty",
        errLinkFallback: (link) => `Invite link: ${link}`,
        serverErrors: {
            "Need at least 2 players in the room to deal a round":
                "Need at least 2 players in the room to deal a round",
            "Only the room host can deal a new round": "Only the room host can deal a new round",
            "Enter a room code": "Enter a room code",
            "Invalid room code": "Invalid room code",
            "Room not found": "Room not found",
        },
    },
    uk: {
        pageTitle: "Dota 2 Spy",
        roomLabel: "Кімната",
        copyLink: "Копіювати посилання",
        copied: "Скопійовано",
        leave: "Вийти",
        authHeadline: "Один таємний предмет Dota 2 і один шпигун",
        authSubhead:
            "Створіть приватну кімнату для голосового чату. Усі гравці отримують однаковий предмет із Dota 2, крім одного шпигуна, а порядок ходів оновлюється щораунду.",
        nicknameLabel: "Нікнейм",
        namePlaceholder: "Ваше ім'я",
        createRoom: "Створити кімнату",
        orDivider: "або приєднатися за кодом",
        roomCodePlaceholder: "Код або посилання на кімнату",
        joinRoom: "Увійти",
        previewRound: "Раунд 03",
        turnOrder: "Черга ходів",
        waitingToDeal: "Очікування роздачі",
        speaksFirst: "Говорить першим",
        hideCard: "Приховати картку",
        showCard: "Показати картку",
        waitingTitle: "Готово до першого раунду",
        waitingDesc:
            "Поділіться посиланням із компанією. Коли всі зайдуть, хост роздає перший предмет Dota 2.",
        cardHiddenTitle: "Картку приховано",
        cardHiddenDesc: "Натисніть «Показати картку», щоб знову переглянути свою роль",
        spySeal: "Шпигун",
        spyTitle: "У вас немає предмета",
        spyDesc: "Слухайте підказки інших гравців і не видайте, що саме ви шпигун",
        hostHint: "Роздає новий предмет і перемішує чергу ходів",
        dealFirst: "Роздати перший раунд",
        dealNext: "Наступний раунд",
        playersTitle: "Гравці",
        yourNickname: "Ваш нікнейм",
        displayNamePlaceholder: "Ім'я в кімнаті",
        save: "Зберегти",
        hostTag: "Хост",
        youTag: "Ви",
        offlineTag: "Офлайн",
        youSpeaker: "Ви",
        roundLabel: (n) => `Раунд ${String(n).padStart(2, "0")}`,
        turnTitle: (n) => `Черга ходу: ${String(n).padStart(2, "0")}`,
        removePlayerTitle: "Видалити гравця",
        defaultPlayer: (n) => `Гравець ${n}`,
        goldUnit: "золота",
        errCreate: "Не вдалося створити кімнату",
        errConnect: "Не вдалося з'єднатися із сервером",
        errEnterCode: "Введіть код кімнати або вставте посилання",
        errJoin: "Не вдалося увійти в кімнату",
        errJoinConnect: "Не вдалося підключитися до кімнати",
        errKicked: "Хост видалив вас із кімнати",
        errAction: "Не вдалося виконати дію",
        errNetwork: "Зв'язок із сервером втрачено",
        errEmptyName: "Ім'я не може бути порожнім",
        errLinkFallback: (link) => `Посилання: ${link}`,
        serverErrors: {
            "Need at least 2 players in the room to deal a round":
                "Для роздачі потрібно щонайменше 2 гравці в кімнаті",
            "Only the room host can deal a new round":
                "Тільки хост кімнати може роздати новий раунд",
            "Enter a room code": "Введіть код кімнати",
            "Invalid room code": "Невірний код кімнати",
            "Room not found": "Кімнату не знайдено",
        },
    },
};

let currentLang = localStorage.getItem(STORAGE_LANG_KEY) === "uk" ? "uk" : "en";
let socket = null;
let currentState = null;
let secretHidden = false;
let activeRoomCode = null;
let activePlayerId = null;
let activePlayerName = "";
let pingTimer = null;
let pollTimer = null;
let reconnectTimer = null;
let errorTimer = null;
let copyResetTimer = null;
let lastRenderedRound = 0;

const el = (id) => document.getElementById(id);
const t = () => TRANSLATIONS[currentLang] || TRANSLATIONS.en;

function translateServerMessage(msg) {
    if (!msg) return "";
    const dict = t().serverErrors || {};
    return dict[msg] || msg;
}

function applyLanguage(lang) {
    currentLang = lang === "uk" ? "uk" : "en";
    localStorage.setItem(STORAGE_LANG_KEY, currentLang);
    document.documentElement.lang = currentLang;

    const dict = t();
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((node) => {
        const key = node.getAttribute("data-i18n");
        if (typeof dict[key] === "string") {
            node.textContent = dict[key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
        const key = node.getAttribute("data-i18n-placeholder");
        if (typeof dict[key] === "string") {
            node.setAttribute("placeholder", dict[key]);
        }
    });

    el("lang-en-btn").classList.toggle("is-active", currentLang === "en");
    el("lang-uk-btn").classList.toggle("is-active", currentLang === "uk");

    if (currentState) {
        renderState(currentState);
    }
}

function showError(msg) {
    const banner = el("error-banner");
    banner.textContent = translateServerMessage(msg);
    banner.classList.remove("hidden");
    if (errorTimer) clearTimeout(errorTimer);
    errorTimer = setTimeout(() => {
        banner.classList.add("hidden");
    }, 4500);
}

function cleanRoomInput(raw) {
    let text = (raw || "").trim();
    if (text.includes("room=")) {
        text = text.split("room=").pop().split("&")[0];
    }
    return text.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
}

function getOrCreatePlayerId() {
    let pid = localStorage.getItem(STORAGE_PID_KEY);
    if (!pid) {
        pid = Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 6);
        localStorage.setItem(STORAGE_PID_KEY, pid);
    }
    return pid;
}

function getOrCreateName() {
    let name = el("player-name-input").value.trim();
    if (!name) {
        name = localStorage.getItem(STORAGE_NAME_KEY) || "";
    }
    if (!name) {
        name = t().defaultPlayer(Math.floor(10 + Math.random() * 90));
        el("player-name-input").value = name;
    }
    localStorage.setItem(STORAGE_NAME_KEY, name);
    return name;
}

async function createRoom() {
    const name = getOrCreateName();
    const pid = getOrCreatePlayerId();

    try {
        const res = await fetch("/api/rooms/create", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, player_id: pid }),
        });
        const data = await res.json();
        if (!res.ok) {
            showError(data.error || t().errCreate);
            return;
        }
        enterRoom(data.room_code, data.player_id, name);
    } catch {
        showError(t().errConnect);
    }
}

async function joinRoom(codeOverride) {
    const roomCode = cleanRoomInput(codeOverride || el("room-code-input").value);
    if (!roomCode) {
        showError(t().errEnterCode);
        return;
    }
    const name = getOrCreateName();
    const pid = getOrCreatePlayerId();

    try {
        const res = await fetch("/api/rooms/join", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ room_code: roomCode, name, player_id: pid }),
        });
        const data = await res.json();
        if (!res.ok) {
            showError(data.error || t().errJoin);
            return;
        }
        enterRoom(data.room_code, data.player_id, name);
    } catch {
        showError(t().errJoinConnect);
    }
}

function enterRoom(roomCode, playerId, playerName) {
    activeRoomCode = roomCode;
    activePlayerId = playerId;
    activePlayerName = playerName;

    localStorage.setItem(STORAGE_ROOM_KEY, roomCode);
    localStorage.setItem(STORAGE_PID_KEY, playerId);

    const url = new URL(window.location.href);
    url.searchParams.set("room", roomCode);
    window.history.replaceState({}, "", url.toString());

    el("view-auth").classList.add("hidden");
    el("view-room").classList.remove("hidden");
    el("room-header-info").classList.remove("hidden");
    el("header-room-code").textContent = roomCode;
    el("lobby-name-input").value = playerName;

    connectWebSocket();
    startPollingFallback();
}

function leaveRoom() {
    activeRoomCode = null;
    currentState = null;
    lastRenderedRound = 0;
    secretHidden = false;
    stopTimers();
    if (socket) {
        socket.onclose = null;
        socket.close();
        socket = null;
    }
    localStorage.removeItem(STORAGE_ROOM_KEY);
    const url = new URL(window.location.href);
    url.searchParams.delete("room");
    window.history.replaceState({}, "", url.toString());

    el("view-room").classList.add("hidden");
    el("room-header-info").classList.add("hidden");
    el("view-auth").classList.remove("hidden");
}

function stopTimers() {
    if (pingTimer) {
        clearInterval(pingTimer);
        pingTimer = null;
    }
    if (pollTimer) {
        clearInterval(pollTimer);
        pollTimer = null;
    }
    if (reconnectTimer) {
        clearTimeout(reconnectTimer);
        reconnectTimer = null;
    }
}

function startPollingFallback() {
    if (pollTimer) clearInterval(pollTimer);
    fetchRoomState();
    pollTimer = setInterval(fetchRoomState, 2500);
}

async function fetchRoomState() {
    if (!activeRoomCode || !activePlayerId) return;
    try {
        const q = new URLSearchParams({
            player_id: activePlayerId,
            name: activePlayerName || "",
        });
        const res = await fetch(`/api/rooms/${activeRoomCode}/state?${q.toString()}`);
        if (res.ok) {
            const state = await res.json();
            if (state && state.type === "state") {
                currentState = state;
                renderState(state);
            }
        }
    } catch {
        // Ignore transient network errors during background poll
    }
}

function connectWebSocket() {
    if (!activeRoomCode || !activePlayerId) return;
    if (socket) {
        socket.onclose = null;
        socket.close();
    }
    if (pingTimer) clearInterval(pingTimer);

    const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
    const q = new URLSearchParams({ name: activePlayerName || "" });
    const wsUrl = `${proto}//${window.location.host}/ws/${activeRoomCode}/${activePlayerId}?${q.toString()}`;
    socket = new WebSocket(wsUrl);

    socket.onopen = () => {
        pingTimer = setInterval(() => {
            if (socket && socket.readyState === WebSocket.OPEN) {
                socket.send(JSON.stringify({ action: "ping" }));
            }
        }, 20000);
    };

    socket.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.type === "error") {
            showError(msg.message);
            return;
        }
        if (msg.type === "state") {
            currentState = msg;
            renderState(msg);
        }
    };

    socket.onclose = (ev) => {
        if (ev.code === 4001) {
            showError(t().errKicked);
            leaveRoom();
            return;
        }
        if (activeRoomCode) {
            reconnectTimer = setTimeout(connectWebSocket, 2000);
        }
    };
}

async function sendAction(payload) {
    if (socket && socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify(payload));
        return;
    }
    if (!activeRoomCode || !activePlayerId) return;
    try {
        const res = await fetch(`/api/rooms/${activeRoomCode}/action`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                player_id: activePlayerId,
                action: payload.action,
                target_id: payload.target_id || null,
                name: payload.name || null,
            }),
        });
        const data = await res.json();
        if (!res.ok) {
            showError(data.error || t().errAction);
        } else if (data.type === "state") {
            currentState = data;
            renderState(data);
        }
    } catch {
        showError(t().errNetwork);
    }
}

function formatItemMeta(item) {
    const parts = [];
    if (typeof item.cost === "number" && item.cost > 0) {
        const formatted = item.cost.toLocaleString("en-US");
        parts.push(`${formatted} ${t().goldUnit}`);
    }
    if (item.category) {
        parts.push(item.category);
    }
    return parts.join(" · ");
}

function renderState(state) {
    if (!state) return;

    // Prevent card flicker if a fallback poll hits an unsynced worker
    if (!state.started && currentState && currentState.started && currentState.round_number > 0) {
        renderPlayersList(state);
        return;
    }

    const dict = t();
    const isHost = state.you_id === state.host_id;
    el("host-controls").classList.toggle("hidden", !isHost);

    if (!state.started) {
        el("round-badge").textContent = dict.waitingToDeal;
        el("waiting-state").classList.remove("hidden");
        el("hidden-state").classList.add("hidden");
        el("dealt-state").classList.add("hidden");
        el("first-speaker-box").classList.add("hidden");
        el("toggle-secret-btn").classList.add("hidden");
        el("deal-btn-label").textContent = dict.dealFirst;
    } else {
        if (state.round_number !== lastRenderedRound) {
            lastRenderedRound = state.round_number;
            secretHidden = false;
        }

        el("round-badge").textContent = dict.roundLabel(state.round_number);
        el("waiting-state").classList.add("hidden");
        el("toggle-secret-btn").classList.remove("hidden");
        el("deal-btn-label").textContent = dict.dealNext;

        el("dealt-state").classList.toggle("hidden", secretHidden);
        el("hidden-state").classList.toggle("hidden", !secretHidden);
        el("toggle-secret-label").textContent = secretHidden ? dict.showCard : dict.hideCard;
        el("eye-off-icon").classList.toggle("hidden", secretHidden);
        el("eye-icon").classList.toggle("hidden", !secretHidden);

        if (state.first_speaker_name) {
            const isFirst = state.first_speaker_id === state.you_id;
            el("first-speaker-name").textContent = isFirst ? dict.youSpeaker : state.first_speaker_name;
            el("first-speaker-box").classList.remove("hidden");
        } else {
            el("first-speaker-box").classList.add("hidden");
        }

        if (state.role === "spy") {
            el("item-view").classList.add("hidden");
            el("spy-view").classList.remove("hidden");
        } else if (state.item) {
            el("spy-view").classList.add("hidden");
            el("item-view").classList.remove("hidden");

            const imgEl = el("item-icon");
            if (imgEl.getAttribute("src") !== state.item.icon) {
                imgEl.src = state.item.icon;
                imgEl.alt = state.item.name;
            }
            if (el("item-name").textContent !== state.item.name) {
                el("item-name").textContent = state.item.name;
            }
            el("item-meta").textContent = formatItemMeta(state.item);
        }
    }

    renderPlayersList(state);
}

function createKickIconSvg() {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "icon");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.5");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const p1 = document.createElementNS(ns, "path");
    p1.setAttribute("d", "M18 6 6 18");
    const p2 = document.createElementNS(ns, "path");
    p2.setAttribute("d", "m6 6 12 12");
    svg.append(p1, p2);
    return svg;
}

function renderPlayersList(state) {
    const dict = t();
    const list = el("players-list");
    list.innerHTML = "";
    el("players-count-badge").textContent = String(state.players.length);
    const isHost = state.you_id === state.host_id;

    const sortedPlayers = [...state.players].sort((a, b) => {
        if (a.turn && b.turn) return a.turn - b.turn;
        if (a.turn) return -1;
        if (b.turn) return 1;
        return 0;
    });

    for (const p of sortedPlayers) {
        const li = document.createElement("li");
        li.className = "player-row";
        if (p.turn === 1) li.classList.add("is-first-speaker");
        if (!p.connected) li.classList.add("is-offline");

        const main = document.createElement("div");
        main.className = "player-main";

        if (p.turn) {
            const turnCell = document.createElement("span");
            turnCell.className = "turn-cell";
            turnCell.title = dict.turnTitle(p.turn);
            if (p.turn === 1) {
                const dot = document.createElement("span");
                dot.className = "ember-dot";
                turnCell.appendChild(dot);
            }
            turnCell.appendChild(document.createTextNode(String(p.turn).padStart(2, "0")));
            main.appendChild(turnCell);
        }

        const nameSpan = document.createElement("span");
        nameSpan.className = "player-name";
        nameSpan.textContent = p.name;
        main.appendChild(nameSpan);

        const right = document.createElement("div");
        right.className = "player-meta";

        if (p.is_host) {
            const tag = document.createElement("span");
            tag.className = "row-meta-tag";
            tag.textContent = dict.hostTag;
            right.appendChild(tag);
        }

        if (p.id === state.you_id) {
            const tag = document.createElement("span");
            tag.className = "row-meta-tag row-meta-you";
            tag.textContent = dict.youTag;
            right.appendChild(tag);
        }

        if (!p.connected) {
            const tag = document.createElement("span");
            tag.className = "row-meta-tag";
            tag.textContent = dict.offlineTag;
            right.appendChild(tag);
        }

        if (isHost && p.id !== state.you_id) {
            const kickBtn = document.createElement("button");
            kickBtn.type = "button";
            kickBtn.className = "icon-btn";
            kickBtn.title = dict.removePlayerTitle;
            kickBtn.setAttribute("aria-label", `${dict.removePlayerTitle}: ${p.name}`);
            kickBtn.appendChild(createKickIconSvg());
            kickBtn.addEventListener("click", () => {
                sendAction({ action: "kick_player", target_id: p.id });
            });
            right.appendChild(kickBtn);
        }

        li.append(main, right);
        list.appendChild(li);
    }
}

function updateLobbyName() {
    const raw = el("lobby-name-input").value.trim();
    if (!raw) {
        showError(t().errEmptyName);
        return;
    }
    const newName = raw.slice(0, 24);
    activePlayerName = newName;
    localStorage.setItem(STORAGE_NAME_KEY, newName);
    el("player-name-input").value = newName;
    sendAction({ action: "change_name", name: newName });
}

document.addEventListener("DOMContentLoaded", () => {
    applyLanguage(currentLang);

    const savedName = localStorage.getItem(STORAGE_NAME_KEY);
    if (savedName) {
        el("player-name-input").value = savedName;
    }

    const params = new URLSearchParams(window.location.search);
    const roomParam = params.get("room");
    if (roomParam) {
        const cleaned = cleanRoomInput(roomParam);
        el("room-code-input").value = cleaned;
        if (cleaned) {
            joinRoom(cleaned);
        }
    }

    el("lang-en-btn").addEventListener("click", () => applyLanguage("en"));
    el("lang-uk-btn").addEventListener("click", () => applyLanguage("uk"));

    el("create-room-btn").addEventListener("click", createRoom);
    el("join-room-btn").addEventListener("click", () => joinRoom());
    el("room-code-input").addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            joinRoom();
        }
    });
    el("leave-room-btn").addEventListener("click", leaveRoom);
    el("change-name-btn").addEventListener("click", updateLobbyName);
    el("lobby-name-input").addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            updateLobbyName();
        }
    });

    el("copy-link-btn").addEventListener("click", async () => {
        if (!activeRoomCode) return;
        const link = `${window.location.origin}/?room=${activeRoomCode}`;
        try {
            await navigator.clipboard.writeText(link);
            el("copy-link-btn").classList.add("is-copied");
            el("copy-icon").classList.add("hidden");
            el("copied-icon").classList.remove("hidden");
            el("copy-link-label").textContent = t().copied;
            if (copyResetTimer) clearTimeout(copyResetTimer);
            copyResetTimer = setTimeout(() => {
                el("copy-link-btn").classList.remove("is-copied");
                el("copy-icon").classList.remove("hidden");
                el("copied-icon").classList.add("hidden");
                el("copy-link-label").textContent = t().copyLink;
            }, 2000);
        } catch {
            showError(t().errLinkFallback(link));
        }
    });

    el("deal-btn").addEventListener("click", () => {
        secretHidden = false;
        sendAction({ action: "deal_round" });
    });

    el("toggle-secret-btn").addEventListener("click", () => {
        secretHidden = !secretHidden;
        if (currentState) renderState(currentState);
    });
});
