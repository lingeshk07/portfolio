document.addEventListener("DOMContentLoaded", function () {

  // ===== FIRST TYPING =====
  const texts = [
    "Hi! I am Lingesh.",
    "I am a Post Graduate in Software Engineering.",
    "I built this website to showcase my skills and projects."
  ];

  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const typingElement = document.getElementById("typing-text");

  function typeEffect() {
    const currentText = texts[textIndex];

    if (!isDeleting) {
      typingElement.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentText.length) {
        setTimeout(() => isDeleting = true, 1500);
      }
    } else {
      typingElement.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
      }
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
  }

  typeEffect();



  // ===== SECOND TYPING =====
  const texts1 = [
    "I'm a coder.",
    "I love problem solving.",
    "I like to build web apps."
  ];

  let textIndex1 = 0;
  let charIndex1 = 0;
  let isDeleting1 = false;

  const typingElement1 = document.getElementById("typing-text1");

  function typeEffect1() {
    const currentText1 = texts1[textIndex1];

    if (!isDeleting1) {   // ✅ FIXED
      typingElement1.textContent = currentText1.substring(0, charIndex1 + 1);
      charIndex1++;

      if (charIndex1 === currentText1.length) {
        setTimeout(() => isDeleting1 = true, 1500);
      }
    } else {
      typingElement1.textContent = currentText1.substring(0, charIndex1 - 1);
      charIndex1--;

      if (charIndex1 === 0) {
        isDeleting1 = false;
        textIndex1 = (textIndex1 + 1) % texts1.length;
      }
    }

    setTimeout(typeEffect1, isDeleting1 ? 50 : 100);
  }

  typeEffect1();

});
function showCarousel(type) {
    const carousel = document.getElementById("carousel-content");
    const container = document.getElementById("carousel-container");

    let skills = [];

    if (type === "frontend") {
        skills = [
            { icon: "devicon-html5-plain colored", name: "HTML" },
            { icon: "devicon-css3-plain colored", name: "CSS" },
            { icon: "devicon-bootstrap-plain colored", name: "Bootstrap" },
            { icon: "devicon-javascript-plain colored", name: "JavaScript" },
            { icon: "devicon-react-original colored", name: "React" }
        ];
    }

    if (type === "backend") {
        skills = [
            { icon: "devicon-python-plain colored", name: "Python" },
            { icon: "devicon-java-plain colored", name: "Java" },
            { icon: "devicon-c-plain colored", name: "C" },
            { icon: "devicon-cplusplus-plain colored", name: "C++" },
            { icon: "devicon-mysql-plain colored", name: "MySQL" },
            { icon: "devicon-mongodb-plain colored", name: "MongoDB" }
        ];
    }

    if (type === "frameworks") {
        skills = [
            { icon: "devicon-flask-original colored", name: "Flask" },
            { icon: "devicon-spring-original colored", name: "Spring" },
            { icon: "springboot-logo", name: "Spring Boot" }
        ];
    }

    carousel.innerHTML = "";

    skills.forEach(skill => {

        const skillBox = document.createElement("div");
        skillBox.className = "skill-item";

        // 🔥 Special case for Spring Boot
        if (skill.icon === "springboot-logo") {
            const img = document.createElement("img");
            img.src = "https://cdn.simpleicons.org/springboot/6DB33F";
            img.alt = "Spring Boot";
            img.className = "skill-img";
            skillBox.appendChild(img);
        } else {
            const icon = document.createElement("i");
            icon.className = skill.icon;
            skillBox.appendChild(icon);
        }

        const text = document.createElement("p");
        text.textContent = skill.name;

        skillBox.appendChild(text);
        carousel.appendChild(skillBox);
    });

    container.classList.remove("hidden");
}




/* ===== SCROLL REVEAL ===== */

ScrollReveal({
    distance: '80px',
    duration: 1500,
    delay: 200,
    reset: true
});
ScrollReveal().reveal('.portfolio-box', {
    origin: 'bottom',
    interval: 200
});


ScrollReveal().reveal('.from-left', {
    origin: 'left'
});

ScrollReveal().reveal('.from-right', {
    origin: 'right'
});

ScrollReveal().reveal('.from-bottom', {
    origin: 'bottom',
    interval: 200
});


let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('.navbar a');

window.onscroll = () => {
    let top = window.scrollY;

    sections.forEach(sec => {
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height){
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('.navbar a[href*=' + id + ']')
                .classList.add('active');
            });
        }
    });
};
let lastScrollTop = 0;
const header = document.querySelector(".header");

window.addEventListener("scroll", function () {
    let currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    if (currentScroll > lastScrollTop) {
        // Scrolling Down
        header.classList.add("hide");
    } else {
        // Scrolling Up
        header.classList.remove("hide");
    }

    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
});
window.addEventListener("scroll", () => {
    let scrollTop = document.documentElement.scrollTop;
    let scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let progress = (scrollTop / scrollHeight) * 100;
    document.getElementById("progress-bar").style.width = progress + "%";
});
