# koobo.vision

A transparent, always-on-top Windows desktop productivity suite built with Electron.

## Features
- Monthly habit tracker with daily check-ins and weekly activity chart.
- Income goal jar with editable target and income entries.
- Two task lists with completion tracking and weekly/monthly/yearly summaries.
- Per-widget positioning, resizing, color themes, and opacity controls.
- Persistent local data and optional launch at Windows sign-in.

## Development
Requires Node.js 20+.

```bash
npm install
npm start
```

## Build the Windows installer
```bash
npm run dist
```

The installer is generated in `dist/`. GitHub Actions also builds a Windows installer when code is pushed to `main`.

## Data and privacy
All user data is stored locally in Electron's user data directory. No account or cloud service is required.
