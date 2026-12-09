(async () => {
    'use strict';
    const {channel, version, build, minimumIos, repository} = document.documentElement.dataset;
    const preview = channel === 'preview' || channel === 'pending';
    const packagePath = channel === 'pending' ? './preview/' + version + '/' : './';
    const element = id => document.getElementById(id);
    const status = element('release-status');
    const retry = element('retry-metadata');
    const ipaName = element('native-download').download;
    const semver = /^(?:0|[1-9]\d{0,5})(?:\.(?:0|[1-9]\d{0,5})){2}$/;
    const validRepo = typeof repository === 'string'
        && /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?\/[a-z\d][a-z\d._-]{0,99}$/i.test(repository)
        && !repository.split('/')[0].includes('--') && !repository.toLowerCase().endsWith('.git');
    function showLink(id, href) {
        const link = element(id);
        link.href = href;
        if (!link.hasAttribute('download') && !href.startsWith('#') && !/^(?!https?:)[a-z][a-z0-9+.-]*:/i.test(href)) {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
        }
        link.hidden = false;
    }
    function message(text) {
        status.textContent = text;
        status.hidden = false;
    }
    function showDownloads() {
        showLink('native-download', packagePath + ipaName);
        showLink('script-download', packagePath + 'ReelGuard.user.js');
        showLink('orion-download', packagePath + 'ReelGuard-Orion.zip');
        showLink('release-notes', packagePath + 'RELEASE-NOTES.md');
        showLink('checksums', packagePath + 'SHA256SUMS.txt');
    }
    async function readMetadata(path) {
        const response = await fetch(path, {
            credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error',
            cache: 'no-cache', signal: AbortSignal.timeout(7000)
        });
        if (!response.ok) throw new Error('Metadata unavailable');
        return response.json();
    }
    async function enableSource(release) {
        const [owner, repo] = repository.split('/');
        const host = owner.toLowerCase() + '.github.io';
        const root = 'https://' + host + (host === repo.toLowerCase() ? '/' : '/' + repo + '/');
        const source = root + (preview ? 'preview/' : '') + 'source.json';
        const sourcePath = preview ? (channel === 'pending' ? './preview/' : '../') + 'source.json' : './source.json';
        const catalog = await readMetadata(sourcePath);
        const app = catalog?.apps?.[0];
        const latest = app?.versions?.[0];
        const ipa = release.assets[ipaName];
        const download = preview ? new URL('preview/' + version + '/' + ipaName, root).href
            : 'https://github.com/' + repository + '/releases/download/v' + version + '/' + ipaName;
        if (catalog?.sourceURL !== source || catalog.identifier !== 'com.reelguard.source' + (preview ? '.preview' : '') || catalog.apps?.length !== 1 || app?.name !== 'ReelGuard'
            || app.bundleIdentifier !== release.bundleIdentifier
            || !latest || latest.version !== version || latest.buildVersion !== build || latest.minOSVersion !== minimumIos
            || app.downloadURL !== download || latest.size !== ipa.size || latest.sha256 !== ipa.sha256 || latest.downloadURL !== download) {
            throw new Error('Inconsistent SideStore source');
        }
        showLink('add-source', 'sidestore://source?url=' + encodeURIComponent(source));
        showLink('source-fallback', source);
        const field = element('source-url');
        field.value = source;
        element('copy-source').onclick = async () => {
            try {
                await navigator.clipboard.writeText(source);
                element('copy-result').textContent = 'Source URL copied.';
            } catch {
                field.focus();
                field.select();
                element('copy-result').textContent = 'Source address selected. Use Copy in the selection menu.';
            }
        };
        element('source-actions').hidden = false;
    }
    function validAsset(asset) {
        return asset && Number.isSafeInteger(asset.size) && asset.size > 0 && /^[a-f\d]{64}$/i.test(asset.sha256);
    }
    const github = 'https://github.com/' + repository;
    const previewFolder = '/gh-pages/preview/' + version + '/';
    async function check(event) {
        status.hidden = true;
        if (!semver.test(version) || !['local', 'pending', 'preview', 'stable'].includes(channel)) {
            message('Open the generated installation page to get ReelGuard.');
            return;
        }
        if (validRepo && channel !== 'local') {
            const stable = channel === 'stable';
            const guide = stable ? '/releases/tag/v' + version : '/blob' + previewFolder + 'RELEASE-NOTES.md';
            element('github-guide').textContent = (stable ? 'Recovery guide' : 'Preview recovery guide') + ' on GitHub ↗';
            showLink('github-guide', github + guide);
        }
        if (location.protocol === 'file:') {
            if (channel !== 'pending') showDownloads();
            message('Open the hosted page on your phone to check the current release and add the SideStore source.');
            return;
        }
        retry.disabled = true;
        for (const id of ['script-download', 'script-mirror', 'native-download', 'orion-download', 'checksums', 'release-notes']) {
            const link = element(id);
            link.hidden = true;
            link.removeAttribute('href');
        }
        element('source-actions').hidden = true;
        message('Checking release files…');
        try {
            const release = await readMetadata(packagePath + 'version.json');
            if (release?.schemaVersion !== 1 || release.version !== version || release.channel !== (preview ? 'preview' : channel)
                || release.buildVersion !== build || release.minimumIOS !== minimumIos
                || (channel !== 'local' && (!validRepo || release.repository !== repository))) {
                throw new Error('Inconsistent build');
            }
            if (validAsset(release.assets?.['ReelGuard.user.js'])) {
                showLink('script-download', packagePath + 'ReelGuard.user.js');
                if (preview) {
                    showLink('script-mirror', 'https://raw.githubusercontent.com/' + repository + previewFolder + 'ReelGuard.user.js');
                } else if (channel === 'stable') {
                    showLink('script-mirror', github + '/releases/download/v' + version + '/ReelGuard.user.js');
                }
            }
            if (validAsset(release.assets?.['RELEASE-NOTES.md'])) showLink('release-notes', packagePath + 'RELEASE-NOTES.md');
            if (validAsset(release.assets?.['ReelGuard-Orion.zip'])) showLink('orion-download', packagePath + 'ReelGuard-Orion.zip');
            if (!validAsset(release.assets?.[ipaName])) {
                throw new Error('Missing native package');
            }
            showLink('native-download', packagePath + ipaName);
            showLink('checksums', packagePath + 'SHA256SUMS.txt');
            if (channel === 'local') {
                message('Local build. Open the hosted page on your phone to add the SideStore source.');
            } else {
                showLink('history', 'https://github.com/' + repository + '/releases');
                await enableSource(release);
                status.hidden = true;
            }
            if (event) {
                if (channel !== 'local') element('add-source').focus();
                else element('release-status').focus();
            }
            retry.hidden = true;
        } catch {
            if (element('native-download').hidden) {
                message('The release details could not be verified. Check your connection and try again.');
            } else {
                message('The SideStore source is unavailable. Retry, or open “Download the IPA to install with SideStore” below.');
            }
            retry.hidden = false;
        } finally {
            retry.disabled = false;
        }
    }
    retry.addEventListener('click', check);
    await check();
})();
