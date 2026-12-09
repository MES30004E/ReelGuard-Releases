# ReelGuard 1.4.1

Minimum iOS: 17.0
Release date: 2026-12-09

This preview improves how ReelGuard handles shared Reels and reports viewer protection. The shared filter engine handles identifiable inline Reel players and restores ordinary messages when a Reel dialog closes or hides. One-Reel playback and history transitions still need signed-in checks in the iPhone viewer and bundled Safari extension.

Open **Browsers** to check the viewer, set up the bundled Safari extension or continue the optional Userscripts setup. In Safari, grant Instagram access in the intended profile and check ReelGuard in the Page Menu. Safari and the viewer keep their own sign-in and settings.

Use the permanent preview source for newer previews. Keep ReelGuard installed and use your existing Apple Account in SideStore to retain its settings and viewer session. Confirm that the new source lists ReelGuard before removing an older version-specific subscription.

**Software Update → Set up automatic refresh** links to signed Shortcut downloads, iCloud imports and a manual test. Test both signing counters before relying on a scheduled automation. Signing renewal keeps the current build. SideStore handles software installation separately.

## Keep this Safari recovery guide

1. Open the free App Store edition of Userscripts once and note its scripts folder. In Settings → Apps → Safari → Extensions, enable Userscripts for your Safari profile. On iOS 17, open Safari directly in Settings. If you also installed native ReelGuard, turn off its bundled extension in the same profile. The native viewer works independently. [Get Userscripts](https://apps.apple.com/au/app/userscripts/id1463298887)
2. Open the installation site's script in Safari, then open Userscripts in Safari’s Page Menu and confirm installation. Alternatively, save **ReelGuard.user.js** from the native app or download that file alongside these notes. Use Files to put it in the manager’s chosen folder. Open the Userscripts popup, let it finish loading, and reload Instagram.
3. Open Instagram in a regular Safari tab and grant Userscripts access to Instagram. Tap the jade shield, choose **Reels only**, then check a Reel and an ordinary post. A Safari Favorite gives you a way back if the native app expires. [Open Instagram](https://www.instagram.com/)
4. If the native app stops opening, use that Safari tab manually. The App Store manager must remain installed and authorised. A personally signed copy of Userscripts also needs renewal. To recover the native app, use SideStore → My Apps on Wi-Fi with LocalDevVPN. If SideStore has expired, reinstall it in place through its official guide using the same Apple Account. [SideStore installation](https://docs.sidestore.io/docs/installation/install)

Updates replace the script under the same filename after your confirmation. Export your settings before replacement. The native viewer and Safari keep independent sessions. Independent App Store Userscripts and recovery after genuine signing expiry still need physical testing.
