(async () => {
    'use strict';
    const {contentBase: base, repository} = document.documentElement.dataset;
    const video = document.getElementById('tutorial-video');
    const status = document.getElementById('tutorial-status');
    const description = document.getElementById('tutorial-description');
    const manage = document.getElementById('tutorial-manage');
    const options = {
        credentials: 'omit', redirect: 'error', cache: 'no-cache',
        signal: AbortSignal.timeout(7000)
    };

    if (repository) manage.hidden = false;
    if (location.protocol === 'file:') return;

    const videoURL = base + 'tutorial-content/video.mp4';
    await Promise.allSettled([
        (async () => {
            const response = await fetch(videoURL, {...options, method: 'HEAD'});
            if (!response.ok || !response.headers.get('Content-Type')?.startsWith('video/mp4')) return;
            video.addEventListener('error', () => {
                video.hidden = true;
                status.textContent = 'The video couldn’t play. Try reloading, or open the illustrated guide.';
                status.hidden = false;
            });
            video.src = videoURL;
            video.hidden = false;
            status.hidden = true;
        })(),
        (async () => {
            const response = await fetch(base + 'tutorial-content/description.txt', options);
            if (!response.ok || !response.headers.get('Content-Type')?.startsWith('text/plain')) return;
            description.textContent = (await response.text()).trim().slice(0, 4000);
            description.hidden = !description.textContent;
        })()
    ]);
})();
