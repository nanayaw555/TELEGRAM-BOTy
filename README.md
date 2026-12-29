# NODE // Device Console

A responsive, local-only device inventory dashboard starter built with Node.js and Express.

## Requirements
- Node.js 18 or newer
- npm

## Run in Termux
```bash
pkg update
pkg install nodejs-lts
cd node-rat-dashboard
npm install
npm start
```
Open `http://127.0.0.1:3000` in your browser.

## Files
- `server.js` — local static web server and health endpoint
- `public/index.html` — dashboard structure
- `public/style.css` — responsive dark/ice-blue styling
- `public/app.js` — sample device inventory and activity rendering

## Scope
This project is a dashboard mock-up with sample records. It does not include a remote agent, command execution, keylogging, credential collection, persistence, file extraction, or covert access. The server binds to `127.0.0.1` so it is only reachable from the local device by default.

## Health endpoint
`GET /api/health` returns a small JSON status response.
