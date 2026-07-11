// ==========================
// Pagination
// ==========================

const TOOLS_PER_PAGE = 12;
let currentPage = 1;

function getPaginatedTools(toolList) {
    const start = (currentPage - 1) * TOOLS_PER_PAGE;
    return toolList.slice(start, start + TOOLS_PER_PAGE);
}

function renderPagination(toolList, renderCallback) {

    const pagination = document.getElementById("pagination");

    if (!pagination) return;

    pagination.innerHTML = "";

    const totalPages = Math.ceil(toolList.length / TOOLS_PER_PAGE);

    if (totalPages <= 1) return;

    for (let i = 1; i <= totalPages; i++) {

        const btn = document.createElement("button");

        btn.textContent = i;

        if (i === currentPage) {
            btn.classList.add("active");
        }

        btn.onclick = () => {
            currentPage = i;
            renderCallback();
        };

        pagination.appendChild(btn);
    }
}