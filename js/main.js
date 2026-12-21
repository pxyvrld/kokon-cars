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
            const target = document.querySelector(this.getAttribute('href'));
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

// Loading animation for page
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in-out';
        document.body.style.opacity = '1';
    }, 100);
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
document.addEventListener('DOMContentLoaded', function() {
    const cookieBanner = document.getElementById('cookieBanner');
    const acceptBtn = document.getElementById('acceptCookies');
    const declineBtn = document.getElementById('declineCookies');

    const cookieConsent = localStorage.getItem('cookieConsent');

    if (!cookieConsent) {
        setTimeout(() => {
            cookieBanner.classList.add('show');
        }, 1000);
    } else if (cookieConsent === 'accepted') {
        loadGoogleAnalytics();
    }

    acceptBtn.addEventListener('click', function() {
        localStorage.setItem('cookieConsent', 'accepted');
        cookieBanner.classList.remove('show');
        loadGoogleAnalytics();

        setTimeout(() => {
            cookieBanner.style.display = 'none';
        }, 400);
    });

    declineBtn.addEventListener('click', function() {
        localStorage.setItem('cookieConsent', 'declined');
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

    function openPrivacyModal(e) {
        e.preventDefault();
        privacyModal.classList.add('show');
        privacyModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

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
            img.setAttribute('aria-label', 'Powiększ zdjęcie');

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
// Google Reviews (data/reviews.json aktualizowany przez GitHub Action)
document.addEventListener('DOMContentLoaded', function() {
    const grid = document.getElementById('reviewsGrid');
    if (!grid) return;

    const summary = document.getElementById('reviewsSummary');
    const writeBtn = document.getElementById('writeReviewBtn');
    const allBtn = document.getElementById('allReviewsBtn');

    function stars(rating) {
        const full = Math.round(rating);
        return '★'.repeat(full) + '☆'.repeat(Math.max(0, 5 - full));
    }

    function timeAgo(iso) {
        if (!iso) return '';
        const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
        if (isNaN(days)) return '';
        const rtf = new Intl.RelativeTimeFormat('pl', { numeric: 'auto' });
        if (days < 7) return rtf.format(-days, 'day');
        if (days < 30) return rtf.format(-Math.floor(days / 7), 'week');
        if (days < 365) return rtf.format(-Math.floor(days / 30), 'month');
        return rtf.format(-Math.floor(days / 365), 'year');
    }

    function pluralOpinie(n) {
        if (n === 1) return 'opinia';
        const lastDigit = n % 10, lastTwo = n % 100;
        if (lastDigit >= 2 && lastDigit <= 4 && (lastTwo < 12 || lastTwo > 14)) return 'opinie';
        return 'opinii';
    }

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function reviewCard(review) {
        const card = el('article', 'review-card');

        const header = el('div', 'review-header');
        const avatar = el('div', 'review-avatar', (review.author || '?').trim().charAt(0).toUpperCase());
        avatar.setAttribute('aria-hidden', 'true');

        const meta = el('div', 'review-meta');
        const name = review.authorUri ? el('a', 'review-author', review.author) : el('span', 'review-author', review.author);
        if (review.authorUri) {
            name.href = review.authorUri;
            name.target = '_blank';
            name.rel = 'noopener nofollow';
        }
        meta.append(name, el('span', 'review-date', timeAgo(review.publishTime)));
        header.append(avatar, meta, el('i', 'fab fa-google review-google'));

        const starsEl = el('div', 'review-stars', stars(review.rating));
        starsEl.setAttribute('role', 'img');
        starsEl.setAttribute('aria-label', `Ocena ${review.rating} na 5`);

        const text = el('p', 'review-text', review.text);
        card.append(header, starsEl, text);

        // Przycisk "Czytaj więcej" tylko dla długich opinii
        requestAnimationFrame(function() {
            if (text.scrollHeight > text.clientHeight + 2) {
                const more = el('button', 'review-more', 'Czytaj więcej');
                more.type = 'button';
                more.addEventListener('click', function() {
                    const expanded = card.classList.toggle('expanded');
                    more.textContent = expanded ? 'Zwiń' : 'Czytaj więcej';
                });
                card.appendChild(more);
            }
        });

        return card;
    }

    fetch('/data/reviews.json', { cache: 'no-cache' })
        .then(function(res) { return res.ok ? res.json() : null; })
        .then(function(data) {
            if (!data) return;

            if (data.writeReviewUri && writeBtn) writeBtn.href = data.writeReviewUri;
            if (data.googleMapsUri && allBtn) allBtn.href = data.googleMapsUri;

            if (data.rating && data.userRatingCount) {
                document.getElementById('reviewsScore').textContent = data.rating.toFixed(1).replace('.', ',');
                document.getElementById('reviewsStars').textContent = stars(data.rating);
                document.getElementById('reviewsCount').textContent = `${data.userRatingCount} ${pluralOpinie(data.userRatingCount)} w Google`;
                summary.hidden = false;
            }

            (data.reviews || []).forEach(function(review) {
                grid.appendChild(reviewCard(review));
            });
        })
        .catch(function() { /* bez opinii zostają same przyciski */ });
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
