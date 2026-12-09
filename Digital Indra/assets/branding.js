(() => {
    const dialog = document.querySelector('.lightbox');
    if (!dialog || typeof dialog.showModal !== 'function') return;
    const image = dialog.querySelector('.lightbox-image');
    const caption = dialog.querySelector('#lightbox-caption');
    const original = dialog.querySelector('.lightbox-original');
    let trigger;
    document.querySelectorAll('[data-lightbox]').forEach(link => {
        link.addEventListener('click', event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
            event.preventDefault();
            trigger = link;
            image.src = link.href;
            image.alt = link.querySelector('img')?.alt || link.dataset.caption;
            caption.textContent = link.dataset.caption;
            original.href = link.href;
            dialog.showModal();
            document.body.classList.add('modal-open');
        });
    });
    dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
        document.body.classList.remove('modal-open');
        image.removeAttribute('src');
        trigger?.focus();
    });
})();

// Interactive sample engagement in the Instagram concepts.
(() => {
    const formatter = new Intl.NumberFormat('en-US');
    document.querySelectorAll('.post-like').forEach(button => {
        const count = button.closest('.instagram-post').querySelector('[data-like-count]');
        const baseline = Number(button.dataset.likes);
        button.addEventListener('click', () => {
            const liked = button.getAttribute('aria-pressed') !== 'true';
            button.setAttribute('aria-pressed', String(liked));
            button.setAttribute('aria-label', liked ? 'Unlike this post concept' : 'Like this post concept');
            count.textContent = formatter.format(baseline + (liked ? 1 : 0));
        });
    });
})();
