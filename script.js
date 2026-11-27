
// ==========================================
// MOBILE MENU
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
    });

    // Close menu when a link is clicked
    document.querySelectorAll("#mobileMenu a").forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.add("hidden");
        });
    });
}


// ==========================================
// DARK MODE
// ==========================================

const themeButtons = [
    document.getElementById("themeToggle"),
    document.getElementById("mobileThemeToggle")
].filter(Boolean);

function updateTheme() {
    const dark = document.documentElement.classList.contains("dark");

    themeButtons.forEach(button => {
        button.textContent = dark ? "\u2600\uFE0F" : "\u{1F319}";
    });
}

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.documentElement.classList.add("dark");
} else {
    document.documentElement.classList.remove("dark");
}

updateTheme();

// Switch theme when a button is clicked
themeButtons.forEach(button => {
    button.addEventListener("click", () => {
        document.documentElement.classList.toggle("dark");

        const theme = document.documentElement.classList.contains("dark")
            ? "dark"
            : "light";

        localStorage.setItem("theme", theme);
        updateTheme();
    });
});


// ==========================================
// CONTACT FORM VALIDATION
// ==========================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name")?.value.trim() || "";
        const email = document.getElementById("email")?.value.trim() || "";
        const message = document.getElementById("message")?.value.trim() || "";

        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const messageError = document.getElementById("messageError");
        const formSuccess = document.getElementById("formSuccess");

        if (nameError) nameError.textContent = "";
        if (emailError) emailError.textContent = "";
        if (messageError) messageError.textContent = "";
        if (formSuccess) formSuccess.textContent = "";

        let valid = true;

        if (!name) {
            if (nameError) {
                nameError.textContent = "Please enter your name.";
            }
            valid = false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            if (emailError) {
                emailError.textContent = "Please enter a valid email.";
            }
            valid = false;
        }

        if (!message) {
            if (messageError) {
                messageError.textContent = "Please enter your message.";
            }
            valid = false;
        }

        if (valid) {
            if (formSuccess) {
                formSuccess.textContent =
                    "Your form is valid! Message sending is not yet connected.";
            }

            contactForm.reset();
        }
    });
}


// ==========================================
// BACK TO TOP BUTTON
// ==========================================

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", () => {
        backToTop.classList.toggle("hidden", window.scrollY < 300);
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// ==========================================
// AUTOMATIC FOOTER YEAR
// ==========================================

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}
// SCROLL REVEAL ANIMATIONS
const revealElements = document.querySelectorAll(
    "#about, #projects, #services, #skills, #contact"
);

revealElements.forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity 0.8s ease, transform 0.8s ease";
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});