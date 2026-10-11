
"use strict";
const movies = [
  {
    title: "Trending Now",
    id: "trending",
    items: [
      {
        name: "The Dark Horizon",
        image: "photo-1462331940025-496dfbfc7564",
        video: "TcMBFSGVi1c",
        description: "An adventure beyond the stars."
      },
      {
        name: "Into the Wild",
        image: "photo-1470770841072-f978cf4d019e",
        video: "TcMBFSGVi1c",
        description: "Discover a world full of mystery."
      },
      {
        name: "The Last Journey",
        image: "photo-1500530855697-b586d89ba3ee",
        video: "TcMBFSGVi1c",
        description: "One journey. One unforgettable destination."
      },
      {
        name: "Beyond Earth",
        image: "photo-1446776811953-b23d57bd21aa",
        video: "TcMBFSGVi1c",
        description: "Explore the unknown universe."
      },
      {
        name: "Nightfall",
        image: "photo-1519608487953-e999c86e7455",
        video: "TcMBFSGVi1c",
        description: "A mysterious story unfolds after dark."
      },
      {
        name: "The Great Escape",
        image: "photo-1500534623283-312aade485b7",
        video: "TcMBFSGVi1c",
        description: "A thrilling race against time."
      }
    ]
  },

  {
    title: "Top Picks for You",
    id: "top-picks",
    items: [
      {
        name: "Interstellar Worlds",
        image: "photo-1446776811953-b23d57bd21aa",
        video: "TcMBFSGVi1c",
        description: "A journey across the stars."
      },
      {
        name: "The Mountain",
        image: "photo-1464822759023-fed622ff2c3b",
        video: "TcMBFSGVi1c",
        description: "An epic adventure in the mountains."
      },
      {
        name: "Blue Planet",
        image: "photo-1469474968028-56623f02e42e",
        video: "TcMBFSGVi1c",
        description: "Nature has secrets of its own."
      },
      {
        name: "Lost in Time",
        image: "photo-1518837695005-2083093ee35b",
        video: "TcMBFSGVi1c",
        description: "Time is the greatest mystery."
      },
      {
        name: "The Journey",
        image: "photo-1501785888041-af3ef285b470",
        video: "TcMBFSGVi1c",
        description: "Every road leads to a new beginning."
      },
      {
        name: "Deep Space",
        image: "photo-1462331940025-496dfbfc7564",
        video: "TcMBFSGVi1c",
        description: "The universe is waiting."
      }
    ]
  },

  {
    title: "Action Movies",
    id: "action",
    items: [
      {
        name: "Mission Impossible",
        image: "photo-1519608487953-e999c86e7455",
        video: "TcMBFSGVi1c",
        description: "An impossible mission begins."
      },
      {
        name: "The Chase",
        image: "photo-1500530855697-b586d89ba3ee",
        video: "TcMBFSGVi1c",
        description: "There is no time to look back."
      },
      {
        name: "Dark Knight",
        image: "photo-1518709268805-4e9042af9f23",
        video: "TcMBFSGVi1c",
        description: "A city needs a hero."
      },
      {
        name: "Survival",
        image: "photo-1511497584788-876760111969",
        video: "TcMBFSGVi1c",
        description: "Only the strongest survive."
      },
      {
        name: "Final Destination",
        image: "photo-1470770841072-f978cf4d019e",
        video: "TcMBFSGVi1c",
        description: "The adventure reaches its climax."
      },
      {
        name: "The Outpost",
        image: "photo-1500534623283-312aade485b7",
        video: "TcMBFSGVi1c",
        description: "An action-packed mission awaits."
      }
    ]
  }
];

// The sample trailer is an Avengers: Endgame trailer.
// YouTube controls the video playback and availability.
const DEFAULT_VIDEO = "TcMBFSGVi1c";

// ---------- DOM elements ----------
const navbar = document.getElementById("navbar");
const movieRows = document.getElementById("movieRows");
const videoModal = document.getElementById("videoModal");
const videoFrame = document.getElementById("videoFrame");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const closeModalBtn = document.getElementById("closeModal");
const heroPlayBtn = document.getElementById("heroPlay");
const moreInfoBtn = document.getElementById("moreInfo");
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const searchStatus = document.getElementById("searchStatus");

let lastFocusedElement = null;

// ---------- Build movie rows ----------
function renderMovies(searchTerm = "") {
  movieRows.replaceChildren();

  const query = searchTerm.trim().toLowerCase();
  let totalMatches = 0;

  movies.forEach((category) => {
    const filteredItems = category.items.filter((movie) =>
      movie.name.toLowerCase().includes(query)
    );

    // Hide empty categories during search.
    if (filteredItems.length === 0) return;

    totalMatches += filteredItems.length;

    const section = document.createElement("section");
    section.className = "movie-row";
    section.id = category.id;

    const heading = document.createElement("h2");
    heading.className = "row-title";
    heading.textContent = category.title;

    const track = document.createElement("div");
    track.className = "movie-track";
    track.setAttribute("aria-label", category.title);
    track.setAttribute("role", "list");

    filteredItems.forEach((movie) => {
      const card = document.createElement("article");
      card.className = "movie-card";
      card.tabIndex = 0;
      card.setAttribute("role", "listitem");
      card.setAttribute("aria-label", `Play ${movie.name}`);

      const img = document.createElement("img");
      img.src =
        `https://images.unsplash.com/${movie.image}` +
        "?auto=format&fit=crop&w=600&q=80";
      img.alt = movie.name;
      img.loading = "lazy";

      // Use a placeholder if the remote image fails to load.
      img.addEventListener("error", () => {
        img.style.display = "none";
        card.style.background =
          "linear-gradient(135deg, #292929, #5b1016)";
      }, { once: true });

      const overlay = document.createElement("div");
      overlay.className = "movie-overlay";

      const title = document.createElement("strong");
      title.textContent = movie.name;

      const playIcon = document.createElement("span");
      playIcon.className = "card-play";
      playIcon.textContent = "▶";
      playIcon.setAttribute("aria-hidden", "true");

      overlay.append(title, playIcon);
      card.append(img, overlay);

      // Mouse click and keyboard activation both work.
      card.addEventListener("click", () => {
        openVideo(movie);
      });

      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openVideo(movie);
        }
      });

      track.appendChild(card);
    });

    section.append(heading, track);
    movieRows.appendChild(section);
  });

  searchStatus.textContent = query
    ? `${totalMatches} movie titles found.`
    : "All movie titles are displayed.";
}

// ---------- Open video modal ----------
function openVideo(movie) {
  lastFocusedElement = document.activeElement;

  const videoId = movie.video || DEFAULT_VIDEO;

  modalTitle.textContent = movie.name;
  modalDescription.textContent = movie.description;

  // Autoplay starts only after the user chooses a movie.
  videoFrame.src =
    `https://www.youtube.com/embed/${encodeURIComponent(videoId)}` +
    "?autoplay=1&rel=0";

  videoModal.classList.add("open");
  videoModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  closeModalBtn.focus();
}

// ---------- Close modal and stop playback ----------
function closeVideo() {
  videoModal.classList.remove("open");
  videoModal.setAttribute("aria-hidden", "true");

  // Clearing the iframe URL stops the current video.
  videoFrame.src = "";
  document.body.style.overflow = "";

  if (lastFocusedElement instanceof HTMLElement) {
    lastFocusedElement.focus();
  }
}

// ---------- Hero buttons ----------
heroPlayBtn.addEventListener("click", () => {
  openVideo({
    name: "The Final Frontier",
    video: DEFAULT_VIDEO,
    description:
      "This demo uses a sample YouTube trailer. Replace it " +
      "with the trailer you want to feature."
  });
});

moreInfoBtn.addEventListener("click", () => {
  openVideo({
    name: "The Final Frontier — About",
    video: DEFAULT_VIDEO,
    description:
      "An adventure beyond tomorrow. This is demo content " +
      "for your Netflix-inspired homepage."
  });
});

closeModalBtn.addEventListener("click", closeVideo);

// Close only when the backdrop itself is clicked.
videoModal.addEventListener("click", (event) => {
  if (event.target === videoModal) {
    closeVideo();
  }
});


document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (videoModal.classList.contains("open")) {
      closeVideo();
    } else if (searchInput.classList.contains("open")) {
      searchInput.classList.remove("open");
      searchInput.value = "";
      renderMovies();
      searchBtn.focus();
    }
  }
});

// ---------- Navbar scroll effect ----------
function updateNavbar() {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
}

window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar();

// ---------- Search ----------
searchBtn.addEventListener("click", () => {
  const isOpen = searchInput.classList.toggle("open");

  if (isOpen) {
    searchInput.focus();
  } else {
    searchInput.value = "";
    renderMovies();
  }
});

searchInput.addEventListener("input", () => {
  renderMovies(searchInput.value);
});

// ---------- Initialize homepage ----------
renderMovies();
