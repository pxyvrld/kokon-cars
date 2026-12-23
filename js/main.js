// Scroll animations for left and right sliding
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.fade-in-left, .fade-in-right, .fade-in').forEach(el => {
        observer.observe(el);
    });
});

// Smooth scrolling for hero button
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const hash = this.getAttribute('href');
            const target = hash.length > 1 ? document.querySelector(hash) : null;
            if (target) {
                const offsetTop = target.offsetTop;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Scroll-to-top button visibility (throttled via rAF)
const scrollTopBtn = document.querySelector('.scroll-top');
let scrollTicking = false;

function handleScroll() {
    const scrolled = window.scrollY;

    if (scrollTopBtn) {
        scrollTopBtn.classList.toggle('visible', scrolled > 300);
    }

    scrollTicking = false;
}

window.addEventListener('scroll', function() {
    if (!scrollTicking) {
        requestAnimationFrame(handleScroll);
        scrollTicking = true;
    }
}, { passive: true });

// Scroll to top button click
if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Cookie Consent & Google Analytics
// v2: zgoda obejmuje też opinie z Google, więc pytamy ponownie
const CONSENT_KEY = 'cookieConsentV2';

document.addEventListener('DOMContentLoaded', function() {
    const cookieBanner = document.getElementById('cookieBanner');
    const acceptBtn = document.getElementById('acceptCookies');
    const declineBtn = document.getElementById('declineCookies');

    if (!cookieBanner) return;

    const cookieConsent = localStorage.getItem(CONSENT_KEY);

    if (!cookieConsent) {
        setTimeout(() => {
            cookieBanner.classList.add('show');
        }, 1000);
    } else if (cookieConsent === 'accepted') {
        loadGoogleAnalytics();
    }

    acceptBtn.addEventListener('click', function() {
        localStorage.setItem(CONSENT_KEY, 'accepted');
        document.dispatchEvent(new Event('cookies-accepted'));
        cookieBanner.classList.remove('show');
        loadGoogleAnalytics();

        setTimeout(() => {
            cookieBanner.style.display = 'none';
        }, 400);
    });

    declineBtn.addEventListener('click', function() {
        localStorage.setItem(CONSENT_KEY, 'declined');
        cookieBanner.classList.remove('show');
        
        setTimeout(() => {
            cookieBanner.style.display = 'none';
        }, 400);
    });
});

// Load Google Analytics
const GA_MEASUREMENT_ID = 'G-XTFYMH2EHD';

function loadGoogleAnalytics() {
    if (window.dataLayer) return;

    window.dataLayer = [];
    window.gtag = function() { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA_MEASUREMENT_ID);

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
}

// Kliknięcia w telefon i WhatsApp jako zdarzenia GA4 (tylko po zgodzie na cookies)
document.addEventListener('click', function(e) {
    const link = e.target.closest('a[href^="tel:"], a[href^="https://wa.me/"]');
    if (!link || !window.gtag) return;
    gtag('event', link.href.startsWith('tel:') ? 'click_phone' : 'click_whatsapp', { page_path: location.pathname });
});

// Hamburger Menu
document.addEventListener('DOMContentLoaded', function() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileNav = document.getElementById('mobileNav');
    const closeBtn = document.getElementById('closeBtn');

    const overlay = document.createElement('div');
    overlay.className = 'mobile-nav-overlay';
    overlay.id = 'mobileNavOverlay';
    document.body.appendChild(overlay);

    hamburgerBtn.addEventListener('click', function() {
        hamburgerBtn.classList.add('active');
        mobileNav.classList.add('active');
        overlay.classList.add('active');
        hamburgerBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    });

    function closeMenu() {
        hamburgerBtn.classList.remove('active');
        mobileNav.classList.remove('active');
        overlay.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    closeBtn.addEventListener('click', closeMenu);
    overlay.addEventListener('click', closeMenu);

    document.querySelectorAll('.mobile-nav-links a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
});

// Privacy Policy Modal
document.addEventListener('DOMContentLoaded', function() {
    const privacyModal = document.getElementById('privacyModal');
    const privacyLinkCookie = document.getElementById('privacyLinkCookie');
    const privacyLinkFooter = document.getElementById('privacyLinkFooter');
    const privacyClose = document.getElementById('privacyClose');

    // Podstrony linkują do polityki przez /#polityka-prywatnosci
    if (!privacyModal) return;

    function openPrivacyModal(e) {
        if (e) e.preventDefault();
        privacyModal.classList.add('show');
        privacyModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    if (location.hash === '#polityka-prywatnosci') openPrivacyModal();

    function closePrivacyModal() {
        privacyModal.classList.remove('show');
        setTimeout(() => {
            privacyModal.style.display = 'none';
            document.body.style.overflow = '';
        }, 300);
    }

    if (privacyLinkCookie) {
        privacyLinkCookie.addEventListener('click', openPrivacyModal);
    }

    if (privacyLinkFooter) {
        privacyLinkFooter.addEventListener('click', openPrivacyModal);
    }

    if (privacyClose) {
        privacyClose.addEventListener('click', closePrivacyModal);
    }

    privacyModal.addEventListener('click', function(e) {
        if (e.target === privacyModal) {
            closePrivacyModal();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && privacyModal.classList.contains('show')) {
            closePrivacyModal();
        }
    });
});

// Image Lightbox (car photo preview)
document.addEventListener('DOMContentLoaded', function() {
    const lightbox = document.getElementById('imageLightbox');
    if (!lightbox) return;

    const lightboxImg = document.getElementById('lightboxImage');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const lightboxClose = document.getElementById('lightboxClose');

    let currentImages = [];
    let currentIndex = 0;
    let activeCarousel = null;
    let triggerElement = null;

    function renderCurrentImage() {
        const current = currentImages[currentIndex];
        lightboxImg.src = current.src;
        lightboxImg.alt = current.alt;

        const hasMultiple = currentImages.length > 1;
        lightboxPrev.style.display = hasMultiple ? 'flex' : 'none';
        lightboxNext.style.display = hasMultiple ? 'flex' : 'none';
        lightboxCounter.textContent = hasMultiple ? `${currentIndex + 1} / ${currentImages.length}` : '';
    }

    function openLightbox(images, startIndex, carouselEl, trigger) {
        currentImages = images;
        currentIndex = startIndex;
        activeCarousel = carouselEl;
        triggerElement = trigger || null;
        renderCurrentImage();
        lightbox.classList.remove('hiding');
        lightbox.classList.add('show');
        document.body.style.overflow = 'hidden';
        lightboxClose.focus();
    }

    function closeLightbox() {
        if (!lightbox.classList.contains('show')) return;

        if (activeCarousel && window.bootstrap) {
            const instance = bootstrap.Carousel.getOrCreateInstance(activeCarousel);
            instance.to(currentIndex);
        }
        activeCarousel = null;

        lightbox.classList.remove('show');
        lightbox.classList.add('hiding');
        document.body.style.overflow = '';

        setTimeout(() => {
            lightbox.classList.remove('hiding');
        }, 300);

        if (triggerElement) {
            triggerElement.focus();
            triggerElement = null;
        }
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % currentImages.length;
        renderCurrentImage();
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
        renderCurrentImage();
    }

    document.querySelectorAll('.car-image').forEach(function(container) {
        const imgs = Array.from(container.querySelectorAll('img'));
        if (!imgs.length) return;

        const carouselEl = container.querySelector('.carousel');

        imgs.forEach(function(img, index) {
            img.setAttribute('tabindex', '0');
            img.setAttribute('role', 'button');
            img.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Enlarge photo' : 'Powiększ zdjęcie');

            function trigger(e) {
                e.stopPropagation();

                let startIndex = index;
                if (carouselEl) {
                    const activeImg = carouselEl.querySelector('.carousel-item.active img');
                    startIndex = Math.max(imgs.indexOf(activeImg), 0);
                }

                openLightbox(imgs, startIndex, carouselEl, img);
            }

            img.addEventListener('click', trigger);
            img.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    trigger(e);
                }
            });
        });
    });

    lightboxNext.addEventListener('click', function(e) {
        e.stopPropagation();
        showNext();
    });

    lightboxPrev.addEventListener('click', function(e) {
        e.stopPropagation();
        showPrev();
    });

    lightboxClose.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('show')) return;

        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();

        if (e.key === 'Tab') {
            const focusable = [lightboxClose, lightboxPrev, lightboxNext].filter(el => el.style.display !== 'none');
            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    });
});

// Opinie na żywo z Google (Places UI Kit). Regulamin Google zabrania zapisywania opinii
// u siebie, dlatego ładuje je przeglądarka. Klucz jest publiczny, więc w Google Cloud
// musi mieć ograniczenie do domeny kokon-cars.pl oraz do Maps JavaScript API i Places UI Kit.
const GOOGLE_MAPS_API_KEY = 'AIzaSyBT2cBVfyeSBPQqab0elzliBu14oWhAG8k';
const GOOGLE_PLACE_ID = 'ChIJc8sMPfl5O0cRSPOqTZyvkic';

document.addEventListener('DOMContentLoaded', function() {
    const box = document.getElementById('googleReviews');
    const button = document.getElementById('loadReviewsBtn');
    if (!box || !button || !GOOGLE_MAPS_API_KEY) return;

    let started = false;

    // Przy błędzie zostają same przyciski prowadzące do Google
    function fail() {
        box.hidden = true;
        box.replaceChildren();
    }

    async function render() {
        try {
            await google.maps.importLibrary('places');
            const details = document.createElement('gmp-place-details');
            const request = document.createElement('gmp-place-details-place-request');
            request.setAttribute('place', GOOGLE_PLACE_ID);
            details.append(
                request,
                document.createElement('gmp-place-name'),
                document.createElement('gmp-place-rating'),
                document.createElement('gmp-place-reviews')
            );
            details.addEventListener('gmp-error', fail);
            box.appendChild(details);
            box.hidden = false;
        } catch (err) {
            fail();
        }
    }

    function load() {
        if (started) return;
        started = true;
        button.hidden = true;
        window.gm_authFailure = fail;
        window.initKokonReviews = render;

        const script = document.createElement('script');
        script.async = true;
        script.onerror = fail;
        script.src = 'https://maps.googleapis.com/maps/api/js?' + new URLSearchParams({
            key: GOOGLE_MAPS_API_KEY,
            v: 'weekly',
            loading: 'async',
            libraries: 'places',
            language: document.documentElement.lang,
            region: 'PL',
            callback: 'initKokonReviews'
        });
        document.head.appendChild(script);
    }

    // Po zgodzie ładujemy dopiero, gdy sekcja zbliża się do ekranu
    function loadWhenNear() {
        const near = new IntersectionObserver(function(entries) {
            if (entries.some(entry => entry.isIntersecting)) {
                near.disconnect();
                load();
            }
        }, { rootMargin: '400px' });
        near.observe(document.getElementById('reviews'));
    }

    button.hidden = false;
    button.addEventListener('click', load);
    if (localStorage.getItem(CONSENT_KEY) === 'accepted') loadWhenNear();
    document.addEventListener('cookies-accepted', loadWhenNear);
});

// Brands marquee: duplikaty logotypów dokładamy w JS, żeby w HTML nie było pustych altów
document.addEventListener('DOMContentLoaded', function() {
    const track = document.querySelector('.brands-track');
    if (!track) return;

    const originals = Array.from(track.children);
    for (let copy = 0; copy < 5; copy++) {
        originals.forEach(function(item) {
            const clone = item.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            clone.querySelectorAll('img').forEach(function(img) { img.alt = ''; });
            track.appendChild(clone);
        });
    }
});
