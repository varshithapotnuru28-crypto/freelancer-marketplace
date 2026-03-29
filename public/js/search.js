const searchInput = document.getElementById("searchInput");
const projectsContainer = document.getElementById("projects");

let allProjects = [];

// Load projects from backend
async function loadProjects() {
    try {
        const res = await fetch("/api/projects");
        const data = await res.json();

        allProjects = data;
        displayProjects(allProjects);

    } catch (err) {
        console.log(err);
        projectsContainer.innerHTML = "<p>Error loading projects</p>";
    }
}

// Display projects
function displayProjects(projects) {
    projectsContainer.innerHTML = "";

    if (projects.length === 0) {
        projectsContainer.innerHTML = "<p>No projects found</p>";
        return;
    }

    projects.forEach(p => {
        const div = document.createElement("div");
        div.className = "col-md-4 col-sm-6";

        div.innerHTML = `
            <div class="project-card">
                <div class="project-title">${p.title}</div>
                <div class="project-desc">${p.description}</div>
                <div class="project-footer">Budget: ₹${p.budget}</div>
            </div>
        `;

        projectsContainer.appendChild(div);
    });
}

// Search function
searchInput.addEventListener("input", function () {
    const keyword = this.value.toLowerCase();

    const filtered = allProjects.filter(p =>
        p.title.toLowerCase().includes(keyword) ||
        p.description.toLowerCase().includes(keyword)
    );

    displayProjects(filtered);
});

// Initial load
loadProjects();