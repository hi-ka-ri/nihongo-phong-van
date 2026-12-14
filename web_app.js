(() => {
  // Direct MP3 streaming over HTTPS (instant load & 100% native on iOS Safari and Chrome)
  function getAudioUrl(key) {
    return `audio/${key}.mp3`;
  }

  const ALL_PHRASES = [];
  INTERVIEW_SETS.forEach((set) => {
    set.phrases.forEach((p) => {
      const padded = String(p.num).padStart(2, "0");
      ALL_PHRASES.push({
        ...p,
        id: `p${set.id}_${padded}`,
        setId: set.id,
        setTitle: set.title,
        setColor: set.color,
        keyFemale: `female/p${set.id}_${padded}`,
        keyMale: `male/p${set.id}_${padded}`,
      });
    });
  });

  function renderMascotSVG(type = "cat", docLabel = "履歴書") {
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
        <rect x="57" y="72" width="26" height="22" rx="3" fill="#fff8ec" stroke="#b38867" stroke-width="2"/>
        <text x="70" y="86" text-anchor="middle" font-size="8" font-weight="800" fill="#4a3830">${docLabel.slice(0, 3)}</text>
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
      <path d="M48 73 L52 73 L51 85 L49 85 Z" fill="#e85d75"/>
      <rect x="57" y="72" width="27" height="22" rx="3" fill="#fff8ec" stroke="#b38867" stroke-width="2"/>
      <text x="70.5" y="86" text-anchor="middle" font-size="8" font-weight="800" fill="#4a3830">${docLabel.slice(0, 3)}</text>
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

    // Expression variations by scene
    const isBowing = scene === "bow";
    const isThinking = scene === "question" || scene === "think_cloud";
    const isHappy = !isThinking;

    const headTransform = isBowing ? 'transform="translate(0, 8) rotate(8 64 56)"' : "";

    // Eyes
    const eyesSVG = isBowing
      ? `<path d="M52 57 Q56 53 60 57" fill="none" stroke="#3a2a24" stroke-width="2.6" stroke-linecap="round"/>
         <path d="M68 57 Q72 53 76 57" fill="none" stroke="#3a2a24" stroke-width="2.6" stroke-linecap="round"/>`
      : isThinking
      ? `<circle cx="56" cy="56" r="3.2" fill="#2c201b"/>
         <circle cx="57" cy="54.8" r="1.1" fill="#fff"/>
         <circle cx="72" cy="56" r="3.2" fill="#2c201b"/>
         <circle cx="73" cy="54.8" r="1.1" fill="#fff"/>
         <path d="M51 49 Q56 47 60 49" fill="none" stroke="${hair}" stroke-width="1.8" stroke-linecap="round"/>
         <path d="M68 48 Q72 46 77 49" fill="none" stroke="${hair}" stroke-width="1.8" stroke-linecap="round"/>`
      : `<circle cx="56" cy="56" r="3.3" fill="#2c201b"/>
         <circle cx="57.2" cy="54.6" r="1.2" fill="#fff"/>
         <circle cx="72" cy="56" r="3.3" fill="#2c201b"/>
         <circle cx="73.2" cy="54.6" r="1.2" fill="#fff"/>`;

    // Mouth
    const mouthSVG = isThinking
      ? `<path d="M61 66 Q64 64.5 67 66" fill="none" stroke="#a65b53" stroke-width="2.2" stroke-linecap="round"/>`
      : `<path d="M59 64.5 Q64 70 69 64.5" fill="none" stroke="#c85a62" stroke-width="2.4" stroke-linecap="round"/>`;

    // Hair (Female bob vs Male neat cut)
    const hairBackSVG = isMale
      ? ""
      : `<path d="M38 56 C35 74 42 84 48 84 L80 84 C86 84 93 74 90 56 C90 36 80 26 64 26 C48 26 38 36 38 56 Z" fill="${hair}" stroke="#3f271d" stroke-width="2.2"/>`;

    const hairFrontSVG = isMale
      ? `<path d="M40 53 C39 34 50 24 65 24 C81 24 90 35 88 53 C86 45 80 39 73 41 C69 37 62 36 55 41 C49 38 43 44 40 53 Z" fill="${hair}" stroke="#231b18" stroke-width="2.2" stroke-linejoin="round"/>
         <path d="M52 38 L55 46 M64 36 L65 46 M75 38 L73 45" stroke="#231b18" stroke-width="1.7" stroke-linecap="round"/>`
      : `<path d="M41 52 C41 34 51 25 64 25 C77 25 87 34 87 52 C83 44 76 41 70 43 C66 39 59 40 55 44 C49 41 44 45 41 52 Z" fill="${hair}" stroke="#3f271d" stroke-width="2.2" stroke-linejoin="round"/>`;

    // Background scene decor & foreground props per scene
    let bgDecor = "";
    let fgProps = "";

    switch (scene) {
      case "interview_desk":
        bgDecor = `<circle cx="24" cy="24" r="10" fill="#fde3e8" opacity="0.7"/>`;
        fgProps = `
          <rect x="8" y="106" width="112" height="22" rx="4" fill="#d9b28c" stroke="#997352" stroke-width="2"/>
          <rect x="44" y="101" width="32" height="12" rx="2" fill="#fff" stroke="#a69586" stroke-width="1.6"/>
          <circle cx="106" cy="86" r="11" fill="#465063" opacity="0.88"/>
          <path d="M92 106 C94 95 118 95 120 106 Z" fill="#465063" opacity="0.88"/>`;
        break;
      case "bow":
        bgDecor = `
          <path d="M22 30 L26 24 L30 30 M26 24 L26 35" stroke="#f29db0" stroke-width="2" stroke-linecap="round" fill="none"/>
          <path d="M98 34 L103 28 M102 42 L109 39" stroke="#f29db0" stroke-width="2.2" stroke-linecap="round"/>`;
        fgProps = `
          <ellipse cx="52" cy="112" rx="7" ry="5" fill="${skin}" stroke="#a67c63" stroke-width="1.6"/>
          <ellipse cx="76" cy="112" rx="7" ry="5" fill="${skin}" stroke="#a67c63" stroke-width="1.6"/>`;
        break;
      case "study_desk":
        bgDecor = `<rect x="16" y="18" width="22" height="16" rx="3" fill="#fff" stroke="#d9c6b4" stroke-width="1.6"/>
                   <line x1="20" y1="24" x2="34" y2="24" stroke="#d9c6b4" stroke-width="1.5"/>
                   <line x1="20" y1="29" x2="31" y2="29" stroke="#d9c6b4" stroke-width="1.5"/>`;
        fgProps = `
          <rect x="10" y="106" width="108" height="20" rx="4" fill="#d9b28c" stroke="#997352" stroke-width="2"/>
          <rect x="38" y="99" width="44" height="14" rx="2" fill="#fff" stroke="#8f8072" stroke-width="1.6"/>
          <line x1="72" y1="95" x2="84" y2="105" stroke="#3f88c5" stroke-width="2.6" stroke-linecap="round"/>`;
        break;
      case "point_up":
        bgDecor = `<path d="M96 22 L99 14 L102 22 L110 25 L102 28 L99 36 L96 28 L88 25 Z" fill="#ffd25a" stroke="#d99a1e" stroke-width="1.4"/>`;
        fgProps = `
          <rect x="88" y="66" width="8" height="24" rx="4" fill="${skin}" stroke="#a67c63" stroke-width="1.8"/>
          <circle cx="92" cy="91" r="7" fill="${skin}" stroke="#a67c63" stroke-width="1.8"/>`;
        break;
      case "question":
        bgDecor = `
          <circle cx="102" cy="30" r="15" fill="#e5f2ff" stroke="#85baf0" stroke-width="1.8"/>
          <text x="102" y="37" text-anchor="middle" font-size="20" font-weight="900" fill="#2c73b8">?</text>`;
        fgProps = `<circle cx="78" cy="79" r="6.5" fill="${skin}" stroke="#a67c63" stroke-width="1.7"/>`;
        break;
      case "chart_up":
        bgDecor = `
          <rect x="14" y="42" width="7" height="16" rx="2" fill="#9cd0f5"/>
          <rect x="24" y="34" width="7" height="24" rx="2" fill="#63aee8"/>
          <rect x="34" y="24" width="7" height="34" rx="2" fill="#3b9d6e"/>
          <path d="M14 38 L26 28 L39 18" fill="none" stroke="#e85d75" stroke-width="2.4" stroke-linecap="round"/>`;
        break;
      case "determined":
        bgDecor = `
          <path d="M22 26 C22 21 29 21 29 26 C29 31 22 35 22 35 C22 35 15 31 15 26 C15 21 22 21 22 26 Z" fill="#f78da7"/>
          <path d="M104 28 C104 23 111 23 111 28 C111 33 104 37 104 37 C104 37 97 33 97 28 C97 23 104 23 104 28 Z" fill="#f78da7"/>`;
        fgProps = `
          <circle cx="42" cy="96" r="7.5" fill="${skin}" stroke="#a67c63" stroke-width="1.8"/>
          <circle cx="86" cy="96" r="7.5" fill="${skin}" stroke="#a67c63" stroke-width="1.8"/>`;
        break;
      case "resume":
        fgProps = `
          <rect x="74" y="84" width="32" height="38" rx="4" fill="#fff" stroke="#7d6e63" stroke-width="2"/>
          <rect x="82" y="80" width="16" height="6" rx="2" fill="#c9966b"/>
          <line x1="80" y1="95" x2="100" y2="95" stroke="#b9a99d" stroke-width="2"/>
          <line x1="80" y1="102" x2="100" y2="102" stroke="#b9a99d" stroke-width="2"/>
          <line x1="80" y1="109" x2="94" y2="109" stroke="#b9a99d" stroke-width="2"/>`;
        break;
      case "team":
        bgDecor = `
          <circle cx="22" cy="30" r="7" fill="#b8dcf7"/>
          <path d="M13 46 C14 38 30 38 31 46 Z" fill="#b8dcf7"/>
          <circle cx="104" cy="30" r="7" fill="#fbd2dc"/>
          <path d="M95 46 C96 38 112 38 113 46 Z" fill="#fbd2dc"/>`;
        fgProps = `<circle cx="32" cy="88" r="7" fill="${skin}" stroke="#a67c63" stroke-width="1.8"/>`;
        break;
      case "laptop":
        fgProps = `
          <rect x="10" y="114" width="108" height="14" rx="3" fill="#d9b28c" stroke="#997352" stroke-width="1.8"/>
          <rect x="34" y="88" width="60" height="30" rx="4" fill="#dfe6ee" stroke="#5d6b7a" stroke-width="2"/>
          <circle cx="64" cy="103" r="4" fill="#9fb0c2"/>`;
        break;
      case "think_cloud":
        bgDecor = `
          <ellipse cx="101" cy="24" rx="18" ry="12" fill="#fff" stroke="#a8bad0" stroke-width="1.8"/>
          <circle cx="88" cy="39" r="3.2" fill="#fff" stroke="#a8bad0" stroke-width="1.5"/>
          <circle cx="96" cy="24" r="2" fill="#6b85a3"/>
          <circle cx="102" cy="24" r="2" fill="#6b85a3"/>
          <circle cx="108" cy="24" r="2" fill="#6b85a3"/>`;
        fgProps = `<circle cx="77" cy="79" r="6.5" fill="${skin}" stroke="#a67c63" stroke-width="1.7"/>`;
        break;
      case "wave_ask":
        bgDecor = `<path d="M20 26 Q24 18 30 22 M16 34 Q21 28 26 31" fill="none" stroke="#f29db0" stroke-width="2.2" stroke-linecap="round"/>`;
        fgProps = `<ellipse cx="29" cy="76" rx="7" ry="10" transform="rotate(-18 29 76)" fill="${skin}" stroke="#a67c63" stroke-width="1.8"/>`;
        break;
      case "calendar":
        bgDecor = `
          <rect x="12" y="18" width="28" height="26" rx="4" fill="#fff" stroke="#d47284" stroke-width="1.8"/>
          <rect x="12" y="18" width="28" height="8" rx="3" fill="#e85d75"/>
          <circle cx="20" cy="34" r="2.2" fill="#3f88c5"/>
          <circle cx="27" cy="34" r="2.2" fill="#e85d75"/>
          <circle cx="34" cy="34" r="2.2" fill="#3b9d6e"/>`;
        break;
      case "magnifier":
        fgProps = `
          <circle cx="96" cy="74" r="13" fill="#e5f5ff" fill-opacity="0.82" stroke="#4f657a" stroke-width="2.8"/>
          <line x1="87" y1="84" x2="77" y2="98" stroke="#4f657a" stroke-width="4" stroke-linecap="round"/>`;
        break;
      case "trophy_goal":
        bgDecor = `
          <path d="M18 18 L34 18 L32 31 C31 36 21 36 20 31 Z" fill="#ffd25a" stroke="#c98c1c" stroke-width="1.8"/>
          <line x1="26" y1="35" x2="26" y2="42" stroke="#c98c1c" stroke-width="2.5"/>
          <rect x="20" y="42" width="12" height="4" rx="1.5" fill="#c98c1c"/>`;
        break;
      default: // introduce
        bgDecor = `<path d="M22 28 L24 22 L26 28 L32 30 L26 32 L24 38 L22 32 L16 30 Z" fill="#ffd25a" opacity="0.9"/>`;
        fgProps = `<circle cx="64" cy="96" r="6.8" fill="${skin}" stroke="#a67c63" stroke-width="1.7"/>`;
        break;
    }

    return `
    <svg viewBox="0 0 128 134" aria-hidden="true">
      ${bgDecor}
      <!-- Body & Japanese Business Suit -->
      <path d="M28 132 C29 97 42 84 64 84 C86 84 99 97 100 132 Z" fill="${suit}" stroke="${suitStroke}" stroke-width="2.4"/>
      <!-- White Shirt Collar -->
      <path d="M51 84 L64 110 L77 84 Z" fill="#ffffff" stroke="#d0d4dc" stroke-width="1.4"/>
      ${
        isMale
          ? `<path d="M61 88 L67 88 L66 112 L64 116 L62 112 Z" fill="${tieColor}"/>`
          : `<path d="M51 84 L58 96 L64 90 L70 96 L77 84" fill="none" stroke="#d5dbe5" stroke-width="1.6"/>
             <circle cx="64" cy="95" r="2.2" fill="${tieColor}"/>`
      }
      <!-- Suit Lapels -->
      <path d="M51 84 L45 99 L55 103 L64 112 L73 103 L83 99 L77 84" fill="none" stroke="${suitStroke}" stroke-width="2" stroke-linejoin="round"/>
      <!-- Neck -->
      <rect x="58" y="74" width="12" height="14" rx="5" fill="${skin}"/>

      <!-- Head group -->
      <g ${headTransform}>
        ${hairBackSVG}
        <!-- Ears -->
        <circle cx="41" cy="57" r="4.5" fill="${skin}" stroke="#d9b296" stroke-width="1.3"/>
        <circle cx="87" cy="57" r="4.5" fill="${skin}" stroke="#d9b296" stroke-width="1.3"/>
        <!-- Face -->
        <ellipse cx="64" cy="55" rx="22" ry="23" fill="${skin}" stroke="#d9b296" stroke-width="1.6"/>
        <!-- Cheeks -->
        <ellipse cx="49" cy="62" rx="4.2" ry="2.5" fill="#f79bb0" opacity="0.55"/>
        <ellipse cx="79" cy="62" rx="4.2" ry="2.5" fill="#f79bb0" opacity="0.55"/>
        ${eyesSVG}
        ${mouthSVG}
        ${hairFrontSVG}
      </g>
      ${fgProps}
    </svg>`;
  }



  const state = {
    tab: 1,
    view: "list",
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
    favorites: new Set((() => { try { return JSON.parse(localStorage.getItem("nihongo_mobile_favs") || "[]"); } catch (_) { return []; } })()),
    list: [],
    idx: 0,
    playingId: null,
    isPlaying: false,
    autoPlay: false,
    timer: null,
    fcReveal: true,
  };

  const quiz = { score: 0, total: 0, streak: 0, current: null, answered: false };
  // Use real DOM <audio> element for maximum iOS Safari compatibility
  const audio = document.getElementById("globalAudio");

  const drawerEl = document.getElementById("drawer");
  const filterBtn = document.getElementById("filterBtn");
  const searchInput = document.getElementById("searchInput");
  const tabsEl = document.getElementById("tabs");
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
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1800);
  }

  function saveFavs() {
    try { localStorage.setItem("nihongo_mobile_favs", JSON.stringify([...state.favorites])); } catch (_) {}
  }

  function getList() {
    let arr = ALL_PHRASES;
    if (state.tab === "fav") arr = arr.filter((p) => state.favorites.has(p.id));
    else if (state.tab !== "all") arr = arr.filter((p) => p.setId === state.tab);
    if (state.speaker !== "all") arr = arr.filter((p) => p.speaker === state.speaker);
    const q = state.search.trim().toLowerCase();
    if (q) {
      arr = arr.filter((p) =>
        p.jp.toLowerCase().includes(q) ||
        p.hira.toLowerCase().includes(q) ||
        p.romaji.toLowerCase().includes(q) ||
        p.vi.toLowerCase().includes(q) ||
        p.context.toLowerCase().includes(q)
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
          renderBanner();
        }
      }
    };

    if (!url) {
      speakFallback(p.tts || p.jp, rate, onDone);
      return;
    }

    // iOS Safari resets playbackRate when src changes — apply on loadedmetadata & after play()
    audio.onloadedmetadata = () => {
      audio.defaultPlaybackRate = rate;
      audio.playbackRate = rate;
    };
    audio.onended = onDone;
    audio.onerror = () => speakFallback(p.tts || p.jp, rate, onDone);
    audio.src = url;
    audio.defaultPlaybackRate = rate;
    audio.playbackRate = rate;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => { audio.playbackRate = rate; })
        .catch(() => speakFallback(p.tts || p.jp, rate, onDone));
    }
  }

  function highlightPlaying() {
    document.querySelectorAll(".m-card").forEach((c) => {
      c.classList.toggle("playing", c.dataset.id === state.playingId && state.isPlaying);
    });
  }

  function updateMiniPlayer(p, g, rate) {
    btnPlay.textContent = state.isPlaying ? "⏸" : "▶";
    btnLoop.classList.toggle("on", state.loopOne);
    const active = p || ALL_PHRASES.find((x) => x.id === state.playingId);
    if (active) {
      const gTxt = (g || resolveGender(active)) === "male" ? "Nam" : "Nữ";
      miniSub.textContent = `${state.autoPlay ? "Tự động" : state.isPlaying ? "Đang phát" : "Tạm dừng"} • ${gTxt} • ${rate || state.speed}x`;
      miniJp.textContent = `P${active.setId}#${active.num}: ${active.jp}`;
    }
  }

  function renderTabs() {
    const items = [
      ...INTERVIEW_SETS.map((s) => ({ k: s.id, label: `Phần ${s.id}`, c: s.color })),
      { k: "all", label: `Tất cả (80)`, c: "#333" },
      { k: "fav", label: `★ Lưu (${state.favorites.size})`, c: "#e6a700" },
    ];
    tabsEl.innerHTML = items.map((t) => `
      <button class="m-tab ${state.tab === t.k ? "active" : ""}" data-k="${t.k}" type="button">
        <span class="m-dot" style="background:${t.c}"></span>${t.label}
      </button>`).join("");
    tabsEl.querySelectorAll(".m-tab").forEach((b) => {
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
      sub = "Ôn tập nhanh những câu bạn đánh dấu ★";
      color = "#e6a700";
      mascot = "bunny";
    } else if (typeof state.tab === "number") {
      const s = INTERVIEW_SETS.find((x) => x.id === state.tab);
      title = s.title;
      sub = s.subtitle;
      color = s.color;
      mascot = s.mascot;
      doc = s.badgeDoc;
    }

    bannerEl.style.borderLeftColor = color;
    bannerEl.innerHTML = `
      <div class="m-mascot">${renderMascotSVG(mascot, doc)}</div>
      <div class="m-banner-info">
        <h2>${title}</h2>
        <p>${sub}</p>
        <button class="m-play-all-btn" id="playAllBtn" type="button">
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
      cardListEl.innerHTML = `<div class="m-tips" style="text-align:center;color:var(--muted);">Không có mẫu câu phù hợp. Thử đổi bộ lọc nhé!</div>`;
      tipsEl.innerHTML = "";
      return;
    }

    cardListEl.innerHTML = state.list.map((p) => {
      const fav = state.favorites.has(p.id);
      const playing = state.playingId === p.id && state.isPlaying;
      const spTxt = p.speaker === "candidate" ? "👤 Ứng viên" : "💼 Nhà tuyển dụng";
      return `
      <article class="m-card ${playing ? "playing" : ""}" data-id="${p.id}">
        <div class="m-card-top">
          <div class="m-badges">
            <span class="m-num" style="background:${p.setColor}">${p.num}</span>
            ${typeof state.tab !== "number" ? `<span style="font-size:0.72rem;font-weight:700;color:var(--muted);">P${p.setId}</span>` : ""}
            <span class="m-speaker ${p.speaker}">${spTxt}</span>
          </div>
          <button class="m-fav-btn ${fav ? "active" : ""}" data-id="${p.id}" type="button">${fav ? "★" : "☆"}</button>
        </div>

        <div class="m-card-body">
          <div class="m-scene ${p.gender === "male" ? "male" : ""}">
            ${renderCharacterSceneSVG(p)}
            <span class="m-prop">${p.prop || "🌸"}</span>
          </div>
          <div>
            <div class="m-jp">${p.ruby}</div>
            <div class="m-hira"><span class="m-hira-tag">ひらがな</span>${p.hira}</div>
            <div class="m-romaji">(${p.romaji})</div>
            <div class="m-vi">${p.vi}</div>
          </div>
        </div>

        <div class="m-ctx"><strong>📌 Ngữ cảnh:</strong> ${p.context}</div>

        <div class="m-actions">
          <button class="m-btn-play" data-id="${p.id}" type="button">🔊 Nghe</button>
          <button class="m-btn-slow" data-id="${p.id}" type="button">🐢 0.7x</button>
          <button class="m-btn-voice" data-id="${p.id}" data-g="female" type="button" title="Giọng Nữ">👩</button>
          <button class="m-btn-voice" data-id="${p.id}" data-g="male" type="button" title="Giọng Nam">👨</button>
        </div>
      </article>`;
    }).join("");

    cardListEl.querySelectorAll(".m-card").forEach((c) => {
      c.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        c.classList.toggle("revealed");
        const p = state.list.find((x) => x.id === c.dataset.id);
        playPhrase(p, { isAuto: false });
      });
    });

    cardListEl.querySelectorAll(".m-btn-play").forEach((b) => {
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        playPhrase(state.list.find((x) => x.id === b.dataset.id), { isAuto: false });
      });
    });

    cardListEl.querySelectorAll(".m-btn-slow").forEach((b) => {
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        playPhrase(state.list.find((x) => x.id === b.dataset.id), { rate: 0.7, isAuto: false });
      });
    });

    cardListEl.querySelectorAll(".m-btn-voice").forEach((b) => {
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        playPhrase(state.list.find((x) => x.id === b.dataset.id), { genderOverride: b.dataset.g, isAuto: false });
      });
    });

    cardListEl.querySelectorAll(".m-fav-btn").forEach((b) => {
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = b.dataset.id;
        if (state.favorites.has(id)) { state.favorites.delete(id); toast("Đã bỏ lưu"); }
        else { state.favorites.add(id); toast("★ Đã lưu câu này"); }
        saveFavs();
        renderAll();
      });
    });

    if (typeof state.tab === "number") {
      const s = INTERVIEW_SETS.find((x) => x.id === state.tab);
      tipsEl.innerHTML = `
        <div class="m-tips">
          <h3>💡 Mẹo nhỏ phỏng vấn (Phần ${s.id})</h3>
          <ul>${s.tips.map((t) => `<li>${t}</li>`).join("")}</ul>
          <div style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--border);font-size:0.84rem;">
            <strong style="color:var(--primary-dark);">🌸 ${s.cheer.jp}</strong> (${s.cheer.hira}) — ${s.cheer.vi}
          </div>
        </div>`;
    } else {
      tipsEl.innerHTML = "";
    }
  }

  function renderFlashcard() {
    if (!state.list.length) {
      fcView.innerHTML = `<div class="m-tips" style="text-align:center;">Không có thẻ nào trong bộ lọc hiện tại.</div>`;
      return;
    }
    if (state.idx >= state.list.length) state.idx = 0;
    const p = state.list[state.idx];
    const fav = state.favorites.has(p.id);
    const spTxt = p.speaker === "candidate" ? "👤 Ứng viên nói" : "💼 Nhà tuyển dụng hỏi";

    fcView.innerHTML = `
      <div class="fc-wrap">
        <div class="fc-progress">
          <span>🃏 Thẻ ${state.idx + 1} / ${state.list.length} (Phần ${p.setId} #${p.num})</span>
          <span>👈 Vuốt trái / phải 👉</span>
        </div>

        <div class="fc-card" id="fcCard">
          <div class="m-card-top">
            <span class="m-speaker ${p.speaker}">${spTxt}</span>
            <button class="m-fav-btn ${fav ? "active" : ""}" id="fcFav" type="button">${fav ? "★" : "☆"}</button>
          </div>

          <div class="fc-scene-center ${p.gender === "male" ? "male" : ""}">
            ${renderCharacterSceneSVG(p)}
            <span class="m-prop">${p.prop || "🌸"}</span>
          </div>

          <div class="fc-jp">${p.ruby}</div>
          <div class="m-hira" style="text-align:center;"><span class="m-hira-tag">ひらがな</span>${p.hira}</div>

          <div class="fc-reveal-box ${state.fcReveal ? "" : "hidden"}" id="fcRevealBox">
            <div class="m-romaji" style="text-align:center;">(${p.romaji})</div>
            <div class="m-vi" style="text-align:center;font-size:1rem;margin-top:4px;">${p.vi}</div>
            <div class="m-ctx"><strong>📌 Ngữ cảnh:</strong> ${p.context}</div>
          </div>

          <div class="fc-audio-row">
            <button class="m-btn-play fc-big-btn" id="fcPlay" type="button">🔊 Nghe chuẩn</button>
            <button class="m-btn-slow fc-big-btn" id="fcSlow" type="button">🐢 Nghe chậm</button>
          </div>
        </div>

        <div class="fc-nav-row">
          <button class="fc-nav-btn" id="fcPrev" type="button">← Thẻ trước</button>
          <button class="fc-nav-btn" id="fcToggle" type="button">${state.fcReveal ? "🙈 Ẩn nghĩa" : "👁 Hiện nghĩa"}</button>
          <button class="fc-nav-btn" id="fcNext" type="button">Thẻ sau →</button>
        </div>
      </div>
    `;

    document.getElementById("fcPlay").addEventListener("click", () => playPhrase(p, { isAuto: false }));
    document.getElementById("fcSlow").addEventListener("click", () => playPhrase(p, { rate: 0.7, isAuto: false }));
    document.getElementById("fcToggle").addEventListener("click", () => {
      state.fcReveal = !state.fcReveal;
      renderFlashcard();
    });
    document.getElementById("fcFav").addEventListener("click", () => {
      if (state.favorites.has(p.id)) state.favorites.delete(p.id);
      else state.favorites.add(p.id);
      saveFavs();
      renderTabs();
      renderFlashcard();
    });

    const goPrev = () => {
      state.idx = state.idx > 0 ? state.idx - 1 : state.list.length - 1;
      renderFlashcard();
      playPhrase(state.list[state.idx], { isAuto: false });
    };
    const goNext = () => {
      state.idx = (state.idx + 1) % state.list.length;
      renderFlashcard();
      playPhrase(state.list[state.idx], { isAuto: false });
    };

    document.getElementById("fcPrev").addEventListener("click", goPrev);
    document.getElementById("fcNext").addEventListener("click", goNext);

    const fcCard = document.getElementById("fcCard");
    let startX = 0, startY = 0;
    fcCard.addEventListener("touchstart", (e) => {
      startX = e.changedTouches[0].screenX;
      startY = e.changedTouches[0].screenY;
    }, { passive: true });
    fcCard.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].screenX - startX;
      const dy = e.changedTouches[0].screenY - startY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) goNext();
        else goPrev();
      }
    }, { passive: true });
  }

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
      <div class="mq-box">
        <div class="mq-stats">
          <span>🎯 Đúng: ${quiz.score}/${quiz.total}</span>
          <span>🔥 Chuỗi: ${quiz.streak}</span>
        </div>

        <div class="mq-audio">
          <button class="mq-play" id="mqPlay" type="button">🔊</button>
          <div style="display:flex;justify-content:center;gap:8px;">
            <button class="m-btn-slow" id="mqSlow" type="button" style="padding:0 12px;">🐢 Nghe chậm</button>
            <button class="m-btn-voice" id="mqShow" type="button" style="padding:0 12px;font-size:0.8rem;">👁 Hiện chữ</button>
          </div>
          <div id="mqReveal" class="hidden" style="margin-top:12px;text-align:left;background:#fff;padding:10px;border-radius:12px;border:1px solid var(--border);">
            <div class="m-jp" style="font-size:1.05rem;">${target.ruby}</div>
            <div class="m-hira"><span class="m-hira-tag">ひらがな</span>${target.hira}</div>
            <div class="m-romaji">(${target.romaji})</div>
            <div class="m-ctx"><strong>📌 Ngữ cảnh:</strong> ${target.context}</div>
          </div>
        </div>

        <div class="mq-opts" id="mqOpts">
          ${opts.map((o, i) => `<button class="mq-opt" data-id="${o.id}" type="button"><strong>${String.fromCharCode(65 + i)}.</strong> ${o.vi}</button>`).join("")}
        </div>

        <div style="margin-top:14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <span id="mqFb" style="font-size:0.86rem;font-weight:800;"></span>
          <button class="m-play-all-btn" id="mqNext" type="button" style="margin-top:0;">Câu tiếp →</button>
        </div>
      </div>
    `;

    document.getElementById("mqPlay").addEventListener("click", () => playPhrase(target, { isAuto: false }));
    document.getElementById("mqSlow").addEventListener("click", () => playPhrase(target, { rate: 0.7, isAuto: false }));
    document.getElementById("mqShow").addEventListener("click", () => document.getElementById("mqReveal").classList.toggle("hidden"));
    document.getElementById("mqNext").addEventListener("click", renderQuiz);

    const optsBox = document.getElementById("mqOpts");
    optsBox.querySelectorAll(".mq-opt").forEach((b) => {
      b.addEventListener("click", () => {
        if (quiz.answered) return;
        quiz.answered = true;
        quiz.total += 1;
        const ok = b.dataset.id === target.id;
        const fb = document.getElementById("mqFb");
        if (ok) {
          quiz.score += 1;
          quiz.streak += 1;
          b.classList.add("correct");
          fb.style.color = "#166534";
          fb.textContent = "✅ Chính xác!";
        } else {
          quiz.streak = 0;
          b.classList.add("wrong");
          optsBox.querySelector(`[data-id="${target.id}"]`).classList.add("correct");
          fb.style.color = "#991b1b";
          fb.textContent = "❌ Xem đáp án xanh nhé!";
        }
        document.getElementById("mqReveal").classList.remove("hidden");
        optsBox.querySelectorAll(".mq-opt").forEach((x) => (x.disabled = true));
      });
    });

    playPhrase(target, { isAuto: false });
  }

  function renderAll() {
    state.list = getList();
    renderTabs();
    listView.classList.toggle("hidden", state.view !== "list");
    fcView.classList.toggle("hidden", state.view !== "flashcard");
    quizView.classList.toggle("hidden", state.view !== "quiz");

    if (state.view === "list") renderList();
    else if (state.view === "flashcard") renderFlashcard();
    else renderQuiz();
  }

  filterBtn.addEventListener("click", () => {
    drawerEl.classList.toggle("hidden");
    filterBtn.classList.toggle("active", !drawerEl.classList.contains("hidden"));
  });

  searchInput.addEventListener("input", (e) => { state.search = e.target.value; state.idx = 0; renderAll(); });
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

  btnPlay.addEventListener("click", () => {
    if (state.isPlaying) { stopAudio(true); renderBanner(); }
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

  document.querySelectorAll(".m-nav-btn").forEach((b) => {
    b.addEventListener("click", () => {
      const v = b.dataset.view;
      if (v === "quiz") stopAudio(true);
      state.view = v;
      document.querySelectorAll(".m-nav-btn").forEach((x) => x.classList.toggle("active", x.dataset.view === v));
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  renderAll();
})();
