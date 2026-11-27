
 //  GAMEZONE - JAVASCRIPT //



const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const gameCards = document.querySelectorAll(".game-card");
const noResults = document.getElementById("noResults");

const favoritesGrid = document.getElementById("favoritesGrid");

const modal = document.getElementById("gameModal");
const modalClose = document.getElementById("modalClose");

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

let currentFilter = "todos";



function filterGames() {

    const search = searchInput.value.toLowerCase().trim();

    let visibleCount = 0;

    gameCards.forEach(card => {

        const name = card.dataset.name.toLowerCase();
        const category = card.dataset.category;
        const description = card.dataset.description.toLowerCase();

        const matchesSearch =
            name.includes(search) ||
            category.includes(search) ||
            description.includes(search);

        const matchesCategory =
            currentFilter === "todos" ||
            category === currentFilter;

        if (matchesSearch && matchesCategory) {

            card.style.display = "";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    noResults.hidden = visibleCount !== 0;
}



searchInput.addEventListener("input", filterGames);




filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        filterGames();

    });

});



document.querySelectorAll("[data-category-filter]")
.forEach(button => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.categoryFilter;

        filterButtons.forEach(btn => {

            btn.classList.toggle(
                "active",
                btn.dataset.filter === currentFilter
            );

        });

        filterGames();

        document.getElementById("jogos").scrollIntoView({
            behavior: "smooth"
        });

    });

});



const STORAGE_KEY = "gamezone-favorites";

function getFavorites() {

    try {

        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        return Array.isArray(saved) ? saved : [];

    } catch {

        return [];

    }

}

let favorites = getFavorites();

function saveFavorites() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(favorites)
    );

}



function updateFavoriteButtons() {

    gameCards.forEach(card => {

        const button = card.querySelector(".favorite-btn");

        const name = card.dataset.name;

        const active = favorites.includes(name);

        button.classList.toggle("active", active);

        button.innerHTML = active ? "♥" : "♡";

        button.setAttribute(
            "aria-pressed",
            String(active)
        );

    });

}




function renderFavorites() {

    favoritesGrid.innerHTML = "";

    if (favorites.length === 0) {

        const message = document.createElement("p");

        message.className = "empty-favorites";

        message.textContent =
            "Você ainda não adicionou jogos aos favoritos.";

        favoritesGrid.appendChild(message);

        return;

    }

    favorites.forEach(name => {

        const card = [...gameCards].find(
            item => item.dataset.name === name
        );

        if (!card) return;

        const favoriteCard = document.createElement("div");

        favoriteCard.className = "favorite-card";

        const title = document.createElement("h3");

        title.textContent = name;

        const removeButton = document.createElement("button");

        removeButton.textContent = "♥ Remover dos favoritos";

        removeButton.addEventListener("click", () => {

            favorites = favorites.filter(
                item => item !== name
            );

            saveFavorites();

            renderFavorites();

            updateFavoriteButtons();

        });

        favoriteCard.append(title, removeButton);

        favoritesGrid.appendChild(favoriteCard);

    });

}



document.querySelectorAll(".favorite-btn").forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".game-card");

        const name = card.dataset.name;

        if (favorites.includes(name)) {

            favorites = favorites.filter(
                item => item !== name
            );

        } else {

            favorites.push(name);

        }

        saveFavorites();

        updateFavoriteButtons();

        renderFavorites();

    });

});



function openModal(card) {

    document.getElementById("modalTitle").textContent =
        card.dataset.name;

    document.getElementById("modalCategory").textContent =
        card.dataset.category.toUpperCase();

    document.getElementById("modalDescription").textContent =
        card.dataset.description;

    const image = document.getElementById("modalImage");

    image.src = card.dataset.image;
    image.alt = card.dataset.name;

    document.getElementById("modalLink").href =
        card.dataset.link;

    modal.hidden = false;

    document.body.style.overflow = "hidden";

    modalClose.focus();

}



document.querySelectorAll(".details-btn").forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".game-card");

        openModal(card);

    });

});




function closeModal() {

    modal.hidden = true;

    document.body.style.overflow = "";

}

modalClose.addEventListener("click", closeModal);




modal.addEventListener("click", event => {

    if (event.target === modal) {

        closeModal();

    }

});




document.addEventListener("keydown", event => {

    if (event.key === "Escape" && !modal.hidden) {

        closeModal();

    }

});



menuToggle.addEventListener("click", () => {

    nav.classList.toggle("active");

    const isOpen = nav.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});




nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    backToTop.classList.toggle(
        "visible",
        window.scrollY > 400
    );

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});



document.getElementById("year").textContent =
    new Date().getFullYear();



updateFavoriteButtons();

renderFavorites();

filterGames();

console.log("🎮 GameZone carregada com sucesso!");
