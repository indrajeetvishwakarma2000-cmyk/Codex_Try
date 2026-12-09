(() => {
    const gallery = document.querySelector('.jr-gallery');
    if (!gallery) return;
    const filters = gallery.querySelector('.jr-filters');
    const cards = [...gallery.querySelectorAll('.jr-card')];
    const status = gallery.querySelector('.jr-status');
    const buttons = [...filters.querySelectorAll('[data-jr-filter]')];
    filters.hidden = false;
    buttons.forEach(button => button.addEventListener('click', () => {
        const category = button.dataset.jrFilter;
        let visible = 0;
        cards.forEach(card => {
            card.hidden = category !== 'all' && card.dataset.jrCategory !== category;
            if (!card.hidden) visible++;
        });
        buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        status.textContent = category === 'all'
            ? `Showing all ${visible} animations`
            : `Showing ${visible} ${button.firstChild.textContent.trim().toLowerCase()} animations`;
    }));

    const dialog = gallery.querySelector('.jr-dialog');
    if (!dialog || typeof dialog.showModal !== 'function') return;
    const image = dialog.querySelector('.jr-dialog-image');
    const title = dialog.querySelector('#jr-preview-title');
    const description = dialog.querySelector('.jr-dialog-description');
    const original = dialog.querySelector('.jr-original');
    let trigger;
    gallery.querySelectorAll('[data-jr-open]').forEach(link => link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        trigger = link;
        title.textContent = link.dataset.jrTitle;
        description.textContent = link.dataset.jrDescription;
        image.alt = link.querySelector('img').alt;
        image.src = link.href;
        original.href = link.href;
        dialog.showModal();
        document.body.classList.add('jora-preview-open');
    }));
    dialog.querySelector('.jr-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
        document.body.classList.remove('jora-preview-open');
        image.removeAttribute('src');
        trigger?.focus();
    });
})();
