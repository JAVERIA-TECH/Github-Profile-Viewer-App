# GitHub Profile Viewer

A lightweight React app that looks up any public GitHub profile by username and displays their avatar, bio, follower/following counts, and website link — powered directly by the GitHub REST API.

## Features

* Search any GitHub username and fetch live profile data
* Displays avatar, name, bio, followers, following, and personal website (if set)
* Loading and error states for a smooth user experience
* Responsive, single-page interface with a custom warm color palette
* No backend or API key required — calls GitHub's public REST API directly

## Tech Stack

* **React 19** — UI and component state
* **JavaScript (ES6+)** — application logic
* **Tailwind CSS** (via CDN) — styling
* **GitHub REST API** — `https://api.github.com/users/{username}`
* **Create React App** — build tooling

## Project Structure

```text
github-profile-viewer/
├── public/
│   ├── favicon.ico
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
│
├── src/
│   ├── App.jsx
│   ├── index.js
│   └── setupTests.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### Prerequisites

* Node.js
* npm

### Installation

```bash
git clone https://github.com/JAVERIA-TECH/Github-Profile-Viewer-App.git
cd Github-Profile-Viewer-App
npm install
npm start
```

The app will be available at:

```text
http://localhost:3000
```

## Available Scripts

### `npm start`

Runs the app in development mode.

### `npm test`

Runs the test suite.

### `npm run build`

Creates an optimized production build.

## License

This project is provided as a portfolio/demo application.