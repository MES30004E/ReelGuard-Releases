# ReelGuard 1.4.0

Minimum iOS: 17.0
Release date: 2026-12-08

This preview targets the shared-Reel problem reported in 1.3.1. On a physical iPhone the owner confirmed SideStore source installation, launch, Instagram sign-in, navigation, basic filtering, bundled Safari filtering and manual signing renewal in 1.3.1. A shared Reel in a message could still open and lead into more Reels. Signed-in acceptance of the 1.4.0 changes is pending.

Use **Browsers** for the viewer, bundled Safari extension and optional independent Safari setup. Open Instagram in a regular Safari tab and choose the extension in the Page Menu to check whether rules applied there. Each method keeps its own configuration and sign-in.

Preview users can subscribe to the permanent preview source from the installation page. Keep the existing app installed under the same Apple Account when updating. After confirming that the new source lists ReelGuard, an old version-specific source can be removed. The permanent stable source carries qualified releases.

Manual signing renewal and software installation are separate. SideStore’s My Apps screen shows expiry. Optional periodic reminders prompt you to check. Test SideStore’s Shortcuts refresh on the device before scheduling it.

## Keep this Safari recovery guide

1. Open the free App Store edition of Userscripts once and note its scripts folder. In Settings → Apps → Safari → Extensions, enable Userscripts for your Safari profile. On iOS 17, open Safari directly in Settings. If you also installed native ReelGuard, turn off its bundled extension in the same profile. The native viewer works independently. [Get Userscripts](https://apps.apple.com/au/app/userscripts/id1463298887)
2. Open the installation site's script in Safari, then open Userscripts in Safari’s Page Menu and confirm installation. Alternatively, save **ReelGuard.user.js** from the native app or download that file alongside these notes. Use Files to put it in the manager’s chosen folder. Open the Userscripts popup, let it finish loading, and reload Instagram.
3. Open Instagram in a regular Safari tab and grant Userscripts access to Instagram. Tap the jade shield, choose **Reels only**, then check a Reel and an ordinary post. A Safari Favorite gives you a way back if the native app expires. [Open Instagram](https://www.instagram.com/)
4. If the native app stops opening, use that Safari tab manually. The App Store manager must remain installed and authorised. A personally signed copy of Userscripts also needs renewal. To recover the native app, use SideStore → My Apps on Wi-Fi with LocalDevVPN. If SideStore has expired, reinstall it in place through its official guide using the same Apple Account. [SideStore installation](https://docs.sidestore.io/docs/installation/install)

Updates replace the script under the same filename after your confirmation. Export your settings before replacement. The native viewer and Safari keep independent sessions. Independent App Store Userscripts and recovery after genuine signing expiry still need physical testing.
