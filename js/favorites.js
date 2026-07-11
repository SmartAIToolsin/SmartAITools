// ==========================
// Favorites
// ==========================

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function isFavorite(id) {
    return favorites.includes(id);
}

function toggleFavorite(id) {

    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));

    location.reload();
}

// ==========================
// Favorites Page
// ==========================

document.addEventListener("DOMContentLoaded", () => {

    const container = document.getElementById("favoritesContainer");

    if (!container) return;

    const favoriteTools = tools.filter(tool => favorites.includes(tool.id));

    if (favoriteTools.length === 0) {

        container.innerHTML = `
            <div style="text-align:center;width:100%;">
                <h2>No Favorite Tools Yet ❤️</h2>
                <p>Add tools from the Home page.</p>
            </div>
        `;

        return;
    }

    container.innerHTML = favoriteTools.map(tool => `
        <div class="tool-card">

            <img src="${tool.image}" alt="${tool.name}">

            <div class="badge">${tool.category}</div>

            <h3>${tool.name}</h3>

            <p>${tool.description}</p>

            <div class="rating">⭐ ${tool.rating}</div>

            <div class="badge">${tool.pricing}</div>

            <br>

            <a href="tool.html?id=${tool.id}" class="btn">
                View Details
            </a>

        </div>
    `).join("");

});