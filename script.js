document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Mobile Menu Toggle
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");
    const navItems = document.querySelectorAll(".nav-links li a");

    const toggleMenu = () => {
        hamburger.classList.toggle("active");
        navLinks.classList.toggle("active");
        
        // Accessibility
        const isExpanded = hamburger.classList.contains("active");
        hamburger.setAttribute("aria-expanded", isExpanded);
    };

    hamburger.addEventListener("click", toggleMenu);

    navItems.forEach(item => {
        item.addEventListener("click", () => {
            if (navLinks.classList.contains("active")) {
                toggleMenu();
            }
        });
    });

    // 2. Typing Effect for Hero Section
    const typedTextSpan = document.querySelector(".typed-text");
    const textArray = ["Full Stack MERN Developer", "Frontend Specialist", "Backend Architect"];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 1100);
        }
    }

    if (textArray.length && typedTextSpan) {
        setTimeout(type, newTextDelay + 250);
    }

    // 3. Scroll Intersection Observer for Fade/Slide Up Animations
    const faders = document.querySelectorAll(".fade-in");
    
    const appearOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("appear");
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // 4. Button Ripple Effect (Enhanced)
    const buttons = document.querySelectorAll(".ripple");
    buttons.forEach(button => {
        button.addEventListener("click", function(e) {
            // Ignore ripple if button is disabled
            if(this.classList.contains('disabled')) return;
            
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripples = document.createElement("span");
            ripples.style.left = `${x}px`;
            ripples.style.top = `${y}px`;
            ripples.classList.add("ripple-span");
            
            this.appendChild(ripples);
            
            setTimeout(() => ripples.remove(), 600);
        });
    });

    // 5. Scroll Progress, Navbar Shadow, Active Link Highlighting, and Back to Top
    const backToTopButton = document.getElementById("backToTop");
    const navbar = document.getElementById("navbar");
    const scrollProgress = document.getElementById("scroll-progress");
    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {
        let currentScroll = window.scrollY;

        // Progress Bar
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (currentScroll / scrollHeight) * 100;
        if(scrollProgress) scrollProgress.style.width = `${scrolled}%`;

        // Navbar Shadow class toggle
        if (currentScroll > 50) {
            navbar.classList.add("nav-scrolled");
        } else {
            navbar.classList.remove("nav-scrolled");
        }

        // Back to Top Visibility
        if (currentScroll > 500) {
            backToTopButton.classList.add("show");
        } else {
            backToTopButton.classList.remove("show");
        }

        // Active Link Highlighting
        let currentSection = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (currentScroll >= (sectionTop - sectionHeight / 3)) {
                currentSection = section.getAttribute("id");
            }
        });

        navItems.forEach(item => {
            item.classList.remove("active");
            if (item.getAttribute("href") === `#${currentSection}`) {
                item.classList.add("active");
            }
        });
    });

    // Back to Top Click
    if(backToTopButton) {
        backToTopButton.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
    
    // Check for Resume File before attempting download
    const resumeBtn = document.querySelector('a[download]');
    if(resumeBtn) {
        resumeBtn.addEventListener('click', (e) => {
            // Optional: You can do a fetch check here to ensure the PDF exists,
            // but relying on standard anchor behavior is safer for pure static HTML.
            // A missing file will trigger standard browser 404 naturally.
        });
    }
});