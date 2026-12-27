/**
 * home-gsap.js
 * Interactive Tabbed Notebook Portfolio with dynamic pop-out element animations.
 * Only the active page is displayed. Clicking sticky note tabs flips pages.
 */

document.addEventListener('DOMContentLoaded', () => {

    // ── PAGE MANAGEMENT & POP-OUT ANIMATIONS ─────────────────────────
    const pages = {
        'cover':    document.getElementById('page-cover'),
        'about':    document.getElementById('page-about'),
        'skills':   document.getElementById('page-skills'),
        'projects': document.getElementById('page-projects'),
        'contact':  document.getElementById('page-contact'),
    };

    const stickyTabs = document.querySelectorAll('.sticky-tab-flag');
    const navTriggers = document.querySelectorAll('.nav-page-tab-trigger');

    let currentPage = 'cover';

    /**
     * Animate and pop out elements specific to the activated page
     */
    function triggerPagePopOuts(pageId) {
        if (typeof gsap === 'undefined') return;

        // Ambient flying scraps burst/re-settle when turning pages
        gsap.fromTo('.canvas-flying-item',
            { scale: 0.85, opacity: 0.6 },
            { scale: 1, opacity: 1, stagger: 0.04, duration: 0.5, ease: 'back.out(1.8)' }
        );

        // Reset & trigger specific page animations
        switch(pageId) {
            case 'cover':
                // Bookplate card entrance
                gsap.fromTo('.notebook-bookplate-card',
                    { opacity: 0, scale: 0.95, y: 16 },
                    { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'power2.out', clearProps: 'all' }
                );

                // Bookmark ribbon slides down
                gsap.fromTo('.notebook-cover-ribbon',
                    { y: -30, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.55, ease: 'back.out(2)' }
                );

                // Polaroid flies out to top-right
                gsap.fromTo('.popout-polaroid',
                    { opacity: 0, x: -60, y: 30, rotation: -8, scale: 0.7 },
                    { opacity: 1, x: 0, y: 0, rotation: 8, scale: 1, duration: 0.8, ease: 'back.out(1.8)' }
                );

                // Cover title & buttons
                gsap.fromTo('.cover-main-title',
                    { opacity: 0, y: 15 },
                    { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', clearProps: 'all' }
                );

                gsap.fromTo('.chic-sticker, .notebook-wax-seal',
                    { opacity: 0, scale: 0.5 },
                    { opacity: 1, scale: 1, stagger: 0.05, duration: 0.45, ease: 'back.out(2)', clearProps: 'transform' }
                );
                break;

            case 'about':
                // Polaroid pops out and lands taped
                gsap.fromTo('.mounted-polaroid',
                    { opacity: 0, x: 50, rotation: 16, scale: 0.8 },
                    { opacity: 1, x: 0, rotation: -3, scale: 1, duration: 0.7, ease: 'back.out(1.8)' }
                );

                // Creative ID Card drops down and swings
                gsap.fromTo('.creative-id-badge',
                    { opacity: 0, y: -45, rotation: -6 },
                    { opacity: 1, y: 0, rotation: 0, duration: 0.75, ease: 'back.out(1.6)', clearProps: 'transform' }
                );

                // Yellow sticky note contacts flutters down
                gsap.fromTo('.taped-sticky-contacts',
                    { opacity: 0, y: 30, scale: 0.85 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.8)', clearProps: 'transform' }
                );

                // Bio card fades in
                gsap.fromTo('.about-bio-card',
                    { opacity: 0, y: 16 },
                    { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out', clearProps: 'all' }
                );
                break;

            case 'skills':
                // Tech pills BURST OUT of the envelope mouth!
                gsap.fromTo('.tech-flying-pill',
                    { opacity: 0, scale: 0.2, y: 75 },
                    { opacity: 1, scale: 1, y: 0, stagger: 0.08, duration: 0.65, ease: 'back.out(2.2)', clearProps: 'transform' }
                );

                // Soft skill memo cards slide in
                gsap.fromTo('.soft-skill-memo-card',
                    { opacity: 0, x: 25 },
                    { opacity: 1, x: 0, stagger: 0.07, duration: 0.5, ease: 'power2.out', clearProps: 'all' }
                );

                // Envelope body scales up
                gsap.fromTo('.chic-envelope-box',
                    { opacity: 0, y: 20, scale: 0.95 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power2.out', clearProps: 'all' }
                );
                break;

            case 'projects':
                // Project cards pop out like folder inserts
                gsap.fromTo('.scrapbook-project-card',
                    { opacity: 0, y: 40, scale: 0.94 },
                    { opacity: 1, y: 0, scale: 1, stagger: 0.1, duration: 0.55, ease: 'back.out(1.4)', clearProps: 'all' }
                );
                break;

            case 'contact':
                // Contact note and stationery form slide in
                gsap.fromTo('.contact-note-card, .stationery-msg-form',
                    { opacity: 0, y: 25 },
                    { opacity: 1, y: 0, stagger: 0.1, duration: 0.6, ease: 'power2.out', clearProps: 'all' }
                );

                gsap.fromTo('.contact-pill-link',
                    { opacity: 0, x: -20 },
                    { opacity: 1, x: 0, stagger: 0.08, duration: 0.5, ease: 'power2.out', clearProps: 'all' }
                );
                break;
        }
    }

    /**
     * Switch notebook page smoothly
     */
    let isTransitioning = false;

    /**
     * Switch notebook page smoothly
     */
    function goToPage(targetPageId) {
        if (!pages[targetPageId] || targetPageId === currentPage || isTransitioning) return;
        isTransitioning = true;

        const oldPage = pages[currentPage];
        const newPage = pages[targetPageId];

        // Ensure all non-target pages are hidden
        Object.keys(pages).forEach(key => {
            if (key !== targetPageId && key !== currentPage) {
                pages[key].classList.remove('active');
                pages[key].style.display = 'none';
            }
        });

        if (typeof gsap !== 'undefined') {
            gsap.to(oldPage, {
                opacity: 0,
                y: -6,
                duration: 0.14,
                ease: 'power1.in',
                onComplete: () => {
                    oldPage.classList.remove('active');
                    oldPage.style.display = 'none';
                    gsap.set(oldPage, { clearProps: 'opacity,transform' });

                    newPage.style.display = 'flex';
                    newPage.classList.add('active');

                    currentPage = targetPageId;
                    updateActiveNav(targetPageId);

                    // Run the pop-out element animations
                    triggerPagePopOuts(targetPageId);
                    isTransitioning = false;

                    // Smooth scroll to top of notebook if user is scrolled down
                    const binderEl = document.querySelector('.notebook-interactive-binder');
                    if (binderEl && window.scrollY > binderEl.offsetTop) {
                        window.scrollTo({
                            top: binderEl.offsetTop - 85,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        } else {
            oldPage.classList.remove('active');
            oldPage.style.display = 'none';
            newPage.style.display = 'flex';
            newPage.classList.add('active');
            currentPage = targetPageId;
            updateActiveNav(targetPageId);
            isTransitioning = false;
        }
    }

    /**
     * Update active classes on sticky note tabs & top navbar
     */
    function updateActiveNav(pageId) {
        // Sticky note tabs
        stickyTabs.forEach(tab => {
            const target = tab.getAttribute('data-target');
            if (target === pageId) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });

        // Top navbar links
        document.querySelectorAll('#nav-links a').forEach(link => {
            const target = link.getAttribute('data-target');
            if (target === pageId) {
                link.classList.add('active-link');
            } else {
                link.classList.remove('active-link');
            }
        });
    }

    // Global event delegation for all page tab triggers
    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('.nav-page-tab-trigger');
        if (trigger) {
            e.preventDefault();
            const target = trigger.getAttribute('data-target');
            if (target) {
                goToPage(target);
            }
        }
    });

    // Run initial cover entrance pop-outs
    triggerPagePopOuts('cover');

    // ── SCROLL ANIMATIONS: FLYING ELEMENTS OUTSIDE THE NOTEBOOK ────────
    if (typeof gsap !== 'undefined') {
        if (typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);

            const flyingItems = gsap.utils.toArray('.canvas-flying-item');
            flyingItems.forEach((item) => {
                const speed = parseFloat(item.getAttribute('data-speed') || '1');
                const xFly = parseFloat(item.getAttribute('data-xfly') || '50');
                const rot = parseFloat(item.getAttribute('data-rot') || '12');

                // Parallax scroll: elements drift outward and rotate as user scrolls the page
                gsap.to(item, {
                    y: () => -130 * speed,
                    x: () => xFly * 1.25,
                    rotation: () => rot * 1.5,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.notebook-viewport',
                        start: 'top top',
                        end: 'bottom bottom',
                        scrub: 1.2
                    }
                });
            });
        }

        // Idle continuous gentle floating for outside scraps
        gsap.to('.scrap-polaroid-tl, .scrap-code-bl, .scrap-sticky-left', {
            y: '+=9',
            rotation: '+=2.5',
            duration: 3.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            stagger: 0.3
        });

        gsap.to('.scrap-tech-right, .scrap-sticky-br, .scrap-star-tr', {
            y: '-=9',
            rotation: '-=2.5',
            duration: 3.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            stagger: 0.35
        });

        // Idle float on cover polaroid
        gsap.to('.popout-polaroid', {
            y: -8,
            rotation: 10,
            duration: 3.6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 0.8,
        });
    }

    // ── KEYBOARD SHORTCUTS (Left / Right arrow flips notebook pages!) ─
    const pageKeys = ['cover', 'about', 'skills', 'projects', 'contact'];
    document.addEventListener('keydown', (e) => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

        const currentIndex = pageKeys.indexOf(currentPage);
        if (e.key === 'ArrowRight' && currentIndex < pageKeys.length - 1) {
            goToPage(pageKeys[currentIndex + 1]);
        } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
            goToPage(pageKeys[currentIndex - 1]);
        }
    });

    // ── PROJECT MODAL HANDLER ─────────────────────────────────────────
    const modal = document.getElementById('project-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const projectCards = document.querySelectorAll('.scrapbook-project-card');

    if (modal && projectCards.length > 0) {
        projectCards.forEach(card => {
            card.addEventListener('click', () => {
                const get = attr => card.getAttribute(attr) || '';

                const modalTitle = document.getElementById('modal-title');
                const modalRole = document.getElementById('modal-role');
                const modalPurpose = document.getElementById('modal-purpose');
                const modalFeatures = document.getElementById('modal-features');
                const modalTools = document.getElementById('modal-tools');

                if (modalTitle) modalTitle.textContent = get('data-title');
                if (modalRole) modalRole.textContent = get('data-role');
                if (modalPurpose) modalPurpose.textContent = get('data-purpose');
                if (modalFeatures) modalFeatures.textContent = get('data-features');
                if (modalTools) modalTools.textContent = get('data-tools');

                const img1 = document.getElementById('modal-img-1');
                if (img1) img1.src = get('data-img1');

                const img2 = document.getElementById('modal-img-2');
                const src2 = get('data-img2');
                if (img2) {
                    img2.style.display = src2 ? 'block' : 'none';
                    if (src2) img2.src = src2;
                }

                const links = [
                    { url: get('data-live'),  label: 'Live Demo', cls: 'nb-btn-primary' },
                    { url: get('data-repo'),  label: 'GitHub',    cls: 'nb-btn-outline' },
                    { url: get('data-figma'), label: 'Figma',     cls: 'nb-btn-outline' },
                ].filter(l => l.url);

                const linksCont = document.getElementById('modal-links');
                if (linksCont) {
                    linksCont.innerHTML = links.map(l =>
                        `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="nb-btn ${l.cls}">${l.label} &nearr;</a>`
                    ).join('');
                }

                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        const closeModal = () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        };

        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', closeModal);
        }

        modal.addEventListener('click', e => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });
    }

    // ── BACK TO TOP ──────────────────────────────────────────────────
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 350) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

});
