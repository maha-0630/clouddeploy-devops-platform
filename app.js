// ========================================
// CLOUDDEPLOY - FRONTEND INTERACTIONS
// ========================================


// DEPLOYMENT MODAL

const deployButton = document.getElementById("deployButton");
const heroDeploy = document.getElementById("heroDeploy");
const deployModal = document.getElementById("deployModal");
const closeModal = document.getElementById("closeModal");
const confirmDeploy = document.getElementById("confirmDeploy");
const toast = document.getElementById("toast");


function openDeploymentModal() {
    deployModal.classList.add("show");
}


function closeDeploymentModal() {
    deployModal.classList.remove("show");
}


deployButton.addEventListener("click", openDeploymentModal);

heroDeploy.addEventListener("click", openDeploymentModal);

closeModal.addEventListener("click", closeDeploymentModal);


// Close modal when clicking outside

deployModal.addEventListener("click", function(event) {

    if (event.target === deployModal) {
        closeDeploymentModal();
    }

});


// START DEPLOYMENT

confirmDeploy.addEventListener("click", function() {

    const environment =
        document.getElementById("environment").value;

    closeDeploymentModal();

    showToast(
        "Deployment started",
        `${environment} deployment pipeline has been triggered.`
    );

    simulateDeployment();

});


// TOAST

function showToast(title, message) {

    toast.querySelector("strong").textContent = title;

    toast.querySelector("small").textContent = message;

    toast.classList.add("show");

    setTimeout(function() {

        toast.classList.remove("show");

    }, 4500);

}


// PIPELINE BUTTON

const pipelineButton =
    document.getElementById("pipelineButton");

pipelineButton.addEventListener("click", function() {

    document
        .getElementById("pipeline")
        .scrollIntoView({
            behavior: "smooth"
        });

});


// SIMULATE DEPLOYMENT

function simulateDeployment() {

    const pipelineStatus =
        document.querySelector(".pipeline-status");

    const pipelineText =
        pipelineStatus;

    pipelineText.innerHTML =
        '<span></span> Deployment running';

    pipelineText.style.color = "#f59e0b";

    setTimeout(function() {

        pipelineText.innerHTML =
            '<span></span> Pipeline healthy';

        pipelineText.style.color = "#32d583";

    }, 5000);

}


// ANIMATED STAT COUNTERS

const counters =
    document.querySelectorAll("[data-count]");


const observer =
    new IntersectionObserver(function(entries) {

        entries.forEach(function(entry) {

            if (!entry.isIntersecting) return;

            const counter = entry.target;

            const target =
                Number(counter.dataset.count);

            let current = 0;

            const increment =
                Math.ceil(target / 45);

            const timer =
                setInterval(function() {

                    current += increment;

                    if (current >= target) {

                        counter.textContent = target;

                        clearInterval(timer);

                    } else {

                        counter.textContent = current;

                    }

                }, 25);

            observer.unobserve(counter);

        });

    });


counters.forEach(function(counter) {

    observer.observe(counter);

});


// NAVIGATION ACTIVE STATE

const navItems =
    document.querySelectorAll(".nav-item");


navItems.forEach(function(item) {

    item.addEventListener("click", function() {

        navItems.forEach(function(nav) {

            nav.classList.remove("active");

        });

        item.classList.add("active");

    });

});


// LIVE CLOCK-LIKE ACTIVITY

setInterval(function() {

    const liveLabel =
        document.querySelector(".live-label");

    if (!liveLabel) return;

    liveLabel.style.opacity =
        liveLabel.style.opacity === "0.4"
            ? "1"
            : "0.4";

}, 1000);


// KEYBOARD ESCAPE

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeDeploymentModal();

    }

});


console.log(
    "CloudDeploy DevOps Platform initialized successfully."
);