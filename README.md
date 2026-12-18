# saimaster47.github.io
Interactive 3D software engineering; cryptography portfolio built with Three.js, featuring live client-side sandboxes (Shamir's Secret Sharing, AST Parser, AI Sudoku Solver, Netrunner Packet Stream) and automated GitHub repository syncing via GitHub Actions.


# Sylvester Junior Reyes — 3D Interactive Engineering Portfolio

Live interactive portfolio showcasing software engineering, cryptography, systems programming, and AI projects. Built as a zero-dependency single-page application powered by **Three.js (r187)** and automatically synced with GitHub via **GitHub Actions**.

## Features

- **Interactive 3D Cryptographic Enclave:** WebGL scene built with Three.js featuring a wireframe icosahedral core, 6 orbiting raycast-clickable project nodes, drag-to-orbit camera controls, and live HUD tooltips.
- **Flagship Project Architectures:** Deep-dive modal writeups for:
  - **KeyChain** (Cross-platform passwordless auth & hardware-backed key management)
  - **Probabilistic Proof of Provenance (PPOP)** (Kalman filtering & blockchain supply chain verification)
  - **Project Aegis (Netrunner)** (Raw-socket packet monitoring & SQLite event logging)
  - **File Manager Program** (Rust, TypeScript, and CSS)
  - **Recursive Descent Parser & Lexical Analyzer** (C compiler design)
  - **Constraint Satisfaction & Fractal Sudoku Solver** (AI backtracking & MRV heuristics)
- **Live Client-Side Engineering Sandboxes:**
  - *Shamir's Secret Sharing* over $GF(257)$ with Lagrange interpolation recovery
  - *Recursive Descent AST Visualizer* with live tokenization and error diagnostics
  - *AI MRV Sudoku Solver* with backtracking metrics and timing
  - *Project Aegis* simulated `AF_PACKET` stream and SQLite anomaly alerts
- **Automated GitHub Sync:** Daily GitHub Actions workflow fetches public repositories via the GitHub REST API into `repos.json` and redeploys automatically to GitHub Pages.

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+), Three.js r187
- **CI/CD & Hosting:** GitHub Actions, GitHub Pages (`saimaster47.github.io`)

## Auto-Sync Architecture

This repository uses `.github/workflows/sync-and-deploy.yml` to:
1. Query `https://api.github.com/users/saimaster47/repos` on every push to `main`, daily at `06:00 UTC`, or on manual dispatch.
2. Filter out forks/archived repos and write active public repo metadata to `repos.json`.
3. Build and deploy the updated site to GitHub Pages.

## Contact

- **Email:** sjreyes47@yahoo.com
- **GitHub:** [@saimaster47](https://github.com/saimaster47)