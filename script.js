// Verified game entries from search results:
// - Game titles sourced from GN Math listings
// - Verified gmshelf URLs from search results (plus a runtime loader for gmshelf's seraph.json manifest)
const GAMES = [
  {
    id: "1v1-lol",
    title: "1v1.LOL",
    category: "action",
    views: "Featured",
    rating: "98%",
    thumb: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80",
    url: "https://cdn.jsdelivr.net/gh/gmshelf/truffled/truffled/1v1lol/1v1.html"
  }
];

const GMSHELF_MANIFEST_URL = "https://cdn.jsdelivr.net/gh/gmshelf/seraph/seraph.json";

// DOM Elements
const gameGrid = document.getElementById("gameGrid");
const gameCount = document.getElementById("gameCount");
const gridTitle = document.getElementById("gridTitle");
const searchInput = document.getElementById("searchInput");
const categoryBtns = document.querySelectorAll(".cat-btn");
const randomBtn = document.getElementById("randomBtn");
const homeBtn = document.getElementById("homeBtn");

// Player Elements
const playerOverlay = document.getElementById("playerOverlay");
const playerTitle = document.getElementById("playerTitle");
const gameFrame = document.getElementById("gameFrame");
const closePlayerBtn = document.getElementById("closePlayerBtn");
const reloadBtn = document.getElementById("reloadBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");

// Cloak Elements
const cloakMenuBtn = document.getElementById("cloakMenuBtn");
const cloakMenu = document.getElementById("cloakMenu");
const favicon = document.getElementById("favicon");
const defaultFavicon = favicon.href;

let currentCategory = "all";
let currentSearch = "";

// Optional: merge entries from gmshelf's seraph.json manifest if reachable
async function loadGmshelfManifest() {
  try {
    const res = await fetch(GMSHELF_MANIFEST_URL);
    if (!res.ok) return;
    const data = await res.json();
    if (!Array.isArray(data)) return;

    const existingUrls = new Set(GAMES.map((g) => g.url));
    data.forEach((item, index) => {
      if (!item || !item.url || existingUrls.has(item.url)) return;
      existingUrls.add(item.url);
      GAMES.push({
        id: `gmshelf-${index}`,
        title: item.name || `Game ${index + 1}`,
        category: "arcade",
        views: "gmshelf",
        rating: "95%",
        thumb:
          item.img ||
          "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80",
        url: item.url
      });
    });

    renderGames();
  } catch (err) {
    console.warn("Could not load gmshelf manifest:", err);
  }
}

// Render Game Cards
function renderGames() {
  const filtered = GAMES.filter((game) => {
    const matchesCategory =
      currentCategory === "all" || game.category === currentCategory;
    const matchesSearch = game.title
      .toLowerCase()
      .includes(currentSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  gameCount.textContent = `${filtered.length} ${
    filtered.length === 1 ? "Game" : "Games"
  }`;

  if (filtered.length === 0) {
    gameGrid.innerHTML = `<p style="color:#999; grid-column: 1/-1; text-align:center; padding: 40px 0;">No games found matching "${currentSearch}".</p>`;
    return;
  }

  gameGrid.innerHTML = filtered
    .map(
      (game) => `
      <div class="game-card" data-id="${game.id}">
        <div class="thumb-wrapper">
          <img src="${game.thumb}" alt="${game.title}" loading="lazy" />
          <span class="badge-hd">HD</span>
        </div>
        <div class="card-info">
          <div class="card-title">${game.title}</div>
          <div class="card-meta">
            <span>${game.views}</span>
            <span class="card-rating">👍 ${game.rating}</span>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  document.querySelectorAll(".game-card").forEach((card) => {
    card.addEventListener("click", () => {
      const selected = GAMES.find((g) => g.id === card.dataset.id);
      if (selected) launchGame(selected);
    });
  });
}

// Launch Game in Overlay
function launchGame(game) {
  playerTitle.textContent = game.title;
  gameFrame.src = game.url;
  playerOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

// Close Player
function closeGame() {
  playerOverlay.classList.remove("active");
  gameFrame.src = "";
  document.body.style.overflow = "auto";
}

// Category Switching
categoryBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    gridTitle.textContent =
      currentCategory === "all"
        ? "Hot Games Right Now"
        : `${btn.textContent} Games`;
    renderGames();
  });
});

// Search Input
searchInput.addEventListener("input", (e) => {
  currentSearch = e.target.value.trim();
  renderGames();
});

// Home Reset
homeBtn.addEventListener("click", (e) => {
  e.preventDefault();
  currentCategory = "all";
  currentSearch = "";
  searchInput.value = "";
  categoryBtns.forEach((b) => b.classList.remove("active"));
  categoryBtns[0].classList.add("active");
  gridTitle.textContent = "Hot Games Right Now";
  renderGames();
});

// Random Game Button
randomBtn.addEventListener("click", () => {
  if (GAMES.length === 0) return;
  const randomGame = GAMES[Math.floor(Math.random() * GAMES.length)];
  launchGame(randomGame);
});

// Player Controls
closePlayerBtn.addEventListener("click", closeGame);

reloadBtn.addEventListener("click", () => {
  const currentSrc = gameFrame.src;
  gameFrame.src = "";
  setTimeout(() => {
    gameFrame.src = currentSrc;
  }, 50);
});

fullscreenBtn.addEventListener("click", () => {
  if (gameFrame.requestFullscreen) {
    gameFrame.requestFullscreen();
  } else if (gameFrame.webkitRequestFullscreen) {
    gameFrame.webkitRequestFullscreen();
  }
});

// Tab Cloaking Menu
cloakMenuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  cloakMenu.classList.toggle("show");
});

document.addEventListener("click", () => {
  cloakMenu.classList.remove("show");
});

cloakMenu.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.title = btn.dataset.title;
    favicon.href =
      btn.dataset.icon === "default" ? defaultFavicon : btn.dataset.icon;
  });
});

// Escape Key to Close Game
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && playerOverlay.classList.contains("active")) {
    closeGame();
  }
});

// Initial Render + Manifest Fetch
renderGames();
loadGmshelfManifest();