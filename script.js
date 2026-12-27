document.addEventListener('DOMContentLoaded', () => {

    // ── PAGE LOAD FADE-IN ────────────────────────────────────────────
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.4s ease';
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            document.body.style.opacity = '1';
        });
    });


    // ── THEME TOGGLE ─────────────────────────────────────────────────
    const toggleBtn  = document.getElementById('theme-toggle');
    const body       = document.body;

    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'dark') {
        body.setAttribute('data-theme', 'dark');
        updateAssets('dark');
    }

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const isDark = body.getAttribute('data-theme') === 'dark';
            if (isDark) {
                body.removeAttribute('data-theme');
                localStorage.setItem('portfolio-theme', 'light');
                updateAssets('light');
            } else {
                body.setAttribute('data-theme', 'dark');
                localStorage.setItem('portfolio-theme', 'dark');
                updateAssets('dark');
            }
        });
    }

    function updateAssets(theme) {
        const map = {
            'profile-img':        [theme === 'dark' ? 'assets/homedark.png'    : 'assets/homelight.png'],
            'hero-doodle-img':    [theme === 'dark' ? 'assets/doodledark.png'  : 'assets/doodlelight.png'],
            'about-hero-img':     [theme === 'dark' ? 'assets/aboutdark.png'   : 'assets/aboutlight.png'],
            'contact-doodle-img': [theme === 'dark' ? 'assets/doodledark.png'  : 'assets/doodlelight.png'],
            'resume-hero-img':    [theme === 'dark' ? 'assets/homedark.png'    : 'assets/homelight.png'],
        };
        Object.entries(map).forEach(([id, [src]]) => {
            const el = document.getElementById(id);
            if (el) el.src = src;
        });

        document.querySelectorAll('.social-icon').forEach(icon => {
            const src = icon.getAttribute('src');
            if (theme === 'dark' && src.includes('socialslight'))
                icon.src = src.replace('socialslight', 'socialsdark');
            else if (theme === 'light' && src.includes('socialsdark'))
                icon.src = src.replace('socialsdark', 'socialslight');
        });
    }


    // ── HAMBURGER MENU ───────────────────────────────────────────────
    const hamburger = document.querySelector('.hamburger');
    const navLinks  = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }


    // ── BACK TO TOP ──────────────────────────────────────────────────
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            backToTopBtn.classList.toggle('show', window.scrollY > 200);
        }, { passive: true });
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }


    // ── SCROLL-REVEAL (IntersectionObserver) ─────────────────────────
    // Elements that should animate in when they enter the viewport.
    // We use a single observer so it's efficient.
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Unobserve after triggering — fire once only
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,       // 10% of element visible → trigger
        rootMargin: '0px 0px -40px 0px'
    });

    // Attach to anything that should scroll-reveal
    document.querySelectorAll(
        '.resume-card, .cert-card, .skill-card, ' +
        '.soft-skill-card, .language-card, .project-card, ' +
        '.resume-hero, .resume-grid-layout, .certifications-section, ' +
        '.resume-bottom-cta, .contact-grid, .availability-section, ' +
        '.filter-section, .projects-header, .about-hero-card, ' +
        '.tech-skills-section, .soft-skills-section, .info-card'
    ).forEach((el, i) => {
        // Add base reveal class and a stagger delay via CSS custom property
        el.classList.add('reveal');
        el.style.setProperty('--reveal-delay', `${(i % 6) * 60}ms`);
        revealObserver.observe(el);
    });


    // ── MAGNETIC HOVER on CTA Buttons (desktop only) ─────────────────
    if (window.matchMedia('(pointer: fine)').matches) {
        document.querySelectorAll('.btn, .contact-pill, .filter-btn').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width  / 2;
                const y = e.clientY - rect.top  - rect.height / 2;
                btn.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
                btn.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
            });
            btn.addEventListener('mouseenter', () => {
                btn.style.transition = 'transform 0.1s linear';
            });
        });
    }


    // ── SMOOTH ACTIVE-LINK UNDERLINE INDICATOR ───────────────────────
    const activeLink = document.querySelector('.nav-links a.active-link');
    if (activeLink) {
        // The CSS handles the visual; we just ensure the class is set
        activeLink.setAttribute('aria-current', 'page');
    }


    // ── PROJECT MODAL ────────────────────────────────────────────────
    const modal         = document.getElementById('project-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    const projectCards  = document.querySelectorAll('.project-card');

    if (modal && projectCards.length > 0) {
        projectCards.forEach(card => {
            card.addEventListener('click', () => {
                const get = attr => card.getAttribute(attr) || '';

                document.getElementById('modal-title').textContent    = get('data-title');
                document.getElementById('modal-role').textContent     = get('data-role');
                document.getElementById('modal-purpose').textContent  = get('data-purpose');
                document.getElementById('modal-features').textContent = get('data-features');
                document.getElementById('modal-tools').textContent    = get('data-tools');

                document.getElementById('modal-img-1').src = get('data-img1');
                const img2 = document.getElementById('modal-img-2');
                const src2 = get('data-img2');
                img2.style.display = src2 ? 'block' : 'none';
                if (src2) img2.src = src2;

                // Build action links
                const links = [
                    { url: get('data-live'),  label: 'Live Demo',     cls: 'btn-primary' },
                    { url: get('data-apk'),   label: 'Download APK',  cls: 'btn-primary', download: true },
                    { url: get('data-repo'),  label: 'GitHub',        cls: 'btn-outline' },
                    { url: get('data-figma'), label: 'Figma',         cls: 'btn-outline' },
                ].filter(l => l.url);

                document.getElementById('modal-links').innerHTML = links.map(l =>
                    `<a href="${l.url}" ${l.download ? 'download' : 'target="_blank"'} class="btn ${l.cls}">${l.label}</a>`
                ).join('');

                document.body.style.overflow = 'hidden';
                modal.classList.add('show');
            });
        });

        const closeModal = () => {
            modal.classList.remove('show');
            document.body.style.overflow = '';
        };

        closeModalBtn?.addEventListener('click', closeModal);
        modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

        // Close on Escape key
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && modal.classList.contains('show')) closeModal();
        });
    }


    // ── NETLIFY FORM + SUCCESS POPUP ─────────────────────────────────
    const contactForm  = document.querySelector("form[name='contact']");
    const successPopup = document.getElementById('success-popup');
    const closePopupBtn = document.getElementById('close-popup');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('[type="submit"]');
            if (submitBtn) { submitBtn.textContent = 'Sending…'; submitBtn.disabled = true; }

            try {
                const res = await fetch('/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: new URLSearchParams(new FormData(contactForm)).toString(),
                });
                if (res.ok) {
                    contactForm.reset();
                    if (successPopup) {
                        successPopup.style.display = 'flex';
                        requestAnimationFrame(() => successPopup.classList.add('show'));
                    }
                }
            } catch (err) {
                console.error('Form error:', err);
            } finally {
                if (submitBtn) { submitBtn.textContent = 'Send Message'; submitBtn.disabled = false; }
            }
        });
    }

    const closePopup = () => {
        if (successPopup) {
            successPopup.classList.remove('show');
            setTimeout(() => { successPopup.style.display = 'none'; }, 300);
        }
    };
    closePopupBtn?.addEventListener('click', closePopup);

});