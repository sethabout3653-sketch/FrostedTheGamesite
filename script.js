// Game Catalog - Add your own HTML5/embed game URLs here
const GAMES = [
  {
    id: "2048",
    title: "2048 Classic",
    category: "puzzle",
    views: "1.4M plays",
    rating: "98%",
    thumb: "https://images.unsplash.com/photo-1611996575749-79a3a250f948?auto=format&fit=crop&w=600&q=80",
    url: "https://play2048.co/"
  },
  {
    id: "hextris",
    title: "Hextris",
    category: "arcade",
    views: "920K plays",
    rating: "96%",
    thumb: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80",
    url: "https://hextris.io/"
  },
  {
    id: "chromedino",
    title: "Dino Runner",
    category: "arcade",
    views: "2.1M plays",
    rating: "99%",
    thumb: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?auto=format&fit=crop&w=600&q=80",
    url: "https://chromedino.com/"
  },
  {
    id: "polytrack",
    title: "Neon Drift",
    category: "driving",
    views: "840K plays",
    rating: "95%",
    thumb: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80",
    url: "https://bruno-simon.com/"
  },
  {
    id: "flappy",
    title: "Flappy Bird",
    category: "arcade",
    views: "1.8M plays",
    rating: "94%",
    thumb: "https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?auto=format&fit=crop&w=600&q=80",
    url: "https://flappybird.io/"
  },
  {
    id: "minesweeper",
    title: "Minesweeper Pro",
    category: "puzzle",
    views: "610K plays",
    rating: "97%",
    thumb: "https://images.unsplash.com/photo-1614294148960-9aa740632a87?auto=format&fit=crop&w=600&q=80",
    url: "https://minesweeper.online/"
  },
  {
    id: "chess",
    title: "Grandmaster Chess",
    category: "sports",
    views: "1.1M plays",
    rating: "98%",
    thumb: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=600&q=80",
    url: "https://lichess.org/tv/frame"
  },
  {
    id: "spaceinvaders",
    title: "Cyber Defender",
    category: "action",
    views: "730K plays",
    rating: "96%",
    thumb: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?auto=format&fit=crop&w=600&q=80",
    url: "https://freeinvaders.org/"
  }
];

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

// Initial Render
renderGames();