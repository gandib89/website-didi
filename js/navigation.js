/*
 * Page navigation.
 * The site is one HTML file with several <div class="page" data-page="..."> sections.
 * The URL hash decides which one is visible: /#about, /#programs, ...
 * Links only need href="#page-name"; nav links also carry data-page="page-name"
 * so the matching link can be highlighted.
 * (Pages use data-page rather than id on purpose: if the hash matched an
 * element id, the browser would jump down to it when a link is opened directly.)
 */
(function () {
    const DEFAULT_PAGE = 'home';
    const navList = document.getElementById('nav-list');
    const menuToggle = document.getElementById('mobile-menu');

    function setMobileMenuOpen(open) {
        navList.classList.toggle('mobile-active', open);
        menuToggle.setAttribute('aria-expanded', String(open));
    }

    function findPage(pageId) {
        return document.querySelector('.page[data-page="' + CSS.escape(pageId) + '"]');
    }

    function showPage(pageId) {
        let target = findPage(pageId);
        if (!target) {
            pageId = DEFAULT_PAGE;
            target = findPage(DEFAULT_PAGE);
        }

        document.querySelectorAll('.page').forEach(page => {
            page.classList.toggle('active', page === target);
        });
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.dataset.page === pageId);
        });

        setMobileMenuOpen(false);
        window.scrollTo(0, 0);
    }

    function showPageFromHash() {
        showPage(window.location.hash.slice(1) || DEFAULT_PAGE);
    }

    // Clicking a link to the page that is already open does not fire
    // "hashchange", so handle it here (close the menu, scroll to top).
    document.addEventListener('click', event => {
        const link = event.target.closest('a[href^="#"]');
        if (link && link.getAttribute('href') === window.location.hash) {
            event.preventDefault();
            showPageFromHash();
        }
    });

    menuToggle.addEventListener('click', () => {
        setMobileMenuOpen(!navList.classList.contains('mobile-active'));
    });

    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.addEventListener('hashchange', showPageFromHash);
    showPageFromHash();
})();
