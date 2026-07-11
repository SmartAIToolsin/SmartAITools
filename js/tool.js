// ======================================================
// SmartAITools V4
// Tool Details Page
// ======================================================

const params = new URLSearchParams(window.location.search);
const toolId = parseInt(params.get("id"));

const tool = tools.find(t => t.id === toolId);

const detailsContainer = document.getElementById("toolDetails");
const relatedContainer = document.getElementById("relatedTools");

if (!tool) {

    detailsContainer.innerHTML = `
        <div class="details-card">

            <h2>Tool Not Found</h2>

            <p>
                Sorry, this AI tool does not exist.
            </p>

            <br>

            <a href="index.html" class="visit-btn">
                ← Back Home
            </a>

        </div>
    `;

}
else{

detailsContainer.innerHTML=`

<div class="details-card">

<img
src="${tool.image}"
alt="${tool.name}"
class="details-logo">

<h1>${tool.name}</h1>

<br>

<span class="badge">
${tool.category}
</span>

<span class="badge">
${tool.pricing}
</span>

<div class="rating">

⭐ ${tool.rating}

</div>

<p>

${tool.description}

</p>

<br>

<div class="card-buttons">

<a
href="${tool.website}"
target="_blank"
class="visit-btn">

Visit Website

</a>

<a
href="index.html"
class="btn btn-outline">

Back

</a>

</div>

</div>

`;

const relatedTools = tools
.filter(t =>

t.category===tool.category &&
t.id!==tool.id

)

.slice(0,3);

if(relatedTools.length>0){

relatedContainer.innerHTML=relatedTools.map(item=>`

<div class="tool-card">

<div class="tool-header">

<img
src="${item.image}"
alt="${item.name}">

<div class="tool-title">

<h3>

${item.name}

</h3>

<div class="tool-category">

${item.category}

</div>

</div>

</div>

<div class="tool-body">

<p>

${item.description}

</p>

</div>

<div class="tool-footer">

<div class="rating">

⭐ ${item.rating}

</div>

<a
href="tool.html?id=${item.id}"
class="visit-btn">

Details

</a>

</div>

</div>

`).join("");

}
else{

relatedContainer.innerHTML=`

<p style="text-align:center">

No related tools found.

</p>

`;

}

}