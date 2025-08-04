
        const sections = document.querySelectorAll("section");
        const navLinks = document.querySelectorAll("nav a");

        window.addEventListener("scroll", () => {
            let currentSection = null;
            let minOffset = Number.POSITIVE_INFINITY;

            sections.forEach(section => {
                const sectionTop = section.getBoundingClientRect().top;
                if (sectionTop >= 0 && sectionTop < minOffset) {
                    minOffset = sectionTop;
                    currentSection = section.getAttribute("id");
                }
            });

            navLinks.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href").includes(currentSection)) {
                    link.classList.add("active");
                }
            });
        });
    

        const toggleBtn = document.getElementById('navToggle');
        const navMenu = document.getElementById('navMenu');

        toggleBtn.addEventListener('click', () => {
            navMenu.classList.toggle('show');
        });
    

        const backToTopBtn = document.getElementById('backToTop');
        const scrollProgress = document.getElementById('scrollProgress');

        window.addEventListener("scroll", () => {
            const scrollTop = window.scrollY;
            const docHeight = document.body.scrollHeight - window.innerHeight;
            const scrolled = (scrollTop / docHeight) * 100;
            scrollProgress.style.width = `${scrolled}%`;

            backToTopBtn.style.display = scrollTop > 300 ? "flex" : "none";
        });

        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    
