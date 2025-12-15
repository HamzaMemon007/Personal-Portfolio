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

    // Check availability of duplicate property to prevent infinite cloning loop
    const isScrollable = projects.length > 4;

    // Logic: If > 4 projects, render ALL + Duplicate for seamless loop
    // If <= 4, just render them normally (grid layout)

    let projectsToRender = projects;

    if (isScrollable) {
        container.classList.add("scroll-active");
        // Duplicate the projects for seamless scrolling effect
        projectsToRender = [...projects, ...projects];
    }

    // Render projects
    projectsToRender.forEach(project => {
        const card = document.createElement("div");
        card.className = "project-card";

        // Only add AOS if NOT scrolling (scrolling elements shouldn't fade in weirdly while moving)
        if (!isScrollable) {
            card.setAttribute("data-aos", "zoom-in");
        }

        // Tilt attributes - Check for Desktop (> 768px)
        if (window.innerWidth > 768) {
            card.setAttribute("data-tilt", "");
            card.setAttribute("data-tilt-max", "15");
            card.setAttribute("data-tilt-speed", "200"); // Updated speed to 200ms
            card.setAttribute("data-tilt-glare", "");
            card.setAttribute("data-tilt-max-glare", "0.2");
        }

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

    // Re-init VanillaTilt on new elements (Only if desktop)
    if (window.innerWidth > 768) {
        VanillaTilt.init(document.querySelectorAll(".project-card"), {
            max: 15,
            speed: 200, // Updated speed
            glare: true,
            "max-glare": 0.2,
        });
    }

    // Initialize Auto-Scroll if scrollable
    if (isScrollable) {
        initAutoScroll(container);
    }
}

function initAutoScroll(container) {
    let scrollAmount = 0;
    const scrollSpeed = 0.5; // Adjust for smoothness
    let isHovered = false;
    // Global flag to permanently stop auto-scroll on manual interaction
    let autoScrollActive = true;

    // Pause on hover / touch
    container.addEventListener("mouseenter", () => isHovered = true);
    container.addEventListener("mouseleave", () => isHovered = false);
    container.addEventListener("touchstart", () => isHovered = true);
    container.addEventListener("touchend", () => isHovered = false);

    function scrollStep() {
        if (autoScrollActive && !isHovered) {
            scrollAmount += scrollSpeed;

            // If we've scrolled past half the content (the original set), reset to 0
            if (scrollAmount >= container.scrollWidth / 2) {
                // Adjust scrollAmount to prevent jump if we overshot slightly
                scrollAmount = scrollAmount % (container.scrollWidth / 2);
            }

            container.scrollLeft = scrollAmount;
        } else if (!autoScrollActive) {
            // Keep scrollAmount synced with actual scroll position so it doesn't jump if resumed (though we aren't resuming here)
            scrollAmount = container.scrollLeft;
        }
        requestAnimationFrame(scrollStep);
    }

    requestAnimationFrame(scrollStep);

    // Manual Navigation Logic
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            autoScrollActive = false; // Stop auto-scroll
            const card = container.querySelector('.project-card');
            const cardWidth = card ? card.offsetWidth + 24 : 300; // 24 is gap (1.5rem)
            container.scrollBy({ left: -cardWidth, behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
            autoScrollActive = false; // Stop auto-scroll
            const card = container.querySelector('.project-card');
            const cardWidth = card ? card.offsetWidth + 24 : 300; // 24 is gap (1.5rem)
            container.scrollBy({ left: cardWidth, behavior: 'smooth' });
        });
    }
}
