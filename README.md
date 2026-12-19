# Workout app

A mobile workout log for regular training and travel. The app runs entirely in the browser. There is no account, server database, or automatic sync.

## Start

Open the app, use **Settings → Import data** to bring an existing workout backup into the app, or set a start date to begin a new log. Use **Today → Regular** for the usual training rotation.

## Travel

1. On **Today**, select **Travel**. The choice stays active until you switch back. The bottom mobility shortcut follows the selected mode.
2. Choose **Quick full body** for a four-lift session, any of the four upper/lower sessions, either full-body A or B, or **Build your own**. Travel copies use the same movements without changing your regular training order.
3. Select **Open workout**. Expand an exercise and choose **Swap exercise** to see backups and their equipment. You can restore the original. A backup can involve a different movement or lighter resistance. Choose a comfortable weight independently. Use **Skip** when there is no suitable option.
4. Use **Add exercise** for any extra lifts. Start the session to save your choices. You can continue making changes during a workout. Once you have logged a set, its exercise stays attached to that set. Add another movement if you need to switch. The session summary shows what you did and which exercises you replaced.
5. Select **Open mobility** for the standing and seated routine. Check individual moves, use the quick logging buttons, or run a two- or six-minute timer. Keep the screen open. Switching screens ends the timer. Only moves you explicitly log are saved.
6. The dashboard counts two strength sessions and four days with all six moves as the trip goals. Quick days appear separately. The optional **Daily 10 and foot reset** checklists also have separate travel records. Use **Since** to change the start date for another trip. Previous records stay in History.
7. Choose **Regular** to return. Regular and travel workouts can each have an unfinished log. Travel sets, pain checks and mobility days stay separate from regular progression, previous weights and Daily 10. Cardio and video links are shared across both modes.

The one-arm shoulder press shows one knee supported on a padded bench. The existing exercise identifier keeps earlier press history and pinned video links connected. The mat version has its own entry in the travel library.

## Moving a log to a different address

1. Export the latest JSON backup in the original app. Keep it in a private location, outside the repository.
2. Open the new site while online. If you use an iPhone Home Screen icon, add the new app to the Home Screen and launch it from that icon before importing.
3. Open **Settings → Import data** in the new app. Check the record counts before confirming. An import replaces all local records in that copy, including both drafts. It does not merge logs.
4. Check the next workout, recent sets and History. Wait for **Ready offline** in Settings. Reopen with the network disabled to test. External video demos need internet access.
5. Keep the original app and backup during the transition. Use a single copy for new logs. Export a new backup regularly and before clearing browsing data.

This version reads version 1 and 2 backups and writes version 3 backups with both modes and custom exercise lists. Earlier versions cannot read version 3. Existing version 1 and 2 records at the same address are left intact when the app upgrades.

## Hosting and privacy

Serve the files from the root of a GitHub Pages publishing branch. Select **Settings → Pages → Deploy from a branch**, choose the branch and **/(root)**, and save. All app paths are relative, so a project subdirectory works. There is no build step.

Keep personal exports, notes and data out of the repository. The published plan is public. In a browser, local storage belongs to the origin. Projects at different paths on the same hostname can access the same local storage. Use a separate hostname for isolation from other sites.

## Development

Run `python3 -m http.server 8000` in this directory and visit `http://localhost:8000/`. Run `node tests/rotation.cjs` to check the two logs and backup format using synthetic data.

For future releases, update the release identifier and file list in `sw.js` when changing app assets. Close older tabs and reopen online to activate an updated service worker. The cache only covers the app files in this folder.
