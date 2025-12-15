document.getElementById("menu-icon").addEventListener("click", function () {
    document.querySelector(".nav-links").classList.toggle("active");
});

// Render Projects
document.addEventListener("DOMContentLoaded", () => {
    const projectsContainer = document.querySelector(".projects-container");
    if (projectsContainer && typeof projectsKey !== 'undefined') {
        renderProjects(projectsKey, projectsContainer);
    }
});

function renderProjects(projects, container) {
    container.innerHTML = ""; // Clear existing content

    projects.forEach(project => {
        const card = document.createElement("div");
        card.className = "project-card";
        card.setAttribute("data-aos", "zoom-in"); // Keep AOS animation

        // Tilt attributes
        card.setAttribute("data-tilt", "");
        card.setAttribute("data-tilt-max", "15");
        card.setAttribute("data-tilt-speed", "400");
        card.setAttribute("data-tilt-glare", "");
        card.setAttribute("data-tilt-max-glare", "0.2");

        card.innerHTML = `
            <img src="${project.image}" alt="${project.title}" loading="lazy">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="tags">
                ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
            </div>
            <a href="${project.link}" target="_blank">
                <button class="project-btn">Visit</button>
            </a>
        `;

        container.appendChild(card);
    });

    // Re-init VanillaTilt on new elements
    VanillaTilt.init(document.querySelectorAll(".project-card"), {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
    });
}
