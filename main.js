document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();
    
    const navbar = document.getElementById('navbar');
    const scrollTop = document.getElementById('scrollTop');
    const sections = document.querySelectorAll('section[id], header[id]');
    const navLinks = document.querySelectorAll('a[href^="#"]');
    const reveals = document.querySelectorAll('.reveal, .reveal-delay, .reveal-delay-2');
    const mobileToggle = document.querySelector('.mobile-toggle');

    // 0. Clean URL on load (Ensures the URL is always just the domain)
    if (window.location.hash || window.location.pathname !== '/') {
        window.history.replaceState(null, null, '/');
    }

    // 1. Navigation handling (Smooth scroll ONLY)
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    // Smooth scroll
                    window.scrollTo({
                        top: targetElement.offsetTop - 80, // Adjust for navbar height
                        behavior: 'smooth'
                    });

                    // Update active class
                    updateActiveLink(targetId);

                    // Close mobile menu if open
                    const navLinksList = document.querySelector('.nav-links');
                    if (navLinksList.classList.contains('mobile-active')) {
                        navLinksList.style.display = 'none';
                        navLinksList.classList.remove('mobile-active');
                    }
                }
            }
        });
    });

    const updateActiveLink = (currentId) => {
        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(currentId)) {
                link.classList.add("active");
            }
        });
    };

    // 2. Navbar and Active Section Tracking
    window.addEventListener('scroll', () => {
        // Sticky Navbar
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Scroll Top Button
        if (window.scrollY > 500) {
            scrollTop.classList.add('visible');
        } else {
            scrollTop.classList.remove('visible');
        }

        // Active Section Tracking
        let current = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 150) {
                current = section.getAttribute("id");
            }
        });

        if (current) {
            updateActiveLink(current);
        }
    });

    // 3. Smooth Scroll to Top
    scrollTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 4. Reveal on Scroll
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.15 });

    reveals.forEach(reveal => revealObserver.observe(reveal));

    // 5. Form Handling (Real Mail Delivery via FormSubmit)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = 'Enviando...';
            btn.disabled = true;

            // Recopilar datos del formulario
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());

            // Enviar datos vía el script local PHP en Hostinger
            fetch("send-email.php", {
                method: "POST",
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(data)
            })
            .then(async response => {
                const text = await response.text();
                try {
                    const result = JSON.parse(text);
                    if (!response.ok) throw new Error(result.message || 'Error del servidor');
                    return result;
                } catch (e) {
                    console.error('Raw response:', text);
                    throw new Error('El servidor devolvió una respuesta inválida.');
                }
            })
            .then(data => {
                btn.innerHTML = '<i data-lucide="check-circle" style="width:18px;height:18px;vertical-align:middle;margin-right:8px;"></i> ¡Mensaje Enviado!';
                lucide.createIcons();
                btn.style.background = '#22c55e';
                btn.style.color = '#fff';
                contactForm.reset();

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.style.color = '';
                    btn.disabled = false;
                }, 4000);
            })
            .catch(error => {
                console.error('Error detallado:', error);
                btn.innerHTML = 'Error: ' + (error.message.includes('servidor') ? 'Servidor' : 'Envío');
                btn.style.background = '#ef4444'; 
                
                // Mostrar alerta con el error específico para ayudar al usuario
                alert('No se pudo enviar: ' + error.message);

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 5000);
            });
        });
    }

    // 6. Auto-reveal hero on load
    setTimeout(() => {
        document.querySelector('.hero .reveal')?.classList.add('active');
        document.querySelector('.hero .reveal-delay')?.classList.add('active');
        document.querySelector('.hero .reveal-delay-2')?.classList.add('active');
    }, 100);

    // 7. Mobile Menu
    mobileToggle.addEventListener('click', () => {
        const navLinksList = document.querySelector('.nav-links');
        navLinksList.style.display = navLinksList.style.display === 'flex' ? 'none' : 'flex';
        navLinksList.classList.toggle('mobile-active');
    });

    // 8. Meteors Generation
    const meteorsContainer = document.getElementById('meteors');
    if (meteorsContainer) {
        const meteorCount = 40;
        for (let i = 0; i < meteorCount; i++) {
            const meteor = document.createElement('span');
            meteor.className = 'meteor';
            
            const style = {
                top: Math.random() * 100 + 'vh',
                left: Math.random() * (window.innerWidth + 600) - 300 + 'px',
                animationDelay: (Math.random() * 10).toFixed(2) + 's',
                animationDuration: (Math.random() * (8 - 2) + 2).toFixed(2) + 's'
            };
            
            Object.assign(meteor.style, style);
            meteorsContainer.appendChild(meteor);
        }
    }
});

