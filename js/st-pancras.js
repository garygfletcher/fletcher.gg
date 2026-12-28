(function () {
    'use strict';

    const list = document.getElementById('chapter-list');
    // A short article has no contents list or timeline
    if (list) contents();

    function contents() {
    const heading = document.querySelector('.chapters h2');
    const label = heading.textContent;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.setAttribute('aria-controls', list.id);
    toggle.textContent = label;

    function setExpanded(expanded) {
        list.hidden = !expanded;
        toggle.setAttribute('aria-expanded', String(expanded));
    }

    const compact = window.matchMedia('(max-width: 800px)');
    function arrangeContents() {
        if (compact.matches) heading.replaceChildren(toggle);
        else heading.textContent = label;
        setExpanded(!compact.matches);
    }
    toggle.addEventListener('click', () => setExpanded(list.hidden));
    list.addEventListener('click', event => {
        if (compact.matches && event.target.closest('a')) setExpanded(false);
    });
    compact.addEventListener('change', arrangeContents);
    arrangeContents();

    const links = Array.from(list.querySelectorAll('a'));
    const sections = links.map(link => document.querySelector(link.hash));
    const timeline = document.getElementById('timeline');
    const yearNav = timeline.querySelector('.timeline-jump');
    const years = Array.from(yearNav.querySelectorAll('a'));
    const starts = years.map(link => document.querySelector(link.hash));
    let activeYear;
    function updateYear() {
        const marker = yearNav.getBoundingClientRect().bottom + 42;
        let index = 0;
        while (index + 1 < starts.length && starts[index + 1].getBoundingClientRect().top <= marker) index++;
        if (years[index] === activeYear) return;
        if (activeYear) activeYear.removeAttribute('aria-current');
        activeYear = years[index];
        activeYear.setAttribute('aria-current', 'location');
    }
    let current;
    function updateChapter() {
        const marker = Math.max(175, window.innerHeight * 0.3);
        let index = 0;
        while (index + 1 < sections.length && sections[index + 1].getBoundingClientRect().top <= marker) index++;
        if (sections[index] === timeline) updateYear();
        if (links[index] === current) return;
        if (current) current.removeAttribute('aria-current');
        current = links[index];
        current.setAttribute('aria-current', 'location');
        if (!compact.matches) {
            const nav = list.parentElement;
            const top = current.offsetTop;
            const bottom = top + current.offsetHeight;
            if (top < nav.scrollTop) nav.scrollTop = index === 0 ? 0 : top;
            if (bottom > nav.scrollTop + nav.clientHeight) nav.scrollTop = bottom - nav.clientHeight;
        }
    }
    window.addEventListener('scroll', updateChapter, { passive: true });
    window.addEventListener('resize', updateChapter);
    updateChapter();
    }

    if (window.jQuery && window.jQuery.fn.magnificPopup) {
        window.jQuery('.story-photo').magnificPopup({
            type: 'image',
            gallery: { enabled: true },
            image: {
                titleSrc(item) {
                    const title = document.createElement('span');
                    const link = document.createElement('a');
                    link.href = item.src;
                    link.target = '_blank';
                    link.rel = 'noopener';
                    link.className = 'mfp-prevent-close';
                    link.textContent = 'View full size';
                    title.append(item.el.find('img').attr('alt'), ' · ', link);
                    return title.innerHTML;
                }
            }
        });
    }
}());
