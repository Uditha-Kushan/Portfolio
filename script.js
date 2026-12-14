
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close the mobile menu after selecting a link
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Automatically display the current year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Contact Form - FormSubmit Email
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", () => {
  const formStatus = document.getElementById("formStatus");

  formStatus.textContent = "Sending your message...";
});

function openVehicleProject() {
  document.getElementById("vehiclePopup").style.display = "flex";
}

function closeVehicleProject() {
  document.getElementById("vehiclePopup").style.display = "none";
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeVehicleProject();
  }
});

function openVehicleProject1() {
  document.getElementById("vehiclePopup1").style.display = "flex";
}

function closeVehicleProject1() {
  document.getElementById("vehiclePopup1").style.display = "none";
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeVehicleProject1();
  }
});

function openVehicleProject2() {
  document.getElementById("vehiclePopup2").style.display = "flex";
}

function closeVehicleProject2() {
  document.getElementById("vehiclePopup2").style.display = "none";
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeVehicleProject2();
  }
});

function openVehicleProject3() {
  document.getElementById("vehiclePopup3").style.display = "flex";
}

function closeVehicleProject3() {
  document.getElementById("vehiclePopup3").style.display = "none";
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeVehicleProject3();
  }
});




















/* =====================================
   SKILL DETAILS
===================================== */

const skillDetails = {

    html: {
        title: "HTML5",
        projects: [
            {
                name: "Personal Finance Tracker",
                description: "Used HTML to structure the application interface.",
                link: "https://github.com/Uditha-Kushan/Personal-Finance-Tracker"
            }
        ],
        certificates: "",
        learning: "Web page structure, semantic HTML and creating user-friendly interfaces."
    },

    css: {
        title: "CSS3",
        projects: [
            {
                name: "Personal Finance Tracker",
                description: "Designed the application layout and styling.",
                link: "https://github.com/Uditha-Kushan/Personal-Finance-Tracker"
            }
        ],
        certificates: "",
        learning: "Responsive design, layouts, styling and visual presentation."
    },

    javascript: {
        title: "JavaScript",
        projects: [
            {
                name: "Personal Finance Tracker",
                description: "Added interactive functionality to the application.",
                link: "https://github.com/Uditha-Kushan/Personal-Finance-Tracker"
            }
        ],
        certificates: "",
        learning: "Programming logic, functions, events and DOM manipulation."
    },

    cpp: {
        title: "C++",
        projects: [],
        certificates: "",
        learning: "Programming fundamentals and problem-solving concepts."
    },

    csharp: {
        title: "C#",
        projects: [
            {
                name: "Vehicle Service & Maintenance Management System",
                description: "A desktop application developed using C# WinForms.",
                link: "https://github.com/Uditha-Kushan/Vehicle_Service_App"
            }
        ],
        certificates: "",
        learning: "Object-oriented programming, Windows Forms and desktop application development."
    },

    java: {
        title: "Java",
        projects: [],
        certificates: "",
        learning: "Java programming fundamentals and object-oriented programming."
    },

    python: {
        title: "Python",
        projects: [
            {
                name: "Student Attendance Management System",
                description: "A desktop application using Python, Tkinter and SQLite."
            }
        ],

        certificates: `
            <div class="certificate-list">

                <div class="certificate-card">
                    <div class="certificate-icon">🏆</div>
                    <div class="certificate-info">
                        <h4>Python Programming</h4>
                        <p>University of Moratuwa</p>
                        <a href="assets/certificates/python-programming.pdf"
                           target="_blank" rel="noopener noreferrer">
                           View Certificate ↗
                        </a>
                    </div>
                </div>

                <div class="certificate-card">
                    <div class="certificate-icon">🏆</div>
                    <div class="certificate-info">
                        <h4>Python for Beginners</h4>
                        <p>University of Moratuwa</p>
                        <a href="assets/certificates/python-for-beginners.pdf"
                           target="_blank" rel="noopener noreferrer">
                           View Certificate ↗
                        </a>
                    </div>
                </div>

            </div>
        `,

        learning: "Python programming, Tkinter, SQLite and desktop application development."
    },

    networking: {
        title: "Networking",

        projects: [
            {
                name: "Cisco Packet Tracer Practice",
                description: "Designed and configured a small office network using Cisco Packet Tracer."
            }
        ],

        certificates: `
            <div class="certificate-list">

                <div class="certificate-card">
                    <div class="certificate-icon">🏆</div>
                    <div class="certificate-info">
                        <h4>Networking Basics</h4>
                        <p>Cisco Networking Academy</p>
                        <a href="assets/certificates/networking-basics.pdf"
                           target="_blank" rel="noopener noreferrer">
                           View Certificate ↗
                        </a>
                    </div>
                </div>

            </div>
        `,

        learning: "Networking fundamentals, OSI Model, IP Addressing, Routing and Switching."
    }

};


/* =====================================
   OPEN SKILL POPUP
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const skillsGrid = document.querySelector(".skills-grid");
    const skillModal = document.getElementById("skillModal");

    if (!skillsGrid || !skillModal) {
        console.error("Skills grid or Skill Modal not found!");
        return;
    }

    skillsGrid.addEventListener("click", (event) => {

        const card = event.target.closest(".skill");

        if (!card || !skillsGrid.contains(card)) return;

        const skill = card.dataset.skill;
        const data = skillDetails[skill];

        if (!data) {
            console.error("Skill details not found:", skill);
            return;
        }

        // TITLE
        document.getElementById("modalSkillTitle").textContent =
            data.title;


        // PROJECTS
        const projectsArea =
            document.getElementById("modalProjects");

        projectsArea.innerHTML = data.projects.length
            ? data.projects.map(project => `
                <div class="modal-item">

                    <strong>${project.name}</strong>

                    <p>${project.description}</p>

                    ${project.link ? `
                        <a class="modal-link"
                           href="${project.link}"
                           target="_blank"
                           rel="noopener noreferrer">

                           View Project
                           <i class="fas fa-external-link-alt"></i>

                        </a>
                    ` : ""}

                </div>
            `).join("")
            : `<p>No projects added yet.</p>`;


        // CERTIFICATES
        const certificatesArea =
            document.getElementById("modalCertificates");

        certificatesArea.innerHTML = data.certificates || "";

        certificatesArea.parentElement.style.display =
            data.certificates ? "" : "none";


        // LEARNING
        document.getElementById("modalLearning").textContent =
            data.learning;


        // SHOW POPUP
        skillModal.classList.add("show");

        console.log("Skill Popup Opened:", skill);

    });


    // CLOSE BUTTON
    const closeButton =
        document.getElementById("closeSkillModal");

    if (closeButton) {
        closeButton.addEventListener("click", () => {
            skillModal.classList.remove("show");
        });
    }


    // CLICK OUTSIDE TO CLOSE
    skillModal.addEventListener("click", (event) => {

        if (event.target === skillModal) {
            skillModal.classList.remove("show");
        }

    });


    // ESCAPE KEY
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            skillModal.classList.remove("show");
        }

    });

});
