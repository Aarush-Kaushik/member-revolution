// ============================================
// Member Revolution — Main Script
// ============================================
// All content comes from config.js
// This file handles rendering + interactions
// ============================================

// ---- Wait for DOM ----
document.addEventListener('DOMContentLoaded', function () {

    var C = SITE_CONFIG;

    // ============================================
    // NAVIGATION
    // ============================================
    document.getElementById('home').addEventListener('click', function () { window.location.href = 'index.html'; });
    document.getElementById('about').addEventListener('click', function () { window.location.href = 'about.html'; });
    document.getElementById('join').addEventListener('click', function () { window.location.href = 'join.html'; });
    document.getElementById('news').addEventListener('click', function () { window.location.href = 'news.html'; });
    document.getElementById('constitution').addEventListener('click', function () { window.location.href = 'constitution.html'; });

    // ---- Brand text ----
    var brandEls = document.querySelectorAll('.brand-text');
    brandEls.forEach(function (el) { el.textContent = C.siteName; });

    // ---- Footer ----
    var footerText = document.querySelector('.footer-copy');
    if (footerText) {
        footerText.innerHTML = '&copy; ' + C.copyrightYear + ' <span class="blue">' + C.siteName + '</span>';
    }

    // ============================================
    // HOME PAGE
    // ============================================
    var page = document.body.getAttribute('data-page');

    if (page === 'home') {
        renderHome(C);
    } else if (page === 'about') {
        renderAbout(C);
    } else if (page === 'join') {
        renderJoin(C);
    } else if (page === 'news') {
        renderNews(C);
    }

    // ============================================
    // SCROLL REVEAL
    // ============================================
    initReveal();

    // ============================================
    // STATS COUNTER
    // ============================================
    initStatsCounter();
});


// ============================================
// RENDER: HOME
// ============================================
function renderHome(C) {
    var h = C.home;

    setHTML('#home-hero-label', h.heroLabel);
    setHTML('#home-hero-title', h.heroTitle);
    setHTML('#home-hero-desc', h.heroDescription);
    setHTML('#manifesto-quote', h.manifestoQuote);
    setHTML('#manifesto-attribution', h.manifestoAttribution);

    // Stats
    var statsContainer = document.getElementById('stats-grid');
    if (statsContainer && h.stats) {
        var statsHTML = '';
        h.stats.forEach(function (s) {
            statsHTML += '<div class="stat-item">';
            statsHTML += '<div class="stat-number">' + s.number;
            if (s.suffix) statsHTML += '<span class="stat-suffix">' + s.suffix + '</span>';
            statsHTML += '</div>';
            statsHTML += '<div class="stat-label">' + s.label + '</div>';
            statsHTML += '</div>';
        });
        statsContainer.innerHTML = statsHTML;
    }

    // Link cards
    var linkContainer = document.getElementById('link-cards');
    if (linkContainer && h.linkCards) {
        var linkHTML = '';
        h.linkCards.forEach(function (card) {
            linkHTML += '<a href="' + card.url + '" class="link-card reveal">';
            linkHTML += '<div class="link-card-icon">' + card.icon + '</div>';
            linkHTML += '<h3>' + card.title + '</h3>';
            linkHTML += '<p>' + card.description + '</p>';
            linkHTML += '<span class="link-card-arrow">&rarr;</span>';
            linkHTML += '</a>';
        });
        linkContainer.innerHTML = linkHTML;
    }
}


// ============================================
// RENDER: ABOUT
// ============================================
function renderAbout(C) {
    var a = C.about;

    setHTML('#about-hero-label', a.heroLabel);
    setHTML('#about-hero-title', a.heroTitle);
    setHTML('#about-hero-desc', a.heroDescription);

    // Values
    var valuesContainer = document.getElementById('values-grid');
    if (valuesContainer && a.values) {
        var valHTML = '';
        a.values.forEach(function (v) {
            valHTML += '<div class="value-item reveal">';
            valHTML += '<div class="value-icon">' + v.icon + '</div>';
            valHTML += '<h3>' + v.title + '</h3>';
            valHTML += '<p>' + v.text + '</p>';
            valHTML += '</div>';
        });
        valuesContainer.innerHTML = valHTML;
    }

    // Features
    var featContainer = document.getElementById('features-grid');
    if (featContainer && a.features) {
        var featHTML = '';
        a.features.forEach(function (f, i) {
            var num = String(i + 1).padStart(2, '0');
            featHTML += '<div class="feature-item reveal">';
            featHTML += '<div class="feature-number">' + num + '</div>';
            featHTML += '<span class="feature-icon">' + f.icon + '</span>';
            featHTML += '<h3>' + f.title + '</h3>';
            featHTML += '<p>' + f.text + '</p>';
            featHTML += '</div>';
        });
        featContainer.innerHTML = featHTML;
    }
}


// ============================================
// RENDER: JOIN
// ============================================
function renderJoin(C) {
    var j = C.join;

    setHTML('#join-hero-label', j.heroLabel);
    setHTML('#join-hero-title', j.heroTitle);
    setHTML('#join-hero-desc', j.heroDescription);

    // Timeline
    var timelineContainer = document.getElementById('timeline');
    if (timelineContainer && j.steps) {
        var timeHTML = '';
        j.steps.forEach(function (s, i) {
            timeHTML += '<div class="timeline-item reveal">';
            timeHTML += '<div class="timeline-step">Step ' + String(i + 1).padStart(2, '0') + '</div>';
            timeHTML += '<h3>' + s.title + '</h3>';
            timeHTML += '<p>' + s.text + '</p>';
            timeHTML += '</div>';
        });
        timelineContainer.innerHTML = timeHTML;
    }

    // Application text + link
    setHTML('#application-text', j.applicationText);
    var formLink = document.getElementById('form-link');
    if (formLink) formLink.href = C.joinFormUrl;

    // Constitution text
    setHTML('#constitution-text', j.constitutionDesc);

    // FAQ
    var faqContainer = document.getElementById('faq-list');
    if (faqContainer && j.faq) {
        var faqHTML = '';
        j.faq.forEach(function (item) {
            faqHTML += '<div class="faq-item">';
            faqHTML += '<button class="faq-question" onclick="toggleFaq(this)">';
            faqHTML += item.question;
            faqHTML += '<span class="faq-toggle">+</span>';
            faqHTML += '</button>';
            faqHTML += '<div class="faq-answer"><p>' + item.answer + '</p></div>';
            faqHTML += '</div>';
        });
        faqContainer.innerHTML = faqHTML;
    }
}


// ============================================
// RENDER: NEWS
// ============================================
function renderNews(C) {
    var n = C.news;

    setHTML('#news-hero-label', n.heroLabel);
    setHTML('#news-hero-title', n.heroTitle);
    setHTML('#news-hero-desc', n.heroDescription);

    if (!n.articles || !n.articles.length) return;

    // Featured (first article)
    var featured = n.articles[0];
    setHTML('#featured-title', featured.title);
    setHTML('#featured-text', featured.text);

    // Rest of articles
    var gridContainer = document.getElementById('news-grid');
    if (gridContainer) {
        var gridHTML = '';
        // Start from index 1 (skip featured)
        for (var i = 1; i < n.articles.length; i++) {
            var a = n.articles[i];
            gridHTML += '<article class="news-card reveal">';
            gridHTML += '<div class="news-meta">';
            gridHTML += '<span class="news-tag">' + a.tag + '</span>';
            gridHTML += '<span class="news-date">' + a.date + '</span>';
            gridHTML += '</div>';
            gridHTML += '<h2>' + a.title + '</h2>';
            gridHTML += '<p>' + a.text + '</p>';
            gridHTML += '</article>';
        }
        gridContainer.innerHTML = gridHTML;
    }
}


// ============================================
// HELPERS
// ============================================
function setHTML(selector, content) {
    var el = document.querySelector(selector);
    if (el && content !== undefined) el.innerHTML = content;
}


// ============================================
// FAQ TOGGLE
// ============================================
function toggleFaq(button) {
    var item = button.parentElement;
    var isOpen = item.classList.contains('open');
    var allItems = document.querySelectorAll('.faq-item');
    allItems.forEach(function (el) { el.classList.remove('open'); });
    if (!isOpen) item.classList.add('open');
}


// ============================================
// SCROLL REVEAL
// ============================================
function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });

    els.forEach(function (el) { observer.observe(el); });
}


// ============================================
// STATS COUNTER ANIMATION
// ============================================
function initStatsCounter() {
    var counters = document.querySelectorAll('.stat-number');
    if (!counters.length) return;

    var animated = false;

    function animateCounters() {
        if (animated) return;
        counters.forEach(function (counter) {
            var text = counter.textContent;
            var suffix = '';
            var suffixEl = counter.querySelector('.stat-suffix');
            if (suffixEl) {
                suffix = suffixEl.textContent;
                text = text.replace(suffix, '');
            }
            var target = parseInt(text, 10);
            if (isNaN(target)) return;

            var current = 0;
            var increment = Math.ceil(target / 40);
            var stepTime = 1200 / (target / increment);

            function step() {
                current += increment;
                if (current >= target) {
                    current = target;
                    counter.innerHTML = current + (suffix ? '<span class="stat-suffix">' + suffix + '</span>' : '');
                    return;
                }
                counter.innerHTML = current + (suffix ? '<span class="stat-suffix">' + suffix + '</span>' : '');
                setTimeout(step, stepTime);
            }
            counter.innerHTML = '0' + (suffix ? '<span class="stat-suffix">' + suffix + '</span>' : '');
            step();
        });
        animated = true;
    }

    var statsGrid = document.querySelector('.stats-grid');
    if (statsGrid) {
        var obs = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCounters();
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        obs.observe(statsGrid);
    }
}
