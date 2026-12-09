(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const progress = document.querySelector('.jx-reading-progress > span');
    let ticking = false;
    const updateProgress = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = `${max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0}%`;
        ticking = false;
    };
    window.addEventListener('scroll', () => {
        if (!ticking) { requestAnimationFrame(updateProgress); ticking = true; }
    }, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();

    const links = [...document.querySelectorAll('.jx-chapter-nav a')];
    if ('IntersectionObserver' in window) {
        const chapterObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                links.forEach(link => {
                    if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
                    else link.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
        links.forEach(link => { const section = document.getElementById(link.hash.slice(1)); if (section) chapterObserver.observe(section); });
    }

    document.querySelectorAll('[data-jx-comparison]').forEach(frame => {
        const block = frame.closest('.jx-comparison-block');
        const controls = block.querySelector('.jx-compare-control');
        const range = controls.querySelector('input');
        const before = frame.querySelector('.jx-compare-before');
        const divider = frame.querySelector('.jx-compare-divider');
        const beforeLabel = frame.querySelector('.jx-compare-label-before');
        const afterLabel = frame.querySelector('.jx-compare-label-after');
        const update = () => {
            const value = Number(range.value);
            before.style.clipPath = `inset(0 ${100 - value}% 0 0)`;
            divider.style.left = `${value}%`;
            beforeLabel.hidden = value === 0;
            afterLabel.hidden = value === 100;
            range.setAttribute('aria-valuetext', `${value}% original, ${100 - value}% redesign`);
        };
        controls.hidden = false;
        range.addEventListener('input', update);
        update();
    });

    const demo = document.querySelector('.jx-demo');
    const tabs = [...demo.querySelectorAll('[data-jx-step]')];
    const panels = [...demo.querySelectorAll('[role="tabpanel"]')];
    const showStep = (step, focusPanel = false) => {
        tabs.forEach(tab => {
            const active = tab.dataset.jxStep === step;
            tab.setAttribute('aria-selected', String(active));
            tab.tabIndex = active ? 0 : -1;
        });
        panels.forEach(panel => { panel.hidden = panel.id !== `jx-panel-${step}`; });
        if (focusPanel) document.getElementById(`jx-panel-${step}`).focus({ preventScroll: true });
    };
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => showStep(tab.dataset.jxStep));
        tab.addEventListener('keydown', event => {
            let next;
            if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
            if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
            if (event.key === 'Home') next = 0;
            if (event.key === 'End') next = tabs.length - 1;
            if (next === undefined) return;
            event.preventDefault();
            showStep(tabs[next].dataset.jxStep);
            tabs[next].focus();
        });
    });
    demo.querySelectorAll('[data-jx-next]').forEach(button => button.addEventListener('click', () => showStep(button.dataset.jxNext, true)));
    const form = document.getElementById('jx-practice-form');
    const feedback = demo.querySelector('.jx-question-feedback');
    const feedbackNext = demo.querySelector('[data-jx-feedback-next]');
    const reviewTitle = demo.querySelector('[data-jx-review-title]');
    const reviewDescription = demo.querySelector('[data-jx-review-description]');
    const messages = {
        dropdown: ['That fits the task.', 'A multi-select dropdown lets the learner choose several topics while keeping a long list compact. Radio buttons allow a single choice; a range slider represents a value or range.'],
        slider: ['A useful distinction to notice.', 'A range slider is suited to choosing a numeric value or range. For several topics from a long list, try a multi-select dropdown.'],
        radio: ['Think about how many choices are needed.', 'Radio buttons support one choice from a group. This task needs several topics, so a multi-select dropdown is a better fit.']
    };
    form.addEventListener('submit', event => {
        event.preventDefault();
        const answer = form.querySelector('input[name="jx-answer"]:checked');
        if (!answer || !messages[answer.value]) return;
        const correct = answer.value === 'dropdown';
        const [title, explanation] = messages[answer.value];
        feedback.replaceChildren();
        const heading = document.createElement('strong');
        heading.textContent = title;
        const text = document.createElement('p');
        text.textContent = explanation;
        feedback.append(heading, text);
        feedback.classList.toggle('is-correct', correct);
        feedback.hidden = false;
        feedbackNext.hidden = false;
        reviewTitle.textContent = correct ? 'You have a useful pattern to take forward.' : 'A mistake can become the next learning step.';
        reviewDescription.textContent = explanation;
        feedback.focus();
    });
    demo.querySelector('[data-jx-retry]').addEventListener('click', () => {
        form.reset();
        feedback.hidden = true;
        feedbackNext.hidden = true;
        reviewTitle.textContent = 'Feedback should lead somewhere.';
        reviewDescription.textContent = 'Try the sample question to see how the explanation can guide a learner\'s next step.';
        showStep('practice', true);
    });

    const mobileGallery = document.querySelector('.jx-mobile-gallery');
    document.querySelectorAll('[data-jx-scroll]').forEach(button => button.addEventListener('click', () => {
        mobileGallery.scrollBy({ left: Number(button.dataset.jxScroll) * (mobileGallery.querySelector('.jx-mobile-item').getBoundingClientRect().width + 23), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    }));

    const videos = [...document.querySelectorAll('[data-jx-motion]')];
    const loadVideo = video => {
        if (video.dataset.loaded) return;
        video.querySelectorAll('source[data-jx-src]').forEach(source => { source.src = source.dataset.jxSrc; });
        video.dataset.loaded = 'true';
        video.load();
    };
    const playVideo = video => {
        if (reducedMotion.matches) return;
        loadVideo(video);
        video.play().catch(() => {});
    };
    if ('IntersectionObserver' in window) {
        const videoObserver = new IntersectionObserver(entries => entries.forEach(entry => {
            if (entry.isIntersecting) playVideo(entry.target);
            else entry.target.pause();
        }), { threshold: .15 });
        videos.forEach(video => videoObserver.observe(video));
    } else videos.forEach(playVideo);
    reducedMotion.addEventListener('change', () => {
        if (reducedMotion.matches) videos.forEach(video => video.pause());
        else videos.forEach(video => { const rect = video.getBoundingClientRect(); if (rect.bottom > 0 && rect.top < window.innerHeight) playVideo(video); });
    });

    const dialog = document.querySelector('.jx-lightbox');
    if (!dialog || typeof dialog.showModal !== 'function') return;
    const image = dialog.querySelector('img');
    const title = dialog.querySelector('#jx-lightbox-title');
    const original = dialog.querySelector('.jx-lightbox-original');
    let trigger;
    document.querySelectorAll('[data-jx-image]').forEach(link => link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        trigger = link;
        const alt = link.querySelector('img')?.alt || link.textContent.trim();
        image.alt = alt;
        image.src = link.href;
        title.textContent = alt;
        original.href = link.href;
        dialog.showModal();
        document.body.classList.add('jx-preview-open');
    }));
    dialog.querySelector('[data-jx-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
        image.removeAttribute('src');
        document.body.classList.remove('jx-preview-open');
        trigger?.focus();
    });
})();
