# Thabat live demo

**Open it: https://jake750.github.io/thabat-demo/**

[Thabat](https://github.com/jake750/Thabat) is a day planner built around the five prayer times. This page runs the app in the browser with sample data. There is nothing to download and no account.

- English by default, Arabic if the browser is in Arabic. Add `?lang=en` or `?lang=ar` to choose.
- What you change stays in your browser. The ↺ button brings the sample data back.
- The video library and desktop features need the installed app: [latest release](https://github.com/jake750/Thabat/releases/latest).

## Rebuild

`python tools/build_demo.py "<path to the Thabat repo>"` takes the built app, adds the sample data from `tools/` and writes `docs/`.

Created by jake750_. See `LICENSE.txt`.
