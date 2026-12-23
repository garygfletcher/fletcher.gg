(function () {
    'use strict';
    // Only construct the contact address after a visitor requests it.
    document.querySelectorAll('.email-reveal').forEach(function (button) {
        button.addEventListener('click', function () {
            var address = String.fromCharCode(119, 101, 98, 115, 105, 116, 101, 64, 102, 108, 101, 116, 99, 104, 101, 114, 46, 103, 103);
            var contact = document.getElementById('email-contact');
            if (!contact.firstChild) {
                var link = document.createElement('a');
                link.href = 'mailto:' + address;
                link.textContent = address;
                contact.appendChild(link);
            }
            contact.scrollIntoView({ block: 'center' });
            contact.firstChild.focus();
        });
    });
    var toggle = document.querySelector('.menu-toggle');
    var menu = document.getElementById('site-menu');
    var projects = menu.querySelector('.nav-projects');
    var projectsToggle = projects.querySelector('.projects-toggle');
    var projectLinks = document.getElementById('project-links');
    var desktop = window.matchMedia('(min-width: 801px)');
    var openedByHover = false;
    function showProjects(open, hover) {
        openedByHover = Boolean(hover);
        projectsToggle.setAttribute('aria-expanded', String(open));
        projectLinks.hidden = !open;
    }
    projectsToggle.addEventListener('click', function () {
        // A click after hovering keeps the dropdown open until the next click.
        showProjects(openedByHover || projectLinks.hidden);
    });
    projects.addEventListener('pointerenter', function (event) {
        if (desktop.matches && event.pointerType === 'mouse' && projectLinks.hidden) showProjects(true, true);
    });
    projects.addEventListener('pointerleave', function (event) {
        if (desktop.matches && event.pointerType === 'mouse' && !projects.contains(document.activeElement)) showProjects(false);
    });
    document.addEventListener('focusin', function (event) {
        if (!projectLinks.hidden && !projects.contains(event.target)) showProjects(false);
    });
    function closeMenu() {
        showProjects(false);
        toggle.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
    }
    toggle.addEventListener('click', function () {
        if (toggle.getAttribute('aria-expanded') === 'true') return closeMenu();
        toggle.setAttribute('aria-expanded', 'true');
        menu.classList.add('is-open');
    });
    menu.addEventListener('click', function (event) {
        if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape') return;
        if (!projectLinks.hidden) {
            showProjects(false);
            if (projects.contains(document.activeElement)) projectsToggle.focus();
        } else if (toggle.getAttribute('aria-expanded') === 'true') {
            closeMenu();
            toggle.focus();
        }
    });
    document.addEventListener('click', function (event) {
        if (!projects.contains(event.target)) showProjects(false);
        if (!event.target.closest('.navigation')) closeMenu();
    });
    desktop.addEventListener('change', closeMenu);
    document.getElementById('copyright-year').textContent = new Date().getFullYear();
    // Expand postnominals for mouse, keyboard and touch users.
    var credentialTip = document.createElement('div');
    credentialTip.id = 'credential-tooltip';
    credentialTip.className = 'credential-tooltip';
    credentialTip.setAttribute('role', 'tooltip');
    credentialTip.hidden = true;
    document.body.appendChild(credentialTip);
    var activeCredential = null;
    var credentialTimer;
    function hideCredential() {
        clearTimeout(credentialTimer);
        credentialTip.hidden = true;
        if (activeCredential) activeCredential.removeAttribute('aria-describedby');
        activeCredential = null;
    }
    function showCredential(abbr) {
        hideCredential();
        activeCredential = abbr;
        credentialTip.textContent = abbr.dataset.expansion;
        credentialTip.hidden = false;
        abbr.setAttribute('aria-describedby', credentialTip.id);
        var rect = abbr.getBoundingClientRect();
        var tipRect = credentialTip.getBoundingClientRect();
        credentialTip.style.left = Math.max(12, Math.min(rect.left, window.innerWidth - tipRect.width - 12)) + 'px';
        credentialTip.style.top = (rect.bottom + tipRect.height + 12 < window.innerHeight ? rect.bottom + 8 : Math.max(12, rect.top - tipRect.height - 8)) + 'px';
    }
    function scheduleCredentialHide() {
        credentialTimer = setTimeout(hideCredential, 180);
    }
    document.querySelectorAll('.credential-abbr').forEach(function (abbr) {
        abbr.dataset.expansion = abbr.getAttribute('title');
        abbr.setAttribute('aria-label', abbr.textContent + ': ' + abbr.dataset.expansion);
        abbr.removeAttribute('title'); // Avoid a second native tooltip when enhanced.
        abbr.addEventListener('mouseenter', function () { showCredential(abbr); });
        abbr.addEventListener('mouseleave', scheduleCredentialHide);
        abbr.addEventListener('focus', function () { showCredential(abbr); });
        abbr.addEventListener('blur', hideCredential);
        abbr.addEventListener('click', function (event) {
            event.preventDefault(); // Tapping a suffix explains it without following the wordmark link.
            showCredential(abbr);
        });
        abbr.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                showCredential(abbr);
            }
        });
    });
    credentialTip.addEventListener('mouseenter', function () { clearTimeout(credentialTimer); });
    credentialTip.addEventListener('mouseleave', scheduleCredentialHide);
    document.addEventListener('keydown', function (event) { if (event.key === 'Escape') hideCredential(); });
    document.addEventListener('pointerdown', function (event) {
        if (!event.target.closest('.credential-abbr, .credential-tooltip')) hideCredential();
    });
    window.addEventListener('resize', hideCredential);
    window.addEventListener('scroll', hideCredential, { passive: true });
    // Keep each section's photographs in its own full-size gallery.
    if (window.jQuery && window.jQuery.fn.magnificPopup) {
        window.jQuery('.restoration-photo-link').magnificPopup({
            type: 'image',
            gallery: { enabled: true },
            image: { titleSrc: function (item) { return item.el.find('img').attr('alt'); } }
        });
        window.jQuery('.service-photo-link').magnificPopup({
            type: 'image',
            gallery: { enabled: true },
            image: { titleSrc: function (item) { return item.el.find('img').attr('alt'); } }
        });
        window.jQuery('.gerfalcon-photo-link').magnificPopup({
            type: 'image',
            gallery: { enabled: true },
            image: { titleSrc: function (item) { return item.el.find('img').attr('alt'); } }
        });
        window.jQuery('.publication-photo-link').magnificPopup({
            type: 'image',
            gallery: { enabled: true },
            image: { titleSrc: function (item) { return item.el.find('img').attr('alt'); } }
        });
        window.jQuery('.kayaking-photo-link').magnificPopup({
            type: 'image',
            gallery: { enabled: true },
            image: { titleSrc: function (item) { return item.el.find('img').attr('alt'); } }
        });
    }
    // Keep the gallery controls accessible as the existing Isotope filter changes.
    document.querySelectorAll('.portfolio-menu button').forEach(function (button) {
        button.setAttribute('type', 'button');
        button.setAttribute('aria-pressed', String(button.classList.contains('active')));
        button.addEventListener('click', function () {
            document.querySelectorAll('.portfolio-menu button').forEach(function (other) {
                other.setAttribute('aria-pressed', String(other === button));
            });
        });
    });
}());
