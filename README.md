# PoE 2 Map Tracker

Local browser tracker for Path of Exile 2 map runs.

The app reads `Client.txt`, detects area changes, groups runs by location, counts repeated runs, tracks map duration, and updates while the game keeps writing to the log.

## Path of Exile 2 1.0

The [PoE2DB endgame catalog](https://poe2db.tw/us/Waystones) was checked on 2026-12-20. Conquerors encounters have a separate counter and filter. The tracker uses area IDs from Client.txt to distinguish layouts and falls back to names for older logs.

New installations start on 2026-12-11. The old default of 2026-05-29 moves to release day once. Other saved dates are preserved. The background screenshot shows sample runs and disappears when a log is loaded. If automatic log access is unavailable after the update, reopen Client.txt and click `Refresh` to recover previously hidden encounters.

## How to use

1. Open index.html in Chrome and choose the start date.
2. Click `Open Client.txt`.
3. Select the game's `Client.txt` log file.
4. Wait for the full scan to finish.
5. Keep the page open while playing to update runs in realtime.

The tracker stores parsed data in your browser, so reopening the page does not require starting from scratch unless you click `Clear`.

## Log file location

The file is named:

```text
Client.txt
```

Common standalone install path:

```text
C:\Program Files\Grinding Gear Games\Path of Exile 2\logs\Client.txt
```

or, on some systems:

```text
C:\Program Files (x86)\Grinding Gear Games\Path of Exile 2\logs\Client.txt
```

Common Steam install path:

```text
C:\Program Files (x86)\Steam\steamapps\common\Path of Exile 2\logs\Client.txt
```

If Steam is installed on another drive or library folder, open that Steam library and look for:

```text
steamapps\common\Path of Exile 2\logs\Client.txt
```

## Notes

- Works locally in Chrome.
- The app only reads the selected log file.
- Map completion time is calculated from entering an area until the next area transition.
- Location metadata is stored locally in `locations.js`.

Run `node test.js` to verify area IDs, log parsing, counters and filtering.
