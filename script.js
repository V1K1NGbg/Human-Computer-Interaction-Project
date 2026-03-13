const SHOWS = [
    {
        id: "dark",
        title: "Dark",
        year: "2017",
        type: "Series",
        genres: [
            { icon: "🕵️", label: "Mystery" },
            { icon: "🧠", label: "Sci-Fi" }
        ],
        mood: "Mind-bending",
        watchedHint: "If you enjoyed complex stories",
        trailer: "https://www.youtube.com/embed/ESEUoa-mz2c?si=m2cdShmXKyXb8FOb",
        poster: "https://m.media-amazon.com/images/M/MV5BOWJjMGViY2UtNTAzNS00ZGFjLWFkNTMtMDBiMDMyZTM1NTY3XkEyXkFqcGc@._V1_QL75_UX180_CR0,27,180,266_.jpg",
        description: "A missing child opens a time-shifting mystery in a small town.",
        watchOn: "Available on: Netflix"
    },
    {
        id: "stranger-things",
        title: "Stranger Things",
        year: "2016",
        type: "Series",
        genres: [
            { icon: "👻", label: "Supernatural" },
            { icon: "🎒", label: "Adventure" }
        ],
        mood: "Exciting",
        watchedHint: "Popular with sci-fi fans",
        trailer: "b9EkMc79ZSU",
        poster: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
        description: "Friends face strange forces while searching for their missing friend.",
        watchOn: "Available on: Netflix"
    },
    {
        id: "the-bear",
        title: "The Bear",
        year: "2022",
        type: "Series",
        genres: [
            { icon: "🍽️", label: "Drama" },
            { icon: "⚡", label: "Fast-paced" }
        ],
        mood: "Intense",
        watchedHint: "Great if you like character-driven stories",
        trailer: "gBmkI4jlaIo",
        poster: "https://image.tmdb.org/t/p/w500/sHFlbKS3WLqMnp9t2ghADIJFnuQ.jpg",
        description: "A chef returns home to run his family sandwich shop under pressure.",
        watchOn: "Available on: Disney+"
    },
    {
        id: "silo",
        title: "Silo",
        year: "2023",
        type: "Series",
        genres: [
            { icon: "🏙️", label: "Dystopian" },
            { icon: "🧩", label: "Mystery" }
        ],
        mood: "Curious",
        watchedHint: "Because you chose mystery",
        trailer: "8ZYhuvIv1pA",
        poster: "https://m.media-amazon.com/images/M/MV5BNjA5ODM4YTEtNDcxZi00N2ViLTg0MTgtNGQxNjBjZWY5YTk3XkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg",
        description: "In a giant underground silo, people seek truth about the world outside.",
        watchOn: "Available on: Apple TV+"
    },
    {
        id: "true-detective",
        title: "True Detective",
        year: "2014",
        type: "Series",
        genres: [
            { icon: "🔎", label: "Crime" },
            { icon: "🌙", label: "Thriller" }
        ],
        mood: "Serious",
        watchedHint: "Because you picked crime",
        trailer: "fVQUcaO4AvE",
        poster: "https://image.tmdb.org/t/p/w500/cuV2O5ZyDLHSOWzg3nLVljp1ubw.jpg",
        description: "Two detectives revisit a haunting case over many years.",
        watchOn: "Available on: Max"
    },
    {
        id: "ted-lasso",
        title: "Ted Lasso",
        year: "2020",
        type: "Series",
        genres: [
            { icon: "⚽", label: "Comedy" },
            { icon: "💛", label: "Feel-good" }
        ],
        mood: "Uplifting",
        watchedHint: "Because you selected a positive mood",
        trailer: "3u7EIiohs6U",
        poster: "https://m.media-amazon.com/images/M/MV5BZmI3YWVhM2UtNDZjMC00YTIzLWI2NGUtZWIxODZkZjVmYTg1XkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg",
        description: "An optimistic coach leads a football team despite knowing little about soccer.",
        watchOn: "Available on: Apple TV+"
    }
];

const ONBOARDING_STEPS = [
    {
        key: "genres",
        title: "Tap what genres you like",
        helper: "Pick one or more. You can change this later.",
        multi: true,
        options: ["Crime", "Mystery", "Comedy", "Sci-Fi", "Drama", "Adventure"]
    },
    {
        key: "watched",
        title: "What have you liked before?",
        helper: "Tap any titles you already enjoy.",
        multi: true,
        options: ["Dark", "Stranger Things", "The Bear", "Ted Lasso"]
    },
    {
        key: "accessibility",
        title: "Choose your reading style",
        helper: "You can switch this any time in settings.",
        multi: false,
        options: ["Normal text", "Large text", "High contrast", "Large + high contrast"]
    }
];

const state = {
    onboardingIndex: 0,
    onboardingAnswers: {
        genres: [],
        watched: [],
        accessibility: ["Normal text"]
    },
    prefs: {
        genres: [],
        watched: [],
        textSize: "normal",
        highContrast: false
    },
    filtered: [...SHOWS],
    currentIndex: 0,
    liked: [],
    removedSnapshot: null,
    toastTimer: null,
    searchTerm: "",
    settingsArmed: false,
    settingsArmTimer: null,
    autoScrollTimer: null,
    micTapCount: 0,
    micTapTimer: null
};

const els = {
    onboarding: document.getElementById("onboarding"),
    mainScreen: document.getElementById("mainScreen"),
    searchInput: document.getElementById("searchInput"),
    voiceBtn: document.getElementById("voiceBtn"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    trailerThumb: document.getElementById("trailerThumb"),
    trailerPlayBtn: document.getElementById("trailerPlayBtn"),
    trailerStatus: document.getElementById("trailerStatus"),
    trailerExternalLink: document.getElementById("trailerExternalLink"),
    poster: document.getElementById("poster"),
    title: document.getElementById("title"),
    yearLine: document.getElementById("yearLine"),
    genreRow: document.getElementById("genreRow"),
    desc: document.getElementById("desc"),
    why: document.getElementById("why"),
    watchOn: document.getElementById("watchOn"),
    likeBtn: document.getElementById("likeBtn"),
    dislikeBtn: document.getElementById("dislikeBtn"),
    watchlistOpenBtn: document.getElementById("watchlistOpenBtn"),
    watchlistSheet: document.getElementById("watchlistSheet"),
    closeSheetBtn: document.getElementById("closeSheetBtn"),
    watchlistItems: document.getElementById("watchlistItems"),
    settingsBtn: document.getElementById("settingsBtn"),
    settingsModal: document.getElementById("settingsModal"),
    saveSettingsBtn: document.getElementById("saveSettingsBtn"),
    clearDataBtn: document.getElementById("clearDataBtn"),
    closeSettingsBtn: document.getElementById("closeSettingsBtn"),
    textSizeSelect: document.getElementById("textSizeSelect"),
    contrastToggle: document.getElementById("contrastToggle"),
    genrePrefs: document.getElementById("genrePrefs"),
    watchedPrefs: document.getElementById("watchedPrefs"),
    card: document.getElementById("card"),
    toast: document.getElementById("toast")
};

function init() {
    restoreLocal();
    bindEvents();

    if (state.prefs.genres.length || localStorage.getItem("appSeen")) {
        showMain();
    } else {
        renderOnboarding();
    }
}

function restoreLocal() {
    const savedPrefs = localStorage.getItem("prefs");
    const savedLiked = localStorage.getItem("liked");

    if (savedPrefs) {
        try {
            state.prefs = JSON.parse(savedPrefs);
        } catch (err) {
            console.warn("Could not parse prefs", err);
        }
    }

    if (savedLiked) {
        try {
            state.liked = JSON.parse(savedLiked);
        } catch (err) {
            console.warn("Could not parse liked", err);
        }
    }

    applyVisualSettings();
    state.filtered = computeRecommendations();
    state.currentIndex = 0;
}

function saveState() {
    localStorage.setItem("prefs", JSON.stringify(state.prefs));
    localStorage.setItem("liked", JSON.stringify(state.liked));
}

function renderOnboarding() {
    const step = ONBOARDING_STEPS[state.onboardingIndex];
    const total = ONBOARDING_STEPS.length;
    const selection = state.onboardingAnswers[step.key] || [];

    els.onboarding.innerHTML = `
    <div class="onboardTop">
      <p class="soft">Step ${state.onboardingIndex + 1} of ${total}</p>
      <button class="chipBtn" id="skipOnboardingBtn">Skip</button>
    </div>
    <div class="progress"><span style="width:${((state.onboardingIndex + 1) / total) * 100}%"></span></div>
    <h2 class="onboardQuestion">${step.title}</h2>
    <p class="soft">${step.helper}</p>
    <p class="soft">Tap what fits you. No typing needed.</p>
    <div class="optionList">
      ${step.options.map((opt) => {
        const active = selection.includes(opt) ? "active" : "";
        return `<button class="optionBtn ${active}" data-option="${opt}">${opt}</button>`;
    }).join("")}
    </div>
    <div class="onboardActions">
      <button class="bigBtn ghost" id="onboardBackBtn" ${state.onboardingIndex === 0 ? "disabled" : ""}>Back</button>
      <button class="bigBtn solid" id="onboardNextBtn">${state.onboardingIndex === total - 1 ? "Start" : "Next"}</button>
    </div>
  `;

    const optionButtons = els.onboarding.querySelectorAll(".optionBtn");
    optionButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const option = btn.dataset.option;
            toggleOnboardingOption(step, option);
            renderOnboarding();
        });
    });

    const skipBtn = document.getElementById("skipOnboardingBtn");
    const backBtn = document.getElementById("onboardBackBtn");
    const nextBtn = document.getElementById("onboardNextBtn");

    skipBtn.addEventListener("click", skipOnboarding);
    backBtn.addEventListener("click", () => {
        if (state.onboardingIndex > 0) {
            state.onboardingIndex -= 1;
            renderOnboarding();
        }
    });

    nextBtn.addEventListener("click", () => {
        if (state.onboardingIndex < total - 1) {
            state.onboardingIndex += 1;
            renderOnboarding();
            return;
        }

        finalizeOnboarding();
    });
}

function toggleOnboardingOption(step, option) {
    const key = step.key;
    const current = [...state.onboardingAnswers[key]];

    if (!step.multi) {
        state.onboardingAnswers[key] = [option];
        return;
    }

    if (current.includes(option)) {
        state.onboardingAnswers[key] = current.filter((v) => v !== option);
        return;
    }

    state.onboardingAnswers[key] = [...current, option];
}

function finalizeOnboarding() {
    const accessibility = state.onboardingAnswers.accessibility[0] || "Normal text";

    state.prefs.genres = [...state.onboardingAnswers.genres];
    state.prefs.watched = [...state.onboardingAnswers.watched];
    state.prefs.textSize = accessibility.includes("Large") ? "large" : "normal";
    state.prefs.highContrast = accessibility.includes("contrast");

    localStorage.setItem("appSeen", "yes");
    saveState();
    applyVisualSettings();
    showMain();
}

function skipOnboarding() {
    state.prefs = {
        genres: ["Mystery", "Drama"],
        watched: ["Dark"],
        textSize: "normal",
        highContrast: false
    };

    localStorage.setItem("appSeen", "yes");
    saveState();
    applyVisualSettings();
    showMain();
}

function showMain() {
    els.onboarding.classList.add("hidden");
    els.mainScreen.classList.remove("hidden");
    closeWatchlist();
    renderSettingsPanel();
    refreshFiltered();
    renderCard();
    renderWatchlist();
    startAutoScroll();
}

function computeRecommendations() {
    return [...SHOWS].sort((a, b) => scoreShow(b) - scoreShow(a));
}

function scoreShow(show) {
    let score = 1;

    const prefGenres = state.prefs.genres || [];
    const watched = state.prefs.watched || [];

    show.genres.forEach((g) => {
        if (prefGenres.includes(g.label)) {
            score += 3;
        }
    });

    if (watched.some((title) => show.watchedHint.toLowerCase().includes(title.toLowerCase()))) {
        score += 2;
    }

    if (state.liked.includes(show.id)) {
        score -= 1;
    }

    return score;
}

function refreshFiltered() {
    const q = state.searchTerm.trim().toLowerCase();
    const base = computeRecommendations();

    state.filtered = q
        ? base.filter((s) => s.title.toLowerCase().includes(q))
        : base;

    if (!state.filtered.length) {
        state.filtered = base;
        showToast("No exact match. Showing closest recommendations.");
    }

    state.currentIndex = Math.min(state.currentIndex, state.filtered.length - 1);
    if (state.currentIndex < 0) {
        state.currentIndex = 0;
    }
}

function renderCard() {
    const show = state.filtered[state.currentIndex];
    if (!show) {
        return;
    }

    animateCard();

    const trailerMeta = buildTrailerLinks(show.trailer);
    els.trailerThumb.src = trailerMeta.thumbUrl;
    els.trailerThumb.alt = `${show.title} trailer preview thumbnail`;
    els.trailerPlayBtn.href = trailerMeta.watchUrl;
    els.trailerStatus.textContent = "Tap Play trailer to watch.";

    els.trailerExternalLink.href = trailerMeta.watchUrl;
    els.poster.src = show.poster;
    els.poster.alt = `${show.title} poster`;
    els.title.textContent = show.title;
    els.yearLine.textContent = `${show.year} • ${show.type} • ${state.currentIndex + 1}/${state.filtered.length}`;
    els.desc.textContent = show.description;
    els.why.textContent = makeWhy(show);
    els.watchOn.textContent = show.watchOn;

    els.genreRow.innerHTML = show.genres
        .map((g) => `<span class="genreTag"><span aria-hidden="true">${g.icon}</span><span>${g.label}</span></span>`)
        .join("");

    const isLiked = state.liked.includes(show.id);
    els.likeBtn.textContent = isLiked ? "Liked" : "Like";
}

function buildTrailerLinks(trailerIdOrUrl) {
    const raw = String(trailerIdOrUrl || "").trim();
    let videoId = raw;
    let passthroughEmbedUrl = "";

    if (raw.includes("youtube.com") || raw.includes("youtu.be")) {
        const yMatch = raw.match(/(?:v=|embed\/|youtu\.be\/)([A-Za-z0-9_-]{11})/);
        if (yMatch) {
            videoId = yMatch[1];
        }

        if (raw.includes("/embed/")) {
            passthroughEmbedUrl = raw;
        }
    }

    if (!/^[A-Za-z0-9_-]{11}$/.test(videoId)) {
        videoId = "dQw4w9WgXcQ";
    }

    const origin = window.location.origin && window.location.origin.startsWith("http")
        ? `&origin=${encodeURIComponent(window.location.origin)}`
        : "";

    return {
        embedUrl: passthroughEmbedUrl || `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1${origin}`,
        watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
        thumbUrl: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
    };
}

function makeWhy(show) {
    const chosenGenre = show.genres.find((g) => state.prefs.genres.includes(g.label));
    if (chosenGenre) {
        return `Why this: Because you chose ${chosenGenre.label}.`;
    }

    if ((state.prefs.watched || []).length) {
        return `Why this: Because you liked ${state.prefs.watched[0]} before.`;
    }

    return "Why this: Popular with viewers who enjoy story-rich series.";
}

function nextShow(fromAuto = false) {
    state.currentIndex = (state.currentIndex + 1) % state.filtered.length;
    renderCard();
    if (!fromAuto) {
        resetAutoScroll();
    }
}

function prevShow() {
    state.currentIndex = (state.currentIndex - 1 + state.filtered.length) % state.filtered.length;
    renderCard();
    resetAutoScroll();
}

function likeCurrent() {
    const show = state.filtered[state.currentIndex];
    if (!show) {
        return;
    }

    if (!state.liked.includes(show.id)) {
        state.liked.push(show.id);
        saveState();
        renderWatchlist();
        showToast(`${show.title} saved to watchlist.`);
    }

    renderCard();
    resetAutoScroll();
}

function dislikeCurrent() {
    const show = state.filtered[state.currentIndex];
    if (!show) {
        return;
    }

    state.filtered = state.filtered.filter((s) => s.id !== show.id);

    if (!state.filtered.length) {
        refreshFiltered();
    }

    state.currentIndex = Math.min(state.currentIndex, state.filtered.length - 1);
    if (state.currentIndex < 0) {
        state.currentIndex = 0;
    }

    showToast("Noted. We will show something else.");
    renderCard();
    resetAutoScroll();
}

function renderWatchlist() {
    const likedShows = SHOWS.filter((s) => state.liked.includes(s.id));
    els.watchlistOpenBtn.textContent = `Watchlist (${likedShows.length})`;

    if (!likedShows.length) {
        els.watchlistItems.innerHTML = "<li><span>No liked shows yet. Tap Like to save one.</span></li>";
        return;
    }

    els.watchlistItems.innerHTML = likedShows
        .map((s) => `
      <li>
        <div class="watchItemMain">
          <button class="watchOpenBtn" data-open="${s.id}" aria-label="Open ${s.title}">${s.title}</button>
        </div>
        <button data-remove="${s.id}">Remove</button>
      </li>
    `)
        .join("");

    els.watchlistItems.querySelectorAll("button[data-remove]").forEach((btn) => {
        btn.addEventListener("click", () => {
            removeFromWatchlist(btn.dataset.remove);
        });
    });

    els.watchlistItems.querySelectorAll("button[data-open]").forEach((btn) => {
        btn.addEventListener("click", () => {
            openShowById(btn.dataset.open);
        });
    });
}

function openShowById(showId) {
    let idx = state.filtered.findIndex((s) => s.id === showId);

    if (idx === -1) {
        state.searchTerm = "";
        els.searchInput.value = "";
        refreshFiltered();
        idx = state.filtered.findIndex((s) => s.id === showId);
    }

    if (idx === -1) {
        return;
    }

    state.currentIndex = idx;
    renderCard();
    closeWatchlist();
    resetAutoScroll();
}

function removeFromWatchlist(showId) {
    const idx = state.liked.indexOf(showId);
    if (idx === -1) {
        return;
    }

    state.removedSnapshot = {
        id: showId,
        index: idx
    };

    state.liked.splice(idx, 1);
    saveState();
    renderWatchlist();
    renderCard();
    showToast("Removed from watchlist. Undo", true);
}

function undoRemove() {
    if (!state.removedSnapshot) {
        return;
    }

    state.liked.splice(state.removedSnapshot.index, 0, state.removedSnapshot.id);
    state.removedSnapshot = null;
    saveState();
    renderWatchlist();
    renderCard();
    showToast("Item restored.");
}

function openWatchlist() {
    els.watchlistSheet.classList.add("open");
    stopAutoScroll();
}

function closeWatchlist() {
    els.watchlistSheet.classList.remove("open");
    startAutoScroll();
}

function animateCard() {
    if (!els.card) {
        return;
    }

    els.card.classList.remove("card-swap");
    void els.card.offsetWidth;
    els.card.classList.add("card-swap");
}

function startAutoScroll() {
    stopAutoScroll();

    state.autoScrollTimer = window.setInterval(() => {
        const isSettingsOpen = !els.settingsModal.classList.contains("hidden");
        const isWatchlistOpen = els.watchlistSheet.classList.contains("open");
        const isMainHidden = els.mainScreen.classList.contains("hidden");

        if (isSettingsOpen || isWatchlistOpen || isMainHidden) {
            return;
        }

        nextShow(true);
    }, 20000);
}

function stopAutoScroll() {
    if (state.autoScrollTimer) {
        window.clearInterval(state.autoScrollTimer);
        state.autoScrollTimer = null;
    }
}

function resetAutoScroll() {
    startAutoScroll();
}

function showToast(message, withUndo = false) {
    window.clearTimeout(state.toastTimer);

    els.toast.innerHTML = withUndo
        ? `${message} <button id="undoBtn" class="chipBtn" style="margin-left:8px;">Undo</button>`
        : message;

    els.toast.classList.add("show");

    if (withUndo) {
        const undoBtn = document.getElementById("undoBtn");
        if (undoBtn) {
            undoBtn.addEventListener("click", undoRemove, { once: true });
        }
    }

    state.toastTimer = window.setTimeout(() => {
        els.toast.classList.remove("show");
        if (withUndo) {
            state.removedSnapshot = null;
        }
    }, 4300);
}

function bindEvents() {
    els.prevBtn.addEventListener("click", prevShow);
    els.nextBtn.addEventListener("click", nextShow);
    els.likeBtn.addEventListener("click", likeCurrent);
    els.dislikeBtn.addEventListener("click", dislikeCurrent);
    els.watchlistOpenBtn.addEventListener("click", openWatchlist);
    els.closeSheetBtn.addEventListener("click", closeWatchlist);

    els.searchInput.addEventListener("input", (e) => {
        state.searchTerm = e.target.value;
        refreshFiltered();
        renderCard();
        resetAutoScroll();
    });

    els.voiceBtn.addEventListener("click", handleMicTap);

    if (els.settingsBtn) {
        els.settingsBtn.addEventListener("click", armOrOpenSettings);
    }

    els.closeSettingsBtn.addEventListener("click", () => {
        els.settingsModal.classList.add("hidden");
        startAutoScroll();
    });

    els.saveSettingsBtn.addEventListener("click", () => {
        state.prefs.textSize = els.textSizeSelect.value;
        state.prefs.highContrast = els.contrastToggle.checked;

        const pickedGenres = [...els.genrePrefs.querySelectorAll(".prefChip.active")].map((btn) => btn.dataset.genre);
        const pickedWatched = [...els.watchedPrefs.querySelectorAll(".prefChip.active")].map((btn) => btn.dataset.show);
        state.prefs.genres = pickedGenres;
        state.prefs.watched = pickedWatched;

        saveState();
        applyVisualSettings();
        refreshFiltered();
        renderCard();
        els.settingsModal.classList.add("hidden");
        showToast("Settings updated.");
        startAutoScroll();
    });

    if (els.clearDataBtn) {
        els.clearDataBtn.addEventListener("click", clearSavedData);
    }

    let touchStartX = 0;
    document.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    document.addEventListener("touchend", (e) => {
        const diff = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) < 30 || els.mainScreen.classList.contains("hidden")) {
            return;
        }
        if (diff < 0) {
            nextShow();
        } else {
            prevShow();
        }
    }, { passive: true });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            stopAutoScroll();
            return;
        }
        startAutoScroll();
    });

    document.addEventListener("keydown", handleDirectionalNavigation);
}

function armOrOpenSettings() {
    if (state.settingsArmed) {
        state.settingsArmed = false;
        window.clearTimeout(state.settingsArmTimer);
        openSettingsModal();
        return;
    }

    state.settingsArmed = true;
    showToast("Tap Settings again to open.");
    state.settingsArmTimer = window.setTimeout(() => {
        state.settingsArmed = false;
    }, 1800);
}

function openSettingsModal() {
    renderSettingsPanel();
    els.settingsModal.classList.remove("hidden");
    stopAutoScroll();
}

function clearSavedData() {
    const shouldClear = window.confirm("Clear saved preferences, likes, and onboarding data on this browser?");
    if (!shouldClear) {
        return;
    }

    localStorage.removeItem("prefs");
    localStorage.removeItem("liked");
    localStorage.removeItem("appSeen");

    state.prefs = {
        genres: [],
        watched: [],
        textSize: "normal",
        highContrast: false
    };
    state.liked = [];
    state.filtered = [...SHOWS];
    state.currentIndex = 0;
    state.searchTerm = "";
    state.onboardingIndex = 0;
    state.onboardingAnswers = {
        genres: [],
        watched: [],
        accessibility: ["Normal text"]
    };

    stopAutoScroll();
    closeWatchlist();
    els.settingsModal.classList.add("hidden");
    els.mainScreen.classList.add("hidden");
    els.onboarding.classList.remove("hidden");
    applyVisualSettings();
    renderOnboarding();
    showToast("Saved data cleared.");
}

function handleMicTap() {
    state.micTapCount += 1;

    if (state.micTapCount >= 5) {
        state.micTapCount = 0;
        window.clearTimeout(state.micTapTimer);
        openSettingsModal();
        showToast("Settings opened.");
        return;
    }

    showToast("Voice search is currently unavailable.");

    window.clearTimeout(state.micTapTimer);
    state.micTapTimer = window.setTimeout(() => {
        state.micTapCount = 0;
    }, 2200);
}

function renderSettingsPanel() {
    const allGenres = [...new Set(SHOWS.flatMap((s) => s.genres.map((g) => g.label)))];
    const watchedOptions = [...new Set(SHOWS.map((s) => s.title))];
    els.textSizeSelect.value = state.prefs.textSize || "normal";
    els.contrastToggle.checked = !!state.prefs.highContrast;

    els.genrePrefs.innerHTML = allGenres
        .map((g) => {
            const active = state.prefs.genres.includes(g) ? "active" : "";
            return `<button class="prefChip ${active}" data-genre="${g}">${g}</button>`;
        })
        .join("");

    els.genrePrefs.querySelectorAll(".prefChip").forEach((btn) => {
        btn.addEventListener("click", () => btn.classList.toggle("active"));
    });

    els.watchedPrefs.innerHTML = watchedOptions
        .map((showTitle) => {
            const active = state.prefs.watched.includes(showTitle) ? "active" : "";
            return `<button class="prefChip ${active}" data-show="${showTitle}">${showTitle}</button>`;
        })
        .join("");

    els.watchedPrefs.querySelectorAll(".prefChip").forEach((btn) => {
        btn.addEventListener("click", () => btn.classList.toggle("active"));
    });
}

function applyVisualSettings() {
    document.body.classList.toggle("text-large", state.prefs.textSize === "large");
    document.body.classList.toggle("high-contrast", !!state.prefs.highContrast);
}

function runVoiceSearch() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        showToast("Voice search is not available on this browser.");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    showToast("Listening... say a show title");

    recognition.onresult = (event) => {
        const phrase = event.results[0][0].transcript;
        els.searchInput.value = phrase;
        state.searchTerm = phrase;
        refreshFiltered();
        renderCard();
    };

    recognition.onerror = () => {
        showToast("Voice search could not capture audio.");
    };

    recognition.start();
}

function handleDirectionalNavigation(e) {
    if (els.mainScreen.classList.contains("hidden")) {
        return;
    }

    const active = document.activeElement;

    if (e.key === "ArrowLeft") {
        prevShow();
        return;
    }

    if (e.key === "ArrowRight") {
        nextShow();
        return;
    }

    if (e.key === "ArrowUp") {
        if (els.watchlistSheet.classList.contains("open")) {
            closeWatchlist();
            return;
        }
        els.searchInput.focus();
        return;
    }

    if (e.key === "ArrowDown") {
        if (active === els.searchInput) {
            els.likeBtn.focus();
            return;
        }
        openWatchlist();
        return;
    }

    if (e.key === "Enter") {
        if (active && typeof active.click === "function") {
            active.click();
        }
        return;
    }

    if (e.key === "Backspace" || e.key === "Escape") {
        if (els.settingsModal && !els.settingsModal.classList.contains("hidden")) {
            els.settingsModal.classList.add("hidden");
            return;
        }

        if (els.watchlistSheet.classList.contains("open")) {
            closeWatchlist();
            return;
        }

        els.searchInput.value = "";
        state.searchTerm = "";
        refreshFiltered();
        renderCard();
    }
}

init();
