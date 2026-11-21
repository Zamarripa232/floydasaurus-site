# floydasaur.us

Personal IT portfolio, digital resume, and infrastructure sandbox built with React and Vita, hosted on a hardened 512MB DigitalOcean droplet.

## Project Goals
* I aim to keep the codebase minimal, readable, and maintainable by a single developer without heavy framework bloat.
* The project should serve as a practical example of administration skills by running a fast, secure web stack on minimal hardware.

## Tech Stack & Infrastructure
* **Frontend:** React + Vite with plain CSS (compiled locally and deployed as static assets.
* **Backend:** Lightweight Node.js / Express API managed by system with memory limits.
* **Web Server:** Nginx reverse proxy with Let's Encrypt SSL and hardened HTTP security headers.
* **OS & Security:** Ubuntu 26.04 LTS, UFW firewall, Fail2ban, unattended security upgrades, SSH key authentication only, and a 1GB swap file.

## Local Development
```bash
npm install
npm run dev