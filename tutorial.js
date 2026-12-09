(async () => {
    'use strict';
    const {contentBase: base, repository} = document.documentElement.dataset;
    const video = document.getElementById('tutorial-video');
    const status = document.getElementById('tutorial-status');
    const description = document.getElementById('tutorial-description');
    const external = document.getElementById('tutorial-external');
    const manage = document.getElementById('tutorial-manage');
    const options = {
        credentials: 'omit', redirect: 'error', cache: 'no-cache',
        signal: AbortSignal.timeout(7000)
    };

    if (repository) manage.hidden = false;
    if (location.protocol === 'file:') return;

    async function readText(filename) {
        const response = await fetch(base + 'tutorial-content/' + filename, options);
        if (!response.ok || !response.headers.get('Content-Type')?.startsWith('text/plain')) return '';
        return (await response.text()).trim().slice(0, 4000);
    }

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
            description.textContent = await readText('description.txt');
            description.hidden = !description.textContent;
        })(),
        (async () => {
            const shared = new URL(await readText('external-url.txt'));
            if (shared.protocol !== 'https:' || shared.username || shared.password || shared.port) return;
            const id = shared.hostname === 'youtu.be'
                ? shared.pathname.slice(1)
                : shared.hostname === 'www.youtube.com' && shared.pathname === '/watch'
                    ? shared.searchParams.get('v')
                    : '';
            if (!id || !/^[\w-]{11}$/.test(id)) return;
            external.querySelector('a').href = 'https://www.youtube.com/watch?v=' + id;
            external.hidden = false;
            status.hidden = true;
            const player = document.getElementById('tutorial-player');
            const placeholder = document.getElementById('tutorial-player-placeholder');
            const play = document.getElementById('tutorial-play');
            player.hidden = false;
            play.addEventListener('click', () => {
                const frame = document.createElement('iframe');
                frame.title = 'ReelGuard installation tutorial on YouTube';
                frame.referrerPolicy = 'strict-origin-when-cross-origin';
                frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
                frame.allowFullscreen = true;
                frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1';
                placeholder.replaceWith(frame);
                frame.focus();
            }, {once: true});
        })()
    ]);
})();
