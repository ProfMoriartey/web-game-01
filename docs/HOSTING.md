# Hosting on a home server

This runs everything online play needs on one machine you own:

| Service | What it does | Port(s) |
| --- | --- | --- |
| `web` (Caddy) | Serves the game and gets an HTTPS certificate automatically | TCP 80, 443 |
| `peerjs` | Matchmaking: introduces the two players (lobby codes) | internal, behind Caddy at `/peerjs` |
| `turn` (coturn) | Relays the game traffic when a router blocks direct connections | UDP+TCP 3478, UDP 49160–49200 |

Once two players are connected, the game traffic goes directly between them whenever possible; the relay is only a fallback. Each player's own machine runs the game, so the server needs very little power (a Raspberry Pi is plenty).

## What you need

- The home server with **Docker** and the **Docker Compose** plugin.
- A **domain name** pointing at your home's public IP. A free [DuckDNS](https://www.duckdns.org) name works and can follow a changing home IP.
- Access to your **router** to forward ports.
- On your own computer: Node 20+ to build the game.

## 1. Forward ports on your router

Forward these to the server's LAN IP (for example `192.168.1.20`):

| Protocol | Port(s) | For |
| --- | --- | --- |
| TCP | 80, 443 | Website and HTTPS certificate |
| UDP and TCP | 3478 | TURN relay |
| UDP | 49160–49200 | TURN relayed traffic |

Give the server a fixed LAN IP (a DHCP reservation in the router) so the forwards keep working.

## 2. Set up the server files

Copy the `deploy/` folder to the server, then on the server:

```bash
cd deploy
cp .env.example .env
```

Edit `deploy/.env` and set `GAME_DOMAIN` to your domain.

Edit `deploy/turnserver.conf`:

1. Replace `CHANGE_ME_TO_A_LONG_RANDOM_PASSWORD` with a long random password (for example from `openssl rand -hex 24`).
2. Uncomment `external-ip=` and set `<your public IP>/<the server's LAN IP>`.

## 3. Build the game for your server

On your computer, in the repository:

```bash
cp .env.example .env.production.local
```

Edit `.env.production.local`: put your domain in `VITE_PEER_HOST` and in both `VITE_ICE_SERVERS` URLs, and the same TURN password as in `turnserver.conf`. Then:

```bash
npm ci
```

```bash
npm run build
```

Copy everything inside `dist/` to `deploy/site/` on the server (create the folder).

## 4. Start it

On the server, in `deploy/`:

```bash
docker compose up -d
```

Open `https://<your domain>` (the first visit can take a minute while the HTTPS certificate is issued). `https://<your domain>/peerjs` should show a short JSON message from the PeerJS server.

## 5. Play

1. You: **Online → Host a game**. A 6-letter code appears.
2. Send the code to your opponent.
3. They open the same address: **Online → Join a game**, type the code, press Enter.
4. Both pick fighters with the Player 1 controls; the match starts when both are ready.

The status line at the bottom of an online match shows the ping and how many rollbacks happened.

## Updating the game

Build again (step 3) and replace the contents of `deploy/site/`. No restart is needed. Players on an older version see a version warning and should reload the page.

## Keeping it private

The game is private, so it's worth putting a password on the website: follow the `basic_auth` comment in `deploy/Caddyfile`, then run `docker compose restart web`.

Security notes:

- The TURN password is inside the game files, so anyone who can open the site can read it. The relay limits each user's bandwidth and refuses to relay into private networks, so it can't reach other devices in your home. A website password (above) keeps strangers out entirely.
- Keep the containers updated now and then: `docker compose pull`, then `docker compose up -d`.

## Without a domain (home network only)

Set `GAME_DOMAIN=:80` in `deploy/.env` and build with `VITE_PEER_HOST=<server LAN IP>`, `VITE_PEER_PORT=80`, `VITE_PEER_SECURE=false`. Then open `http://<server LAN IP>` on devices at home. Players outside your home need the domain setup.

## Troubleshooting

| What you see | Likely cause |
| --- | --- |
| "Could not reach the matchmaking server" | `/peerjs` doesn't answer: check `docker compose ps`, the domain in `.env.production.local`, and ports 80/443 |
| "No lobby with that code" | Typo, or the host left the lobby screen |
| Joining hangs, then "No answer" | Direct connection blocked and the relay isn't reachable: check UDP 3478 and 49160–49200 forwards, `external-ip`, and the TURN password matching in both places |
| "You are on different game versions" | One player has an old page cached: both reload |
| "Desync at frame …" | A bug: note what happened just before and report it; the browser console has details |

## Local test without a server

For development, two browser windows on one computer:

```bash
npm run peer:local
```

```bash
npm run dev:online
```

Then open `http://localhost:5173` in two windows; host in one, join in the other. The main menu's **Netplay Test** (dev builds only) also runs two rollback sessions in one window over a fake laggy network.
