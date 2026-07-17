/*=========================================
  PRELOADER
=========================================*/

window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");

    if (preloader) {
        preloader.style.opacity = "0";

        setTimeout(() => {
            preloader.style.display = "none";
        }, 500);
    }
});


/*=========================================
  MOBILE MENU
=========================================*/

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });
}

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

    });

});


/*=========================================
  STICKY HEADER
=========================================*/

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.classList.add("sticky");

    } else {

        header.classList.remove("sticky");

    }

});


/*=========================================
  SCROLL PROGRESS BAR
=========================================*/

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";

});


/*=========================================
  BACK TO TOP
=========================================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.display = "flex";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/*=========================================
  TYPING EFFECT
=========================================*/

const typing = document.getElementById("typing");

const words = [

    "Electrical Engineer",

    "QA/QC Specialist",

    "Industrial Consultant",

    "Project Supervisor",

    "CCTV & Networking Expert"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const current = words[wordIndex];

    if (!deleting) {

        typing.textContent = current.substring(0, charIndex++);

        if (charIndex > current.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;

        }

    } else {

        typing.textContent = current.substring(0, charIndex--);

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex === words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 50 : 120);

}

typeEffect();


/*=========================================
  ABOUT CARDS
=========================================*/

document.querySelectorAll(".toggle-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        const card = btn.closest(".about-card");

        card.classList.toggle("active");

        btn.textContent = card.classList.contains("active")

            ? "Show Less"

            : "Learn More";

    });

});


/*=========================================
  SERVICES ACCORDION
=========================================*/

document.querySelectorAll(".accordion-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        const card = btn.closest(".service-card");

        card.classList.toggle("active");

        btn.innerHTML = card.classList.contains("active")

            ? 'Show Less <i class="ri-arrow-up-s-line"></i>'

            : 'Learn More <i class="ri-arrow-down-s-line"></i>';

    });

});


/*=========================================
  EXPERIENCE ACCORDION
=========================================*/

document.querySelectorAll(".experience-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        const card = btn.closest(".experience-card");

        card.classList.toggle("active");

        btn.textContent = card.classList.contains("active")

            ? "Hide Details"

            : "View Responsibilities";

    });

});


/*=========================================
  SCROLL REVEAL
=========================================*/

const reveals = document.querySelectorAll(

    ".about-card,.service-card,.skill-card,.experience-card,.cert-card,.project-card,.testimonial-card"

);

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

        }

    });

}, {

    threshold: .2

});

reveals.forEach(item => {

    item.classList.add("hidden");

    revealObserver.observe(item);

});


/*=========================================
  SKILL BARS
=========================================*/

const skillBars = document.querySelectorAll(".skill-progress");

const skillObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.width =
                entry.target.dataset.width;
        }
    });
});
skillBars.forEach(bar => {
    skillObserver.observe(bar);
});

/*=========================================
  COUNTERS
=========================================*/
const counters = document.querySelectorAll(".about-card h4");

const speed = 150;

function animateCounter(counter) {

    const target = parseInt(counter.dataset.target);

    if (isNaN(target)) return;

    let count = 0;
    const update = () => {
        count += Math.ceil(target / speed);
        if (count < target) {
            counter.textContent = count + "+";
            requestAnimationFrame(update);
        } else {
            counter.textContent = target + "+";
        }
    };
    update();
}
const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
});
counters.forEach(counter => {
    counterObserver.observe(counter);

});


/*=========================================
  ACTIVE NAVIGATION
=========================================*/

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

/*=========================================
  SMOOTH SCROLL
=========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const response = await fetch("https://formspree.io/f/xjgnkblk", {
            method: "POST",
            body: new FormData(form),
            headers: {
                Accept: "application/json"
            }
        });

if (response.ok) {
    alert(
       "Message sent successfully! Thank you for contacting me. I'll get back to you soon."
    );
    form.reset();
}
    });
}





