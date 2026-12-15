(() => {
  // Support both direct HTTPS MP3 streaming (GitHub Pages) and embedded base64 Blob URLs (offline single HTML)
  const blobUrlCache = new Map();
  function getAudioUrl(key) {
    if (window.EMBEDDED_AUDIO && window.EMBEDDED_AUDIO[key]) {
      if (blobUrlCache.has(key)) return blobUrlCache.get(key);
      try {
        const bin = atob(window.EMBEDDED_AUDIO[key]);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        const url = URL.createObjectURL(new Blob([bytes], { type: "audio/mpeg" }));
        blobUrlCache.set(key, url);
        return url;
      } catch (_) {
        return `data:audio/mpeg;base64,${window.EMBEDDED_AUDIO[key]}`;
      }
    }
    return `audio/${key}.mp3`;
  }

  // Flatten all phrases (Phần 0 Self-Intro 6 sentences + Phần 1..8 80 sentences = 86 phrases)
  const ALL_PHRASES = [];
  const ANSWERS_MAP = typeof SAMPLE_ANSWERS !== "undefined" ? SAMPLE_ANSWERS : {};
  INTERVIEW_SETS.forEach((set) => {
    set.phrases.forEach((p) => {
      const padded = String(p.num).padStart(2, "0");
      const id = `p${set.id}_${padded}`;
      const ans = ANSWERS_MAP[id] || null;
      ALL_PHRASES.push({
        ...p,
        id,
        setId: set.id,
        setTitle: set.title,
        setColor: set.color,
        keyFemale: `female/${id}`,
        keyMale: `male/${id}`,
        answer: ans,
        ansFemale: ans ? `female/${id}_ans` : null,
        ansMale: ans ? `male/${id}_ans` : null,
      });
    });
  });

  // =========================================================================
  // Kawaii Japanese Interview Character SVG Renderer
  // =========================================================================
  function renderMascotSVG(type = "cat", docLabel = "自己紹介") {
    if (type === "bunny") {
      return `
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <ellipse cx="38" cy="24" rx="7.5" ry="19" fill="#fff" stroke="#4a3830" stroke-width="2.5"/>
        <ellipse cx="38" cy="25" rx="3.8" ry="12" fill="#fbd2dc"/>
        <ellipse cx="62" cy="24" rx="7.5" ry="19" fill="#fff" stroke="#4a3830" stroke-width="2.5"/>
        <ellipse cx="62" cy="25" rx="3.8" ry="12" fill="#fbd2dc"/>
        <circle cx="50" cy="52" r="22" fill="#fff" stroke="#4a3830" stroke-width="2.5"/>
        <circle cx="42" cy="50" r="2.7" fill="#3a2a24"/>
        <circle cx="58" cy="50" r="2.7" fill="#3a2a24"/>
        <circle cx="36" cy="55" r="3.6" fill="#f9b5c4" opacity="0.75"/>
        <circle cx="64" cy="55" r="3.6" fill="#f9b5c4" opacity="0.75"/>
        <path d="M46 56 Q50 60 54 56" fill="none" stroke="#4a3830" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M31 73 Q50 67 69 73 L74 96 L26 96 Z" fill="#3c4352" stroke="#2d3340" stroke-width="2.2"/>
        <path d="M43 72 L50 85 L57 72 Z" fill="#fff"/>
        <path d="M48 74 L52 74 L51 86 L49 86 Z" fill="#e85d75"/>
        <rect x="56" y="72" width="28" height="22" rx="3" fill="#fff8ec" stroke="#b38867" stroke-width="2"/>
        <text x="70" y="86" text-anchor="middle" font-size="7.5" font-weight="800" fill="#4a3830">${docLabel.slice(0, 4)}</text>
      </svg>`;
    }
    return `
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M30 42 L26 20 L44 32 Z" fill="#fff" stroke="#4a3830" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M31 37 L29 25 L40 32 Z" fill="#fbd2dc"/>
      <path d="M70 42 L74 20 L56 32 Z" fill="#fff" stroke="#4a3830" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M69 37 L71 25 L60 32 Z" fill="#fbd2dc"/>
      <circle cx="50" cy="50" r="22" fill="#fff" stroke="#4a3830" stroke-width="2.5"/>
      <circle cx="42" cy="49" r="2.8" fill="#3a2a24"/>
      <circle cx="58" cy="49" r="2.8" fill="#3a2a24"/>
      <circle cx="36" cy="54" r="3.6" fill="#f9b5c4" opacity="0.75"/>
      <circle cx="64" cy="54" r="3.6" fill="#f9b5c4" opacity="0.75"/>
      <path d="M45 55 Q50 59 55 55" fill="none" stroke="#4a3830" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M23 50 L31 51 M23 55 L31 54 M77 50 L69 51 M77 55 L69 54" stroke="#4a3830" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M31 72 Q50 66 69 72 L74 96 L26 96 Z" fill="#3c4352" stroke="#2d3340" stroke-width="2.2"/>
      <path d="M43 71 L50 85 L57 71 Z" fill="#fff"/>
      <path d="M48 73 L52 73 L51 85 L49 85 Z" fill="#6366f1"/>
      <rect x="56" y="72" width="28" height="22" rx="3" fill="#fff8ec" stroke="#b38867" stroke-width="2"/>
      <text x="70" y="86" text-anchor="middle" font-size="7.5" font-weight="800" fill="#4a3830">${docLabel.slice(0, 4)}</text>
    </svg>`;
  }

  function renderCharacterSceneSVG(phrase) {
    const isMale = phrase.gender === "male";
    const scene = phrase.scene || "introduce";
    const skin = "#ffe2cb";
    const hair = isMale ? "#362b27" : "#6b4534";
    const suit = isMale ? "#333d4f" : "#3a3842";
    const suitStroke = "#25242b";
    const tieColor = isMale ? "#3f88c5" : "#e85d75";
    const isBowing = scene === "bow";
    const isThinking = scene === "question" || scene === "think_cloud";
    const headTransform = isBowing ? 'transform="translate(0, 8) rotate(8 64 56)"' : "";

    const eyesSVG = isBowing
      ? `<path d="M52 57 Q56 53 60 57" fill="none" stroke="#3a2a24" stroke-width="2.6" stroke-linecap="round"/>
         <path d="M68 57 Q72 53 76 57" fill="none" stroke="#3a2a24" stroke-width="2.6" stroke-linecap="round"/>`
      : `<circle cx="56" cy="56" r="3.2" fill="#2c201b"/><circle cx="57.1" cy="54.7" r="1.1" fill="#fff"/>
         <circle cx="72" cy="56" r="3.2" fill="#2c201b"/><circle cx="73.1" cy="54.7" r="1.1" fill="#fff"/>`;

    const mouthSVG = isThinking
      ? `<path d="M61 66 Q64 64.5 67 66" fill="none" stroke="#a65b53" stroke-width="2.2" stroke-linecap="round"/>`
      : `<path d="M59 64.5 Q64 70 69 64.5" fill="none" stroke="#c85a62" stroke-width="2.4" stroke-linecap="round"/>`;

    const hairBackSVG = isMale
      ? ""
      : `<path d="M38 56 C35 74 42 84 48 84 L80 84 C86 84 93 74 90 56 C90 36 80 26 64 26 C48 26 38 36 38 56 Z" fill="${hair}" stroke="#3f271d" stroke-width="2.2"/>`;

    const hairFrontSVG = isMale
      ? `<path d="M40 53 C39 34 50 24 65 24 C81 24 90 35 88 53 C86 45 80 39 73 41 C69 37 62 36 55 41 C49 38 43 44 40 53 Z" fill="${hair}" stroke="#231b18" stroke-width="2.2" stroke-linejoin="round"/>`
      : `<path d="M41 52 C41 34 51 25 64 25 C77 25 87 34 87 52 C83 44 76 41 70 43 C66 39 59 40 55 44 C49 41 44 45 41 52 Z" fill="${hair}" stroke="#3f271d" stroke-width="2.2" stroke-linejoin="round"/>`;

    let bgDecor = "";
    let fgProps = "";

    switch (scene) {
      case "interview_desk":
        fgProps = `<rect x="8" y="106" width="112" height="22" rx="4" fill="#d9b28c" stroke="#997352" stroke-width="2"/>
          <rect x="44" y="101" width="32" height="12" rx="2" fill="#fff" stroke="#a69586" stroke-width="1.6"/>
          <circle cx="106" cy="86" r="11" fill="#465063" opacity="0.88"/>
          <path d="M92 106 C94 95 118 95 120 106 Z" fill="#465063" opacity="0.88"/>`;
        break;
      case "bow":
        bgDecor = `<path d="M98 34 L103 28 M102 42 L109 39" stroke="#f29db0" stroke-width="2.2" stroke-linecap="round"/>`;
        fgProps = `<ellipse cx="52" cy="112" rx="7" ry="5" fill="${skin}" stroke="#a67c63" stroke-width="1.6"/>
          <ellipse cx="76" cy="112" rx="7" ry="5" fill="${skin}" stroke="#a67c63" stroke-width="1.6"/>`;
        break;
      case "study_desk":
        fgProps = `<rect x="10" y="106" width="108" height="20" rx="4" fill="#d9b28c" stroke="#997352" stroke-width="2"/>
          <rect x="38" y="99" width="44" height="14" rx="2" fill="#fff" stroke="#8f8072" stroke-width="1.6"/>
          <line x1="72" y1="95" x2="84" y2="105" stroke="#3f88c5" stroke-width="2.6" stroke-linecap="round"/>`;
        break;
      case "point_up":
        bgDecor = `<path d="M96 22 L99 14 L102 22 L110 25 L102 28 L99 36 L96 28 L88 25 Z" fill="#ffd25a" stroke="#d99a1e" stroke-width="1.4"/>`;
        fgProps = `<rect x="88" y="66" width="8" height="24" rx="4" fill="${skin}" stroke="#a67c63" stroke-width="1.8"/>
          <circle cx="92" cy="91" r="7" fill="${skin}" stroke="#a67c63" stroke-width="1.8"/>`;
        break;
      case "question":
        bgDecor = `<circle cx="102" cy="30" r="15" fill="#e5f2ff" stroke="#85baf0" stroke-width="1.8"/>
          <text x="102" y="37" text-anchor="middle" font-size="20" font-weight="900" fill="#2c73b8">?</text>`;
        fgProps = `<circle cx="78" cy="79" r="6.5" fill="${skin}" stroke="#a67c63" stroke-width="1.7"/>`;
        break;
      case "chart_up":
        bgDecor = `<rect x="14" y="42" width="7" height="16" rx="2" fill="#9cd0f5"/>
          <rect x="24" y="34" width="7" height="24" rx="2" fill="#63aee8"/>
          <rect x="34" y="24" width="7" height="34" rx="2" fill="#3b9d6e"/>
          <path d="M14 38 L26 28 L39 18" fill="none" stroke="#e85d75" stroke-width="2.4" stroke-linecap="round"/>`;
        break;
      case "determined":
        bgDecor = `<path d="M22 26 C22 21 29 21 29 26 C29 31 22 35 22 35 C22 35 15 31 15 26 C15 21 22 21 22 26 Z" fill="#f78da7"/>
          <path d="M104 28 C104 23 111 23 111 28 C111 33 104 37 104 37 C104 37 97 33 97 28 C97 23 104 23 104 28 Z" fill="#f78da7"/>`;
        fgProps = `<circle cx="42" cy="96" r="7.5" fill="${skin}" stroke="#a67c63" stroke-width="1.8"/>
          <circle cx="86" cy="96" r="7.5" fill="${skin}" stroke="#a67c63" stroke-width="1.8"/>`;
        break;
      case "resume":
        fgProps = `<rect x="74" y="84" width="32" height="38" rx="4" fill="#fff" stroke="#7d6e63" stroke-width="2"/>
          <rect x="82" y="80" width="16" height="6" rx="2" fill="#c9966b"/>
          <line x1="80" y1="95" x2="100" y2="95" stroke="#b9a99d" stroke-width="2"/>
          <line x1="80" y1="103" x2="100" y2="103" stroke="#b9a99d" stroke-width="2"/>`;
        break;
      case "team":
        bgDecor = `<circle cx="22" cy="30" r="7" fill="#b8dcf7"/><path d="M13 46 C14 38 30 38 31 46 Z" fill="#b8dcf7"/>
          <circle cx="104" cy="30" r="7" fill="#fbd2dc"/><path d="M95 46 C96 38 112 38 113 46 Z" fill="#fbd2dc"/>`;
        fgProps = `<circle cx="32" cy="88" r="7" fill="${skin}" stroke="#a67c63" stroke-width="1.8"/>`;
        break;
      case "laptop":
        fgProps = `<rect x="10" y="114" width="108" height="14" rx="3" fill="#d9b28c" stroke="#997352" stroke-width="1.8"/>
          <rect x="34" y="88" width="60" height="30" rx="4" fill="#dfe6ee" stroke="#5d6b7a" stroke-width="2"/>
          <circle cx="64" cy="103" r="4" fill="#6366f1" opacity="0.6"/>`;
        break;
      case "think_cloud":
        bgDecor = `<ellipse cx="101" cy="24" rx="18" ry="12" fill="#fff" stroke="#a8bad0" stroke-width="1.8"/>
          <circle cx="88" cy="39" r="3.2" fill="#fff" stroke="#a8bad0" stroke-width="1.5"/>
          <circle cx="96" cy="24" r="2" fill="#6b85a3"/><circle cx="102" cy="24" r="2" fill="#6b85a3"/><circle cx="108" cy="24" r="2" fill="#6b85a3"/>`;
        fgProps = `<circle cx="77" cy="79" r="6.5" fill="${skin}" stroke="#a67c63" stroke-width="1.7"/>`;
        break;
      case "wave_ask":
        bgDecor = `<path d="M20 26 Q24 18 30 22 M16 34 Q21 28 26 31" fill="none" stroke="#f29db0" stroke-width="2.2" stroke-linecap="round"/>`;
        fgProps = `<ellipse cx="29" cy="76" rx="7" ry="10" transform="rotate(-18 29 76)" fill="${skin}" stroke="#a67c63" stroke-width="1.8"/>`;
        break;
      case "calendar":
        bgDecor = `<rect x="12" y="18" width="28" height="26" rx="4" fill="#fff" stroke="#d47284" stroke-width="1.8"/>
          <rect x="12" y="18" width="28" height="8" rx="3" fill="#e85d75"/>`;
        break;
      case "magnifier":
        fgProps = `<circle cx="96" cy="74" r="13" fill="#e5f5ff" fill-opacity="0.82" stroke="#4f657a" stroke-width="2.8"/>
          <line x1="87" y1="84" x2="77" y2="98" stroke="#4f657a" stroke-width="4" stroke-linecap="round"/>`;
        break;
      case "trophy_goal":
        bgDecor = `<path d="M18 18 L34 18 L32 31 C31 36 21 36 20 31 Z" fill="#ffd25a" stroke="#c98c1c" stroke-width="1.8"/>
          <line x1="26" y1="35" x2="26" y2="42" stroke="#c98c1c" stroke-width="2.5"/>`;
        break;
      default:
        bgDecor = `<path d="M22 28 L24 22 L26 28 L32 30 L26 32 L24 38 L22 32 L16 30 Z" fill="#ffd25a" opacity="0.9"/>`;
        fgProps = `<circle cx="64" cy="96" r="6.8" fill="${skin}" stroke="#a67c63" stroke-width="1.7"/>`;
        break;
    }

    return `
    <svg viewBox="0 0 128 134" aria-hidden="true">
      ${bgDecor}
      <path d="M28 132 C29 97 42 84 64 84 C86 84 99 97 100 132 Z" fill="${suit}" stroke="${suitStroke}" stroke-width="2.4"/>
      <path d="M51 84 L64 110 L77 84 Z" fill="#ffffff" stroke="#d0d4dc" stroke-width="1.4"/>
      ${isMale ? `<path d="M61 88 L67 88 L66 112 L64 116 L62 112 Z" fill="${tieColor}"/>` : `<circle cx="64" cy="95" r="2.4" fill="${tieColor}"/>`}
      <rect x="58" y="74" width="12" height="14" rx="5" fill="${skin}"/>
      <g ${headTransform}>
        ${hairBackSVG}
        <circle cx="41" cy="57" r="4.5" fill="${skin}" stroke="#d9b296" stroke-width="1.3"/>
        <circle cx="87" cy="57" r="4.5" fill="${skin}" stroke="#d9b296" stroke-width="1.3"/>
        <ellipse cx="64" cy="55" rx="22" ry="23" fill="${skin}" stroke="#d9b296" stroke-width="1.6"/>
        <ellipse cx="49" cy="62" rx="4.2" ry="2.5" fill="#f79bb0" opacity="0.55"/>
        <ellipse cx="79" cy="62" rx="4.2" ry="2.5" fill="#f79bb0" opacity="0.55"/>
        ${eyesSVG}
        ${mouthSVG}
        ${hairFrontSVG}
      </g>
      ${fgProps}
    </svg>`;
  }

  // Storage helpers
  function loadSet(key) {
    try { return new Set(JSON.parse(localStorage.getItem(key) || "[]")); } catch (_) { return new Set(); }
  }
  function saveSet(key, setObj) {
    try { localStorage.setItem(key, JSON.stringify([...setObj])); } catch (_) {}
  }
  function loadQuizStats() {
    try { return JSON.parse(localStorage.getItem("nihongo_quiz_v2") || '{"score":0,"total":0,"best":0}'); } catch (_) { return { score: 0, total: 0, best: 0 }; }
  }
  function saveQuizStats(q) {
    try { localStorage.setItem("nihongo_quiz_v2", JSON.stringify({ score: q.score, total: q.total, best: q.best })); } catch (_) {}
  }

  const savedQ = loadQuizStats();
  const state = {
    view: "dashboard", // 'dashboard' | 'intro' | 'list' | 'flashcard' | 'quiz'
    tab: 1, // 1..8, 'all', 'fav'
    search: "",
    speaker: "all",
    voice: "auto",
    speed: 1.0,
    pauseMs: 1800,
    loopOne: false,
    showFuri: true,
    showHira: true,
    showRomaji: true,
    showVi: true,
    showCtx: true,
    showAns: true,
    favorites: loadSet("nihongo_mobile_favs"),
    heard: loadSet("nihongo_heard_v2"),
    list: [],
    idx: 0,
    playingId: null,
    isPlaying: false,
    autoPlay: false,
    timer: null,
    fcReveal: true,
  };

  const quiz = { score: savedQ.score, total: savedQ.total, streak: 0, best: savedQ.best, current: null, answered: false };
  const audio = document.getElementById("globalAudio");

  // DOM
  const brandHomeBtn = document.getElementById("brandHomeBtn");
  const quickSearchToggle = document.getElementById("quickSearchToggle");
  const searchBarWrap = document.getElementById("searchBarWrap");
  const searchInput = document.getElementById("searchInput");
  const filterBtn = document.getElementById("filterBtn");
  const drawerEl = document.getElementById("drawer");
  const tabsBar = document.getElementById("tabsBar");
  const tabsEl = document.getElementById("tabs");

  const dashView = document.getElementById("dashView");
  const introView = document.getElementById("introView");
  const listView = document.getElementById("listView");
  const fcView = document.getElementById("fcView");
  const quizView = document.getElementById("quizView");

  const bannerEl = document.getElementById("banner");
  const cardListEl = document.getElementById("cardList");
  const tipsEl = document.getElementById("tips");

  const speakerSelect = document.getElementById("speakerSelect");
  const voiceSelect = document.getElementById("voiceSelect");
  const speedSelect = document.getElementById("speedSelect");
  const pauseSelect = document.getElementById("pauseSelect");
  const chipFuri = document.getElementById("chipFuri");
  const chipHira = document.getElementById("chipHira");
  const chipRomaji = document.getElementById("chipRomaji");
  const chipVi = document.getElementById("chipVi");
  const chipCtx = document.getElementById("chipCtx");
  const chipAns = document.getElementById("chipAns");

  const miniJp = document.getElementById("miniJp");
  const miniSub = document.getElementById("miniSub");
  const btnPrev = document.getElementById("btnPrev");
  const btnPlay = document.getElementById("btnPlay");
  const btnNext = document.getElementById("btnNext");
  const btnLoop = document.getElementById("btnLoop");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1900);
  }

  function getList() {
    let arr = ALL_PHRASES;
    if (state.view === "intro") {
      arr = arr.filter((p) => p.setId === 0);
    } else if (state.tab === "fav") {
      arr = arr.filter((p) => state.favorites.has(p.id));
    } else if (state.tab === "all") {
      arr = arr.filter((p) => p.setId !== 0);
    } else {
      arr = arr.filter((p) => p.setId === state.tab);
    }
    if (state.speaker !== "all") arr = arr.filter((p) => p.speaker === state.speaker);
    const q = state.search.trim().toLowerCase();
    if (q) {
      arr = arr.filter((p) =>
        p.jp.toLowerCase().includes(q) ||
        p.hira.toLowerCase().includes(q) ||
        p.romaji.toLowerCase().includes(q) ||
        p.vi.toLowerCase().includes(q) ||
        p.context.toLowerCase().includes(q) ||
        (p.answer && (p.answer.jp.toLowerCase().includes(q) || p.answer.vi.toLowerCase().includes(q)))
      );
    }
    return arr;
  }

  function resolveGender(p, override) {
    if (override) return override;
    return state.voice === "auto" ? (p.gender || "female") : state.voice;
  }

  function stopAudio(clearAuto = true) {
    clearTimeout(state.timer);
    state.timer = null;
    audio.pause();
    try { audio.currentTime = 0; } catch (_) {}
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    state.isPlaying = false;
    if (clearAuto) state.autoPlay = false;
    updateMiniPlayer();
    highlightPlaying();
  }

  function speakFallback(text, rate, onEnd) {
    if (!("speechSynthesis" in window)) {
      if (onEnd) onEnd();
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ja-JP";
    u.rate = rate;
    u.onend = () => onEnd && onEnd();
    u.onerror = () => onEnd && onEnd();
    window.speechSynthesis.speak(u);
  }

  function playFullSelfIntro(genderOverride = "female", rate = state.speed) {
    clearTimeout(state.timer);
    audio.pause();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();

    const key = `${genderOverride}/p0_full`;
    const url = getAudioUrl(key);
    state.playingId = "p0_full";
    state.isPlaying = true;
    state.autoPlay = false;

    const gTxt = genderOverride === "male" ? "Nam (Keita)" : "Nữ (Nanami)";
    miniSub.textContent = `Đang phát trọn bài Tự giới thiệu • ${gTxt} • ${rate}x`;
    miniJp.textContent = "⭐ Hikari (PTIT): はじめまして。PTIT情報技術学部3年生のHikariと申します...";
    btnPlay.textContent = "⏸";

    const done = () => {
      state.isPlaying = false;
      btnPlay.textContent = "▶";
      miniSub.textContent = `Đã xong bài Tự giới thiệu • ${gTxt}`;
    };

    audio.onloadedmetadata = () => { audio.defaultPlaybackRate = rate; audio.playbackRate = rate; };
    audio.onended = done;
    audio.onerror = () => speakFallback(SELF_INTRO_FULL.tts, rate, done);
    audio.src = url;
    audio.defaultPlaybackRate = rate;
    audio.playbackRate = rate;
    const pr = audio.play();
    if (pr && pr.then) pr.then(() => { audio.playbackRate = rate; }).catch(() => speakFallback(SELF_INTRO_FULL.tts, rate, done));
  }

  function playAnswer(p, opts = {}) {
    if (!p || !p.answer) return;
    const { rate = state.speed, genderOverride = null } = opts;
    clearTimeout(state.timer);
    audio.pause();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();

    const g = genderOverride || (state.voice === "male" ? "male" : "female");
    const key = g === "male" ? p.ansMale : p.ansFemale;
    const url = getAudioUrl(key);

    state.playingId = p.id;
    state.isPlaying = true;
    state.autoPlay = false;

    const gTxt = g === "male" ? "Nam" : "Nữ";
    miniSub.textContent = `💬 Đang phát câu trả lời mẫu • ${gTxt} • ${rate}x`;
    miniJp.textContent = `Trả lời P${p.setId}#${p.num}: ${p.answer.jp}`;
    btnPlay.textContent = "⏸";
    highlightPlaying();

    const onDone = () => {
      state.isPlaying = false;
      btnPlay.textContent = "▶";
      miniSub.textContent = `Đã xong câu trả lời mẫu • ${gTxt}`;
      highlightPlaying();
    };

    audio.onloadedmetadata = () => { audio.defaultPlaybackRate = rate; audio.playbackRate = rate; };
    audio.onended = onDone;
    audio.onerror = () => speakFallback(p.answer.tts || p.answer.jp, rate, onDone);
    audio.src = url;
    audio.defaultPlaybackRate = rate;
    audio.playbackRate = rate;
    const pr = audio.play();
    if (pr && pr.then) pr.then(() => { audio.playbackRate = rate; }).catch(() => speakFallback(p.answer.tts || p.answer.jp, rate, onDone));
  }

  function playQA(p) {
    if (!p || !p.answer) return;
    const qRate = state.speed;
    clearTimeout(state.timer);
    audio.pause();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();

    const qGender = resolveGender(p);
    const qUrl = getAudioUrl(qGender === "male" ? p.keyMale : p.keyFemale);

    state.playingId = p.id;
    state.isPlaying = true;
    state.autoPlay = false;

    if (!state.heard.has(p.id)) {
      state.heard.add(p.id);
      saveSet("nihongo_heard_v2", state.heard);
    }

    miniSub.textContent = `🔁 Hỏi → Đáp (Đang đọc câu hỏi...) • ${qRate}x`;
    miniJp.textContent = `Hỏi P${p.setId}#${p.num}: ${p.jp}`;
    btnPlay.textContent = "⏸";
    highlightPlaying();

    const afterQ = () => {
      state.timer = setTimeout(() => {
        playAnswer(p, { rate: qRate });
      }, 850);
    };

    audio.onloadedmetadata = () => { audio.defaultPlaybackRate = qRate; audio.playbackRate = qRate; };
    audio.onended = afterQ;
    audio.onerror = () => speakFallback(p.tts || p.jp, qRate, afterQ);
    audio.src = qUrl;
    audio.defaultPlaybackRate = qRate;
    audio.playbackRate = qRate;
    const pr = audio.play();
    if (pr && pr.then) pr.then(() => { audio.playbackRate = qRate; }).catch(() => speakFallback(p.tts || p.jp, qRate, afterQ));
  }

  function playPhrase(p, opts = {}) {
    if (!p) return;
    const { rate = state.speed, genderOverride = null, isAuto = false } = opts;
    clearTimeout(state.timer);
    audio.pause();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();

    const g = resolveGender(p, genderOverride);
    const key = g === "male" ? p.keyMale : p.keyFemale;
    const url = getAudioUrl(key);

    state.playingId = p.id;
    state.isPlaying = true;
    state.autoPlay = isAuto;

    if (!state.heard.has(p.id)) {
      state.heard.add(p.id);
      saveSet("nihongo_heard_v2", state.heard);
    }

    const foundIdx = state.list.findIndex((x) => x.id === p.id);
    if (foundIdx !== -1) state.idx = foundIdx;

    updateMiniPlayer(p, g, rate);
    highlightPlaying();

    const onDone = () => {
      state.isPlaying = false;
      updateMiniPlayer(p, g, rate);
      highlightPlaying();
      if (state.loopOne) {
        state.timer = setTimeout(() => playPhrase(p, { isAuto: state.autoPlay }), state.pauseMs);
        return;
      }
      if (state.autoPlay) {
        const nextIdx = state.idx + 1;
        if (nextIdx < state.list.length) {
          state.timer = setTimeout(() => {
            state.idx = nextIdx;
            const np = state.list[nextIdx];
            if (state.view === "flashcard") renderFlashcard();
            playPhrase(np, { isAuto: true });
            const el = document.querySelector(`[data-id="${np.id}"]`);
            if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }, state.pauseMs);
        } else {
          state.autoPlay = false;
          toast("🎉 Đã phát xong danh sách!");
          if (state.view === "list") renderBanner();
        }
      }
    };

    audio.onloadedmetadata = () => { audio.defaultPlaybackRate = rate; audio.playbackRate = rate; };
    audio.onended = onDone;
    audio.onerror = () => speakFallback(p.tts || p.jp, rate, onDone);
    audio.src = url;
    audio.defaultPlaybackRate = rate;
    audio.playbackRate = rate;
    const pr = audio.play();
    if (pr && pr.then) pr.then(() => { audio.playbackRate = rate; }).catch(() => speakFallback(p.tts || p.jp, rate, onDone));
  }

  function highlightPlaying() {
    document.querySelectorAll(".p-card").forEach((c) => {
      const isNow = c.dataset.id === state.playingId && state.isPlaying;
      c.classList.toggle("playing", isNow);
      if (state.heard.has(c.dataset.id) && !c.querySelector(".c-heard")) {
        const badges = c.querySelector(".card-badges");
        if (badges) badges.insertAdjacentHTML("beforeend", `<span class="c-heard">✓ Đã nghe</span>`);
      }
    });
  }

  function updateMiniPlayer(p, g, rate) {
    btnPlay.textContent = state.isPlaying ? "⏸" : "▶";
    btnLoop.classList.toggle("on", state.loopOne);
    const active = p || ALL_PHRASES.find((x) => x.id === state.playingId);
    if (active) {
      const gTxt = (g || resolveGender(active)) === "male" ? "Nam" : "Nữ";
      const prefix = active.setId === 0 ? "Tự giới thiệu" : `P${active.setId}`;
      miniSub.textContent = `${state.autoPlay ? "Tự động" : state.isPlaying ? "Đang phát" : "Tạm dừng"} • ${gTxt} • ${rate || state.speed}x`;
      miniJp.textContent = `${prefix} #${active.num}: ${active.jp}`;
    }
  }

  function switchView(viewName, tabOverride = null) {
    if (viewName === "quiz") stopAudio(true);
    state.view = viewName;
    if (tabOverride !== null) {
      state.tab = tabOverride;
      state.idx = 0;
    }
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === viewName));
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================================================
  // 1. RENDER CLEAN DASHBOARD (No expanded intro block on top!)
  // =========================================================================
  function renderSelfIntroCardHTML() {
    return `
    <div class="intro-spotlight">
      <div class="spotlight-head">
        <div>
          <span class="spotlight-tag">⭐ BÀI GIỚI THIỆU BẢN THÂN • 自己紹介</span>
          <h3>Hikari — Sinh viên năm 3 CNTT PTIT</h3>
        </div>
      </div>

      <div class="skill-tags">
        <span class="skill-pill">🎓 PTIT 情報技術学部 3年生</span>
        <span class="skill-pill">💻 Java • C++ • Python</span>
        <span class="skill-pill">🤝 Teamwork & 好奇心</span>
        <span class="skill-pill">🚀 IT Internship</span>
      </div>

      <div class="intro-preview-box">
        <div class="intro-preview-jp">${SELF_INTRO_FULL.ruby}</div>
        <div class="intro-preview-hira"><span class="hira-tag">ひらがな</span>${SELF_INTRO_FULL.hira}</div>
        <div class="intro-preview-vi">${SELF_INTRO_FULL.vi}</div>
      </div>

      <div class="spotlight-actions">
        <button class="sp-btn primary js-intro-female" type="button">🔊 Nghe trọn bài (Nữ)</button>
        <button class="sp-btn rose js-intro-male" type="button">👨 Nghe trọn bài (Nam)</button>
        <button class="sp-btn soft js-intro-slow" type="button">🐢 Nghe chậm 0.7x</button>
        <button class="sp-btn outline js-intro-auto" type="button">▶ Phát từng câu (6)</button>
      </div>
    </div>`;
  }

  function bindSelfIntroButtons(container) {
    const f = container.querySelector(".js-intro-female");
    const m = container.querySelector(".js-intro-male");
    const s = container.querySelector(".js-intro-slow");
    const au = container.querySelector(".js-intro-auto");
    if (f) f.addEventListener("click", () => playFullSelfIntro("female", state.speed));
    if (m) m.addEventListener("click", () => playFullSelfIntro("male", state.speed));
    if (s) s.addEventListener("click", () => playFullSelfIntro(state.voice === "male" ? "male" : "female", 0.7));
    if (au) au.addEventListener("click", () => {
      state.list = getList();
      if (state.list.length) playPhrase(state.list[0], { isAuto: true });
    });
  }

  function buildAnswerBoxHTML(p) {
    if (!p.answer) return "";
    return `
      <div class="ans-box">
        <div class="ans-head">
          <span class="ans-badge">💬 Gợi ý trả lời (Đúng trọng tâm)</span>
          <div class="ans-ctrl-row">
            <button class="ans-btn js-ans-play" data-id="${p.id}" type="button">🔊 Nghe trả lời</button>
            <button class="ans-btn slow js-ans-slow" data-id="${p.id}" type="button">🐢 0.7x</button>
            <button class="ans-btn qa js-ans-qa" data-id="${p.id}" type="button" title="Nghe câu hỏi trước rồi nghe câu trả lời">🔁 Hỏi→Đáp</button>
          </div>
        </div>
        <div class="ans-jp">${p.answer.ruby}</div>
        <div class="hira-pill"><span class="hira-tag">ひらがな</span>${p.answer.hira}</div>
        <div class="romaji-txt">(${p.answer.romaji})</div>
        <div class="ans-vi">${p.answer.vi}</div>
      </div>`;
  }

  function buildPhraseCardHTML(p, showSetBadge = false) {
    const fav = state.favorites.has(p.id);
    const heard = state.heard.has(p.id);
    const playing = state.playingId === p.id && state.isPlaying;
    const spTxt = p.speaker === "candidate" ? "👤 Ứng viên" : "💼 Nhà tuyển dụng";
    const setLabel = p.setId === 0 ? "Tự giới thiệu" : `P${p.setId}`;
    return `
    <article class="p-card ${playing ? "playing" : ""}" data-id="${p.id}">
      <div>
        <div class="card-top">
          <div class="card-badges">
            <span class="c-num" style="background:${p.setColor}">${p.num}</span>
            ${showSetBadge ? `<span style="font-size:0.72rem;font-weight:700;color:var(--muted);">${setLabel}</span>` : ""}
            <span class="c-speaker ${p.speaker}">${spTxt}</span>
            ${heard ? `<span class="c-heard">✓ Đã nghe</span>` : ""}
          </div>
          <button class="fav-btn ${fav ? "active" : ""}" data-id="${p.id}" type="button">${fav ? "★" : "☆"}</button>
        </div>

        <div class="card-body">
          <div class="scene-art ${p.gender === "male" ? "male" : ""}">
            ${renderCharacterSceneSVG(p)}
            <span class="prop-ico">${p.prop || "🌸"}</span>
          </div>
          <div>
            <div class="jp-txt">${p.ruby}</div>
            <div class="hira-pill"><span class="hira-tag">ひらがな</span>${p.hira}</div>
            <div class="romaji-txt">(${p.romaji})</div>
            <div class="vi-txt">${p.vi}</div>
          </div>
        </div>

        <div class="ctx-box"><strong>📌 Ngữ cảnh:</strong> ${p.context}</div>
        ${buildAnswerBoxHTML(p)}
      </div>

      <div class="card-actions">
        <button class="btn-play" data-id="${p.id}" type="button">🔊 Nghe ${p.answer ? "câu hỏi" : ""}</button>
        <button class="btn-slow" data-id="${p.id}" type="button">🐢 0.7x</button>
        <button class="btn-voice" data-id="${p.id}" data-g="female" type="button" title="Giọng Nữ">👩</button>
        <button class="btn-voice" data-id="${p.id}" data-g="male" type="button" title="Giọng Nam">👨</button>
      </div>
    </article>`;
  }

  function bindPhraseCards(container, listRef) {
    container.querySelectorAll(".p-card").forEach((c) => {
      c.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        c.classList.toggle("revealed");
        playPhrase(listRef.find((x) => x.id === c.dataset.id), { isAuto: false });
      });
    });

    container.querySelectorAll(".btn-play").forEach((b) => {
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        playPhrase(listRef.find((x) => x.id === b.dataset.id), { isAuto: false });
      });
    });

    container.querySelectorAll(".btn-slow").forEach((b) => {
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        playPhrase(listRef.find((x) => x.id === b.dataset.id), { rate: 0.7, isAuto: false });
      });
    });

    container.querySelectorAll(".btn-voice").forEach((b) => {
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        playPhrase(listRef.find((x) => x.id === b.dataset.id), { genderOverride: b.dataset.g, isAuto: false });
      });
    });

    container.querySelectorAll(".js-ans-play").forEach((b) => {
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        playAnswer(listRef.find((x) => x.id === b.dataset.id));
      });
    });

    container.querySelectorAll(".js-ans-slow").forEach((b) => {
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        playAnswer(listRef.find((x) => x.id === b.dataset.id), { rate: 0.7 });
      });
    });

    container.querySelectorAll(".js-ans-qa").forEach((b) => {
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        playQA(listRef.find((x) => x.id === b.dataset.id));
      });
    });

    container.querySelectorAll(".fav-btn").forEach((b) => {
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = b.dataset.id;
        if (state.favorites.has(id)) { state.favorites.delete(id); toast("Đã bỏ lưu"); }
        else { state.favorites.add(id); toast("★ Đã lưu câu này"); }
        saveSet("nihongo_mobile_favs", state.favorites);
        renderAll();
      });
    });
  }

  function renderDashboard() {
    const totalPhrases = ALL_PHRASES.length;

    dashView.innerHTML = `
      <!-- Quick Action Cards -->
      <div class="quick-actions">
        <button class="qa-card" id="qaIntro" type="button" style="border-color:#c7c9ff;background:#f7f7ff;">
          <div class="qa-ico" style="background:#e5e7ff;">🎤</div>
          <div><div class="qa-title">Tự giới thiệu</div><div class="qa-sub">Trang riêng Hikari • PTIT</div></div>
        </button>
        <button class="qa-card" id="qaAuto" type="button">
          <div class="qa-ico" style="background:#fdecef;">🎧</div>
          <div><div class="qa-title">Nghe thụ động</div><div class="qa-sub">Phát liên tục 80 câu</div></div>
        </button>
        <button class="qa-card" id="qaFc" type="button">
          <div class="qa-ico" style="background:#ebf9f2;">🃏</div>
          <div><div class="qa-title">Thẻ vuốt</div><div class="qa-sub">Ôn nhanh trên điện thoại</div></div>
        </button>
        <button class="qa-card" id="qaQuiz" type="button">
          <div class="qa-ico" style="background:#fff7db;">🎯</div>
          <div><div class="qa-title">Kiểm tra nghe</div><div class="qa-sub">Trắc nghiệm 4 đáp án</div></div>
        </button>
      </div>

      <!-- 9 Study Modules Grid -->
      <div class="section-heading">
        <h3>📚 Lộ trình luyện phỏng vấn</h3>
        <span>9 chủ đề • ${totalPhrases} câu</span>
      </div>

      <div class="topic-grid">
        ${INTERVIEW_SETS.map((s) => {
          const setHeard = s.phrases.filter((p) => state.heard.has(`p${s.id}_${String(p.num).padStart(2, "0")}`)).length;
          const setPct = Math.round((setHeard / s.phrases.length) * 100);
          const badgeTxt = s.id === 0 ? "🎤 Tự giới thiệu" : `Phần ${s.id}`;
          return `
          <button class="topic-card ${s.featured ? "featured" : ""}" data-set="${s.id}" type="button">
            <div>
              <div class="topic-top">
                <span class="topic-num" style="background:${s.color}">${badgeTxt}</span>
                <span class="topic-count">${s.id === 0 ? "Trọn bài + 6 câu" : `${setHeard}/${s.phrases.length} câu`}</span>
              </div>
              <div class="topic-title" style="margin-top:8px;">${s.title.replace(/^Phần \d+:\s*/, "")}</div>
              <div class="topic-desc" style="margin-top:3px;">${s.subtitle}</div>
            </div>
            <div class="topic-prog-bar">
              <div class="topic-prog-fill" style="width:${setPct}%;background:${s.color};"></div>
            </div>
          </button>`;
        }).join("")}
      </div>
    `;

    document.getElementById("qaIntro").addEventListener("click", () => switchView("intro"));
    document.getElementById("qaAuto").addEventListener("click", () => {
      switchView("list", "all");
      if (state.list.length) playPhrase(state.list[0], { isAuto: true });
    });
    document.getElementById("qaFc").addEventListener("click", () => switchView("flashcard", 1));
    document.getElementById("qaQuiz").addEventListener("click", () => switchView("quiz"));

    dashView.querySelectorAll(".topic-card").forEach((card) => {
      card.addEventListener("click", () => {
        const sid = Number(card.dataset.set);
        if (sid === 0) switchView("intro");
        else switchView("list", sid);
      });
    });
  }

  // =========================================================================
  // 2. DEDICATED SELF-INTRODUCTION PAGE (Only shown when clicked!)
  // =========================================================================
  function renderIntroPage() {
    const introSet = INTERVIEW_SETS.find((s) => s.id === 0);
    const introPhrases = state.list;

    introView.innerHTML = `
      <div class="page-back-row">
        <button class="back-btn" id="introBackBtn" type="button">← Quay lại Tổng quan</button>
        <span style="font-size:0.78rem;font-weight:800;color:var(--indigo-dark);">🎤 Trang riêng Tự giới thiệu</span>
      </div>

      ${renderSelfIntroCardHTML()}

      <div class="section-heading" style="margin-top:6px;">
        <h3>📖 Luyện chi tiết từng câu (${introPhrases.length} câu)</h3>
        <span>Chạm từng câu để nghe & nhại theo</span>
      </div>

      <div class="card-grid" id="introCardsMount">
        ${introPhrases.map((p) => buildPhraseCardHTML(p, false)).join("")}
      </div>

      <div class="tips-box">
        <h3>💡 Mẹo trình bày bài Giới thiệu bản thân (自己紹介)</h3>
        <ul>${introSet.tips.map((t) => `<li>${t}</li>`).join("")}</ul>
        <div style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--border);font-size:0.84rem;">
          <strong style="color:var(--primary-dark);">🌸 ${introSet.cheer.jp}</strong> (${introSet.cheer.hira}) — ${introSet.cheer.vi}
        </div>
      </div>
    `;

    document.getElementById("introBackBtn").addEventListener("click", () => switchView("dashboard"));
    bindSelfIntroButtons(introView);
    bindPhraseCards(document.getElementById("introCardsMount"), introPhrases);
  }

  // =========================================================================
  // 3. RENDER TABS & STUDY LIST (80 Interview Phrases)
  // =========================================================================
  function renderTabs() {
    const interviewOnly = INTERVIEW_SETS.filter((s) => s.id !== 0);
    const items = [
      ...interviewOnly.map((s) => ({
        k: s.id,
        label: `Phần ${s.id}`,
        c: s.color,
      })),
      { k: "all", label: `Tất cả (80)`, c: "#1f2433" },
      { k: "fav", label: `★ Lưu (${state.favorites.size})`, c: "#e6a700" },
    ];
    tabsEl.innerHTML = items.map((t) => `
      <button class="set-tab ${state.tab === t.k ? "active" : ""}" data-k="${t.k}" type="button">
        <span class="tab-dot" style="background:${t.c}"></span>${t.label}
      </button>`).join("");

    tabsEl.querySelectorAll(".set-tab").forEach((b) => {
      b.addEventListener("click", () => {
        const v = b.dataset.k;
        state.tab = v === "all" || v === "fav" ? v : Number(v);
        state.idx = 0;
        renderAll();
      });
    });
  }

  function renderBanner() {
    const count = state.list.length;
    let title = `Tất cả ${count} mẫu câu phỏng vấn`;
    let sub = "Bấm vào từng câu để nghe giọng Nhật bản xứ";
    let color = "#e85d75";
    let mascot = "cat";
    let doc = "履歴書";

    if (state.tab === "fav") {
      title = `Các câu đã lưu (${count})`;
      sub = "Ôn tập nhanh những câu bạn đã đánh dấu ★";
      color = "#e6a700";
      mascot = "bunny";
    } else if (typeof state.tab === "number") {
      const s = INTERVIEW_SETS.find((x) => x.id === state.tab) || INTERVIEW_SETS[1];
      title = s.title;
      sub = s.subtitle;
      color = s.color;
      mascot = s.mascot;
      doc = s.badgeDoc;
    }

    bannerEl.style.borderLeftColor = color;
    bannerEl.innerHTML = `
      <div class="banner-mascot">${renderMascotSVG(mascot, doc)}</div>
      <div class="banner-info">
        <h2>${title}</h2>
        <p>${sub}</p>
        <button class="play-all-btn" id="playAllBtn" type="button">
          ${state.autoPlay && state.isPlaying ? "⏹ Dừng phát tự động" : `▶ Nghe liên tục (${count} câu)`}
        </button>
      </div>
    `;
    document.getElementById("playAllBtn").addEventListener("click", () => {
      if (!state.list.length) return;
      if (state.autoPlay && state.isPlaying) {
        stopAudio(true);
        renderBanner();
      } else {
        playPhrase(state.list[state.idx] || state.list[0], { isAuto: true });
        renderBanner();
      }
    });
  }

  function renderList() {
    renderBanner();

    if (!state.list.length) {
      cardListEl.innerHTML = `<div class="tips-box" style="grid-column:1/-1;text-align:center;color:var(--muted);">Không có mẫu câu phù hợp. Thử đổi bộ lọc hoặc từ khóa tìm kiếm nhé!</div>`;
      tipsEl.innerHTML = "";
      return;
    }

    const showSetBadge = typeof state.tab !== "number";
    cardListEl.innerHTML = state.list.map((p) => buildPhraseCardHTML(p, showSetBadge)).join("");
    bindPhraseCards(cardListEl, state.list);

    if (typeof state.tab === "number") {
      const s = INTERVIEW_SETS.find((x) => x.id === state.tab);
      if (s) {
        tipsEl.innerHTML = `
          <div class="tips-box">
            <h3>💡 Mẹo nhỏ phỏng vấn (Phần ${s.id})</h3>
            <ul>${s.tips.map((t) => `<li>${t}</li>`).join("")}</ul>
            <div style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--border);font-size:0.84rem;">
              <strong style="color:var(--primary-dark);">🌸 ${s.cheer.jp}</strong> (${s.cheer.hira}) — ${s.cheer.vi}
            </div>
          </div>`;
      }
    } else {
      tipsEl.innerHTML = "";
    }
  }

  // =========================================================================
  // 3. SWIPEABLE FLASHCARD VIEW
  // =========================================================================
  function renderFlashcard() {
    if (!state.list.length) {
      fcView.innerHTML = `<div class="tips-box" style="text-align:center;">Không có thẻ nào trong bộ lọc hiện tại.</div>`;
      return;
    }
    if (state.idx >= state.list.length) state.idx = 0;
    const p = state.list[state.idx];
    const fav = state.favorites.has(p.id);
    const spTxt = p.speaker === "candidate" ? "👤 Ứng viên nói" : "💼 Nhà tuyển dụng hỏi";
    const setTxt = p.setId === 0 ? "Tự giới thiệu" : `Phần ${p.setId}`;

    fcView.innerHTML = `
      <div class="fc-wrap">
        <div class="fc-progress">
          <span>🃏 Thẻ ${state.idx + 1} / ${state.list.length} (${setTxt} #${p.num})</span>
          <span>👈 Vuốt trái / phải 👉</span>
        </div>

        <div class="fc-card" id="fcCard">
          <div class="card-top">
            <span class="c-speaker ${p.speaker}">${spTxt}</span>
            <button class="fav-btn ${fav ? "active" : ""}" id="fcFav" type="button">${fav ? "★" : "☆"}</button>
          </div>

          <div class="fc-scene ${p.gender === "male" ? "male" : ""}">
            ${renderCharacterSceneSVG(p)}
            <span class="prop-ico">${p.prop || "🌸"}</span>
          </div>

          <div class="fc-jp">${p.ruby}</div>
          <div class="hira-pill" style="text-align:center;"><span class="hira-tag">ひらがな</span>${p.hira}</div>

          <div class="fc-reveal ${state.fcReveal ? "" : "hidden"}">
            <div class="romaji-txt" style="text-align:center;">(${p.romaji})</div>
            <div class="vi-txt" style="text-align:center;font-size:1rem;margin-top:4px;">${p.vi}</div>
            <div class="ctx-box"><strong>📌 Ngữ cảnh:</strong> ${p.context}</div>
            ${buildAnswerBoxHTML(p)}
          </div>

          <div class="fc-audio-row">
            <button class="btn-play fc-big" id="fcPlay" type="button">🔊 Nghe chuẩn</button>
            <button class="btn-slow fc-big" id="fcSlow" type="button">🐢 Nghe chậm</button>
          </div>
        </div>

        <div class="fc-nav">
          <button class="fc-nbtn" id="fcPrev" type="button">← Thẻ trước</button>
          <button class="fc-nbtn" id="fcToggle" type="button">${state.fcReveal ? "🙈 Ẩn nghĩa" : "👁 Hiện nghĩa"}</button>
          <button class="fc-nbtn" id="fcNext" type="button">Thẻ sau →</button>
        </div>
      </div>
    `;

    document.getElementById("fcPlay").addEventListener("click", () => playPhrase(p, { isAuto: false }));
    document.getElementById("fcSlow").addEventListener("click", () => playPhrase(p, { rate: 0.7, isAuto: false }));
    fcView.querySelectorAll(".js-ans-play").forEach((b) => b.addEventListener("click", () => playAnswer(p)));
    fcView.querySelectorAll(".js-ans-slow").forEach((b) => b.addEventListener("click", () => playAnswer(p, { rate: 0.7 })));
    fcView.querySelectorAll(".js-ans-qa").forEach((b) => b.addEventListener("click", () => playQA(p)));
    document.getElementById("fcToggle").addEventListener("click", () => { state.fcReveal = !state.fcReveal; renderFlashcard(); });
    document.getElementById("fcFav").addEventListener("click", () => {
      if (state.favorites.has(p.id)) state.favorites.delete(p.id);
      else state.favorites.add(p.id);
      saveSet("nihongo_mobile_favs", state.favorites);
      renderTabs();
      renderFlashcard();
    });

    const goPrev = () => { state.idx = state.idx > 0 ? state.idx - 1 : state.list.length - 1; renderFlashcard(); playPhrase(state.list[state.idx], { isAuto: false }); };
    const goNext = () => { state.idx = (state.idx + 1) % state.list.length; renderFlashcard(); playPhrase(state.list[state.idx], { isAuto: false }); };
    document.getElementById("fcPrev").addEventListener("click", goPrev);
    document.getElementById("fcNext").addEventListener("click", goNext);

    const fcCard = document.getElementById("fcCard");
    let sx = 0, sy = 0;
    fcCard.addEventListener("touchstart", (e) => { sx = e.changedTouches[0].screenX; sy = e.changedTouches[0].screenY; }, { passive: true });
    fcCard.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].screenX - sx;
      const dy = e.changedTouches[0].screenY - sy;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) goNext();
        else goPrev();
      }
    }, { passive: true });
  }

  // =========================================================================
  // 4. LISTENING QUIZ VIEW
  // =========================================================================
  function renderQuiz() {
    const pool = state.list.length >= 4 ? state.list : ALL_PHRASES;
    const target = pool[Math.floor(Math.random() * pool.length)];
    const distractors = [];
    const used = new Set([target.vi]);
    while (distractors.length < 3) {
      const c = ALL_PHRASES[Math.floor(Math.random() * ALL_PHRASES.length)];
      if (!used.has(c.vi)) { used.add(c.vi); distractors.push(c); }
    }
    const opts = [target, ...distractors].sort(() => Math.random() - 0.5);
    quiz.current = target;
    quiz.answered = false;

    quizView.innerHTML = `
      <div class="quiz-box">
        <div class="quiz-stats">
          <span>🎯 Đúng: ${quiz.score}/${quiz.total}</span>
          <span>🔥 Chuỗi: ${quiz.streak} (Cao nhất: ${quiz.best})</span>
        </div>

        <div class="quiz-audio">
          <button class="quiz-play" id="qPlay" type="button">🔊</button>
          <div style="display:flex;justify-content:center;gap:8px;">
            <button class="btn-slow" id="qSlow" type="button" style="padding:0 12px;">🐢 Nghe chậm</button>
            <button class="btn-voice" id="qShow" type="button" style="padding:0 12px;font-size:0.8rem;">👁 Hiện chữ</button>
          </div>
          <div id="qReveal" class="hidden" style="margin-top:12px;text-align:left;background:#fff;padding:11px;border-radius:12px;border:1px solid var(--border);">
            <div class="jp-txt" style="font-size:1.05rem;">${target.ruby}</div>
            <div class="hira-pill"><span class="hira-tag">ひらがな</span>${target.hira}</div>
            <div class="romaji-txt">(${target.romaji})</div>
            <div class="ctx-box"><strong>📌 Ngữ cảnh:</strong> ${target.context}</div>
          </div>
        </div>

        <div class="quiz-opts" id="qOpts">
          ${opts.map((o, i) => `<button class="quiz-opt" data-id="${o.id}" type="button"><strong>${String.fromCharCode(65 + i)}.</strong> ${o.vi}</button>`).join("")}
        </div>

        <div style="margin-top:14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <span id="qFb" style="font-size:0.86rem;font-weight:800;"></span>
          <button class="play-all-btn" id="qNext" type="button" style="margin-top:0;">Câu tiếp →</button>
        </div>
      </div>
    `;

    document.getElementById("qPlay").addEventListener("click", () => playPhrase(target, { isAuto: false }));
    document.getElementById("qSlow").addEventListener("click", () => playPhrase(target, { rate: 0.7, isAuto: false }));
    document.getElementById("qShow").addEventListener("click", () => document.getElementById("qReveal").classList.toggle("hidden"));
    document.getElementById("qNext").addEventListener("click", renderQuiz);

    const optsBox = document.getElementById("qOpts");
    optsBox.querySelectorAll(".quiz-opt").forEach((b) => {
      b.addEventListener("click", () => {
        if (quiz.answered) return;
        quiz.answered = true;
        quiz.total += 1;
        const ok = b.dataset.id === target.id;
        const fb = document.getElementById("qFb");
        if (ok) {
          quiz.score += 1;
          quiz.streak += 1;
          if (quiz.streak > quiz.best) quiz.best = quiz.streak;
          b.classList.add("correct");
          fb.style.color = "#166534";
          fb.textContent = "✅ Chính xác! Tuyệt vời!";
        } else {
          quiz.streak = 0;
          b.classList.add("wrong");
          optsBox.querySelector(`[data-id="${target.id}"]`).classList.add("correct");
          fb.style.color = "#991b1b";
          fb.textContent = "❌ Xem đáp án màu xanh nhé!";
        }
        saveQuizStats(quiz);
        document.getElementById("qReveal").classList.remove("hidden");
        optsBox.querySelectorAll(".quiz-opt").forEach((x) => (x.disabled = true));
      });
    });

    playPhrase(target, { isAuto: false });
  }

  function renderAll() {
    state.list = getList();
    const showTabs = state.view === "list" || state.view === "flashcard";
    tabsBar.classList.toggle("hidden", !showTabs);
    if (showTabs) renderTabs();

    dashView.classList.toggle("hidden", state.view !== "dashboard");
    introView.classList.toggle("hidden", state.view !== "intro");
    listView.classList.toggle("hidden", state.view !== "list");
    fcView.classList.toggle("hidden", state.view !== "flashcard");
    quizView.classList.toggle("hidden", state.view !== "quiz");

    if (state.view === "dashboard") renderDashboard();
    else if (state.view === "intro") renderIntroPage();
    else if (state.view === "list") renderList();
    else if (state.view === "flashcard") renderFlashcard();
    else renderQuiz();
  }

  // Global Events
  brandHomeBtn.addEventListener("click", () => switchView("dashboard"));

  quickSearchToggle.addEventListener("click", () => {
    searchBarWrap.classList.toggle("hidden");
    quickSearchToggle.classList.toggle("active", !searchBarWrap.classList.contains("hidden"));
    if (!searchBarWrap.classList.contains("hidden")) searchInput.focus();
  });

  filterBtn.addEventListener("click", () => {
    drawerEl.classList.toggle("hidden");
    filterBtn.classList.toggle("active", !drawerEl.classList.contains("hidden"));
  });

  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    state.idx = 0;
    if (state.search.trim() && state.view === "dashboard") {
      state.view = "list";
      state.tab = "all";
      document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === "list"));
    }
    renderAll();
  });

  speakerSelect.addEventListener("change", (e) => { state.speaker = e.target.value; state.idx = 0; renderAll(); });
  voiceSelect.addEventListener("change", (e) => { state.voice = e.target.value; toast("Đã đổi giọng đọc"); });
  speedSelect.addEventListener("change", (e) => {
    state.speed = parseFloat(e.target.value);
    if (state.isPlaying) { audio.defaultPlaybackRate = state.speed; audio.playbackRate = state.speed; }
  });
  pauseSelect.addEventListener("change", (e) => { state.pauseMs = Number(e.target.value); });

  const bindChip = (el, key, cls) => {
    el.addEventListener("click", () => {
      state[key] = !state[key];
      document.body.classList.toggle(cls, !state[key]);
      el.classList.toggle("active", state[key]);
    });
  };
  bindChip(chipFuri, "showFuri", "hide-furi");
  bindChip(chipHira, "showHira", "hide-hira");
  bindChip(chipRomaji, "showRomaji", "hide-romaji");
  bindChip(chipVi, "showVi", "hide-vi");
  bindChip(chipCtx, "showCtx", "hide-ctx");
  bindChip(chipAns, "showAns", "hide-ans");

  btnPlay.addEventListener("click", () => {
    if (state.isPlaying) { stopAudio(true); if (state.view === "list") renderBanner(); }
    else if (state.playingId === "p0_full") playFullSelfIntro(state.voice === "male" ? "male" : "female", state.speed);
    else if (state.list.length) playPhrase(state.list[state.idx] || state.list[0], { isAuto: false });
  });
  btnPrev.addEventListener("click", () => {
    if (!state.list.length) return;
    state.idx = state.idx > 0 ? state.idx - 1 : state.list.length - 1;
    if (state.view === "flashcard") renderFlashcard();
    playPhrase(state.list[state.idx], { isAuto: state.autoPlay });
  });
  btnNext.addEventListener("click", () => {
    if (!state.list.length) return;
    state.idx = (state.idx + 1) % state.list.length;
    if (state.view === "flashcard") renderFlashcard();
    playPhrase(state.list[state.idx], { isAuto: state.autoPlay });
  });
  btnLoop.addEventListener("click", () => {
    state.loopOne = !state.loopOne;
    btnLoop.classList.toggle("on", state.loopOne);
    toast(state.loopOne ? "🔂 Bật lặp 1 câu" : "Tắt lặp 1 câu");
  });

  document.querySelectorAll(".nav-btn").forEach((b) => {
    b.addEventListener("click", () => switchView(b.dataset.view));
  });

  // Keyboard shortcuts for desktop users
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (e.code === "Space") { e.preventDefault(); btnPlay.click(); }
    else if (e.code === "ArrowRight") btnNext.click();
    else if (e.code === "ArrowLeft") btnPrev.click();
  });

  renderAll();
})();
