# CommBank Security Hub

A small, responsive information-page prototype about everyday financial cybersecurity. It pairs practical account-safety reminders with an interactive checklist. It is a static front-end: it does not connect to CommBank systems or handle customer accounts.

## Run it

No build step or package install is needed. Open `index.html` in a browser. Keep `index.css` and `app.js` in the same folder so the page can load its styles and interactions.

The page uses Google Fonts for its typefaces when an internet connection is available. If those fonts cannot load, it falls back to local sans-serif fonts.

## How it works

- The header links jump to the tips, checklist, and response sections. On narrow screens, the menu opens and closes using the browser's built-in disclosure control.
- Each coloured tip is an expandable HTML disclosure. Select its heading to reveal more detail; no JavaScript is needed for those cards.
- The five checklist items update a completion count, progress bar, and short status message as they are checked.
- Checklist choices are stored in the browser's `localStorage` on the current device. The reset button clears those choices and returns focus to the first checkbox.
- The layout adapts to smaller screens, and the page includes keyboard focus styles, a skip link, and reduced-motion support.

## Files

- `index.html` contains the page content and semantic structure.
- `index.css` contains the visual design, responsive layout, and motion styles.
- `app.js` restores and saves checklist choices, updates progress, handles reset, and closes the mobile navigation after a link is selected.

## Limitations

- This is an informational prototype, not an official CommBank service. It is not connected to a bank account, does not authenticate users, and cannot inspect, monitor, or protect transactions.
- The checklist is a self-guided reminder, not a security assessment. Completing it does not verify that an account or device is secure.
- Checklist data stays in browser storage on that device. It is not synced between devices or sent to a server. Clearing site data or browser storage removes it. In private browsing, storage behaviour depends on the browser and may not persist.
- The page does not provide live alerts, account recovery, reporting tools, or direct support. For account-specific concerns, contact CommBank through a channel you already know is official.
- Security guidance is general and may not cover every situation. It is not financial, legal, or incident-response advice.
- Google Fonts are a third-party network dependency for the intended typefaces; the page remains usable with system fonts if they are unavailable.

## Content and design

The page uses a high-contrast yellow-and-black visual direction, a responsive layout, expandable tips, and a simple progress interaction. The advice focuses on unique passwords, multifactor authentication, suspicious messages, device updates, safer connections, account alerts, and what to do if something looks wrong.
