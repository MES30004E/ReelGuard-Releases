# ReelGuard 1.3.1

Minimum iOS: 17.0
Release date: 2026-12-03

SideStore and the installation page now use the same ReelGuard IPA. If you have an earlier build, update directly in SideStore or install the IPA over your existing app using the same Apple Account and signing identifiers. This keeps your settings and viewer data.

Open the built-in viewer to filter Instagram immediately. For regular Safari tabs, enable the included ReelGuard extension in Safari Settings, allow access to Instagram and use the extension popup to check the current tab. Both methods come with the native app.

For a Safari fallback that runs independently of native signing, choose the free App Store edition of Userscripts. Advanced setup also offers an experimental Orion ZIP for manual testing. Orion file installation, filtering and retention across relaunch await verification on an iPhone.

- Reels only keeps the ordinary feed, profiles and inbox. Recommended also hides identifiable recommendations. Advanced offers separate switches for feeds, Stories, search suggestions and media.
- Turning protection off or pausing restores hidden content. Settings and profiles stay on the device. The viewer and browser installations have independent settings.
- In the native app, the viewer allows Instagram to load its embedded verification panel and offers recovery if the provider returns an error. Reload shows progress and requests a fresh copy. If a sign-in form needs a fresh start, choose **Open Instagram sign-in**.
- On iPhone and iPad, **Protection → Content rules → Easy** hides the advanced controls and preserves your filter choices.
- In Settings, Installation & recovery provides the Safari setup steps, offline export of the release userscript, and local settings transfer. A transfer asks you to review the supported choices. Each browser keeps its own Instagram sign-in.
- Software Update checks for compatible releases while ReelGuard is open. SideStore shows the actual time remaining on personal signing.

## Keep this Safari recovery guide

1. Open the free App Store edition of Userscripts once and note its scripts folder. In Settings → Apps → Safari → Extensions, enable Userscripts for your Safari profile. On iOS 17, open Safari directly in Settings. If you also installed native ReelGuard, turn off its bundled extension in the same profile. The native viewer works independently. [Get Userscripts](https://apps.apple.com/au/app/userscripts/id1463298887)
2. Open the installation site's script in Safari, then open Userscripts in Safari’s Page Menu and confirm installation. Alternatively, save **ReelGuard.user.js** from the native app or download that file alongside these notes. Use Files to put it in the manager’s chosen folder. Open the Userscripts popup, let it finish loading, and reload Instagram.
3. Open Instagram in a regular Safari tab and grant Userscripts access to Instagram. Tap the jade shield, choose **Reels only**, then check a Reel and an ordinary post. A Safari Favorite gives you a way back if the native app expires. [Open Instagram](https://www.instagram.com/)
4. If the native app stops opening, use that Safari tab manually. The App Store manager must remain installed and authorised. A personally signed copy of Userscripts also needs renewal. To recover the native app, use SideStore → My Apps on Wi-Fi with LocalDevVPN. If SideStore has expired, reinstall it in place through its official guide using the same Apple Account. [SideStore installation](https://docs.sidestore.io/docs/installation/install)

Updates replace the script under the same filename after your confirmation. Export your settings before replacement. The native viewer and Safari keep independent sessions. The physical App Store, signed-in Instagram, and seven-day expiry checks remain pending for this candidate.
