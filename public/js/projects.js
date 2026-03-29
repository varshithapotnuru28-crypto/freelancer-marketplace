const API = "/api";

const projectsContainer = document.getElementById("projects");

// Load projects
async function loadProjects() {
    try {
        const res = await fetch(API + "/projects");
        const projects = await res.json();

        displayProjects(projects);

    } catch (err) {
        console.log(err);
        projectsContainer.innerHTML = "<p class='text-danger'>Error loading projects</p>";
    }
}

// Display projects
function displayProjects(projects) {
    projectsContainer.innerHTML = "";

    if (projects.length === 0) {
        projectsContainer.innerHTML = "<p>No projects available</p>";
        return;
    }

    projects.forEach(p => {
        const card = document.createElement("div");
        card.className = "col-md-4 col-sm-6";

        card.innerHTML = `
            <div class="card shadow-sm p-3 mb-4 h-100">
                <h5 class="fw-bold">${p.title}</h5>
                
                <p class="text-muted" style="min-height:60px;">
                    ${p.description}
                </p>
                
                <span class="badge bg-success mb-2">
                    Budget: ₹${p.budget}
                </span>

                <button onclick="bid('${p._id}')" 
                        class="btn btn-primary w-100 mt-auto">
                    💰 Place Bid
                </button>
            </div>
        `;

        projectsContainer.appendChild(card);
    });
}

// Load on page start
loadProjects();