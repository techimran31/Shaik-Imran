/* =========================
   MOBILE MENU
========================= */

function toggleMenu() {

    const nav = document.getElementById("navMenu");

    nav.classList.toggle("active");

}


/* Close mobile menu after clicking */

document.querySelectorAll("#navMenu a").forEach(link => {

    link.addEventListener("click", () => {

        document
            .getElementById("navMenu")
            .classList.remove("active");

    });

});


/* =========================
   PROJECT FILTER
========================= */

function filterProjects(category, button) {

    const projects =
        document.querySelectorAll(".project-card");

    const buttons =
        document.querySelectorAll(".filter-btn");


    buttons.forEach(btn => {

        btn.classList.remove("active");

    });


    button.classList.add("active");


    projects.forEach(project => {

        const projectCategory =
            project.getAttribute("data-category");


        if (
            category === "all" ||
            projectCategory === category
        ) {

            project.style.display = "block";

            setTimeout(() => {

                project.style.opacity = "1";
                project.style.transform = "translateY(0)";

            }, 20);

        }

        else {

            project.style.opacity = "0";
            project.style.transform = "translateY(15px)";

            setTimeout(() => {

                project.style.display = "none";

            }, 250);

        }

    });

}


/* =========================
   CONTACT FORM
========================= */

function sendMessage(event) {

    event.preventDefault();


    const name =
        document.getElementById("name").value;

    const email =
        document.getElementById("email").value;

    const message =
        document.getElementById("message").value;


    const subject =
        encodeURIComponent(
            "Portfolio Contact from " + name
        );


    const body =
        encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );


    window.location.href =
        `mailto:shaikimran3748@gmail.com?subject=${subject}&body=${body}`;

}