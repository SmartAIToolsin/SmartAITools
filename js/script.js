document.addEventListener("DOMContentLoaded", () => {
    // ================= THEME TOGGLE =================
    console.log("script.js loaded");
    console.log(tools);
    
    const themeBtn = document.getElementById("themeBtn");
    if (themeBtn) {
        if (localStorage.getItem("theme") === "dark") {
            document.body.classList.add("dark-mode");
            themeBtn.textContent = "☀️";
        }
        themeBtn.onclick = () => {
            document.body.classList.toggle("dark-mode");
            const d = document.body.classList.contains("dark-mode");
            localStorage.setItem("theme", d ? "dark" : "light");
            themeBtn.textContent = d ? "☀️" : "🌙";
        }
    }

    // Helper function returning YOUR ORIGINAL card layout
    // Helper function returning Professional Card Layout
function createToolCardMarkup(tool) {
    return `
    <div class="tool-card">

        <div class="tool-header">
            <img src="${tool.image}" alt="${tool.name}">
            <div class="tool-title">
                <h3>${tool.name}</h3>
                <div class="tool-category">${tool.category}</div>
            </div>
        </div>

        <div class="tool-body">
            <p>${tool.description}</p>
        </div>

        <div class="tool-footer">

            <div class="rating">
                ⭐ ${tool.rating}
            </div>

            <div class="card-buttons">

                <a href="tool.html?id=${tool.id}" class="btn">
                    Details
                </a>

                <button class="fav-btn" onclick="toggleFavorite(${tool.id})">
                    ${isFavorite(tool.id) ? "❤️" : "🤍"}
                </button>
<a href="${tool.website}" target="_blank" class="visit-btn">
    Visit Website
</a>
                   
                </a>

            </div>

        </div>

    </div>
    `;
}

    // ================= MAIN FEATURED TOOLS LOADING =================
    const toolContainer = document.getElementById("toolContainer");
    if (toolContainer) {
        const s = document.getElementById("searchInput"),
              sb = document.getElementById("searchBtn"),
              cf = document.getElementById("categoryFilter"),
              pf = document.getElementById("pricingFilter"),
              sf = document.getElementById("sortFilter");

        function renderTools() {
            let filtered = [...tools];
            const k = (s?.value || "").trim().toLowerCase();

            if (k) filtered = filtered.filter(t => t.name.toLowerCase().includes(k) || t.category.toLowerCase().includes(k) || t.description.toLowerCase().includes(k));
            if (cf && cf.value !== "All") filtered = filtered.filter(t => t.category === cf.value);
            if (pf && pf.value !== "All") filtered = filtered.filter(t => t.pricing === pf.value);
            if (sf?.value === "rating") filtered.sort((a, b) => b.rating - a.rating);
            if (sf?.value === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));

            const page = getPaginatedTools(filtered);
            
            // Clear the grid completely
            toolContainer.innerHTML = "";

            // Loop and build cards first
            page.forEach(tool => {
                toolContainer.innerHTML += createToolCardMarkup(tool);
            });

            // NOW inject the reset button at the top of the container if filters are active
            const hasActiveFilters = k || (cf && cf.value !== "All") || (pf && pf.value !== "All");
            if (hasActiveFilters) {
                const resetBox = document.createElement("div");
                resetBox.style.gridColumn = "1 / -1";
                resetBox.style.textAlign = "center";
                resetBox.style.padding = "10px 10px 25px 10px";
                resetBox.style.order = "-1"; 
                resetBox.innerHTML = `
                    <span style="margin-right: 15px; font-weight: 600;">Active filters applied...</span>
                    <button id="clearAllFiltersBtn" class="btn" style="padding: 8px 16px; font-size: 14px; cursor: pointer; display: inline-block;">Reset Filters 🔄</button>
                `;
                toolContainer.insertBefore(resetBox, toolContainer.firstChild);
                
                document.getElementById("clearAllFiltersBtn").addEventListener("click", () => {
                    if (s) s.value = "";
                    if (cf) cf.value = "All";
                    if (pf) pf.value = "All";
                    if (typeof currentPage !== 'undefined') currentPage = 1;
                    renderTools();
                });
            }

            renderPagination(filtered, renderTools);
        }

        renderTools();

        sb && sb.addEventListener("click", () => { currentPage = 1; renderTools(); });
        s && s.addEventListener("keyup", () => { currentPage = 1; renderTools(); });
        cf && cf.addEventListener("change", () => { currentPage = 1; renderTools(); });
        pf && pf.addEventListener("change", () => { currentPage = 1; renderTools(); });
        sf && sf.addEventListener("change", () => { currentPage = 1; renderTools(); });
    }

    // ================= POPULAR TAGS QUICK SEARCH =================
    document.querySelectorAll('.popular-tags a').forEach(tag => {
        tag.addEventListener('click', (e) => {
            e.preventDefault();
            const s = document.getElementById("searchInput");
            const sb = document.getElementById("searchBtn");
            if (s && sb) {
                s.value = tag.textContent;
                if (typeof currentPage !== 'undefined') currentPage = 1;
                sb.click(); 
            }
        });
    });

    // ================= DETAILS PAGE INJECTION =================
    const details = document.getElementById("toolDetails");
    if (details) {
        const id = Number(new URLSearchParams(location.search).get("id"));
        const tool = tools.find(t => t.id === id);
        details.innerHTML = tool ? `<div class="details-card"><img src="${tool.image}" class="details-logo"><h1>${tool.name}</h1><p class="category">${tool.category}</p><div class="rating">⭐ ${tool.rating}</div><p>${tool.description}</p><h3>Pricing</h3><p>${tool.pricing}</p><a class="visit-btn" target="_blank" href="${tool.website}">🌐 Visit Official Website</a></div>` : "<h2>Tool Not Found</h2>";
    }
});
// ============================
// Live Search Suggestions
// ============================

document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.getElementById("searchInput");
    const suggestionBox = document.getElementById("searchSuggestions");

    if (!searchInput || !suggestionBox) return;

    searchInput.addEventListener("input", function () {

        const keyword = this.value.trim().toLowerCase();

        suggestionBox.innerHTML = "";

        if (keyword === "") {
            suggestionBox.style.display = "none";
            return;
        }

        const results = tools.filter(tool =>
            tool.name.toLowerCase().includes(keyword)
        ).slice(0, 6);

        if (results.length === 0) {
            suggestionBox.style.display = "none";
            return;
        }

        results.forEach(tool => {

            const item = document.createElement("div");

            item.className = "search-item";

            item.innerHTML = `
                <strong>${tool.name}</strong>
                <small>${tool.category}</small>
            `;

            item.addEventListener("click", () => {
                window.location.href = `tool.html?id=${tool.id}`;
            });

            suggestionBox.appendChild(item);

        });

        suggestionBox.style.display = "block";

    });

    document.addEventListener("click", function (e) {

        if (!suggestionBox.contains(e.target) && e.target !== searchInput) {
            suggestionBox.style.display = "none";
        }

    });

});
const featured = tools.slice(0,6);

const featuredContainer = document.getElementById("featuredTools");

if(featuredContainer){

featuredContainer.innerHTML = featured.map(tool=>`

<div class="tool-card">

<img src="${tool.image}" alt="${tool.name}">

<h3>${tool.name}</h3>

<p>${tool.description}</p>

<div class="rating">⭐ ${tool.rating}</div>

<a class="visit-btn" href="${tool.website}" target="_blank">
Visit Website
</a>

</div>

`).join("");

}