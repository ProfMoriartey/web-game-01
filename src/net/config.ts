/**
 * Where online play connects. Set these at build time (see `.env.example` and docs/HOSTING.md);
 * without them the game uses the public PeerJS server and a public STUN server.
 *
 *   VITE_PEER_HOST    signalling server host (e.g. game.example.com)
 *   VITE_PEER_PORT    its port (443 behind HTTPS)
 *   VITE_PEER_PATH    path the signalling server is mounted at (e.g. /peerjs)
 *   VITE_PEER_SECURE  "true" for https/wss
 *   VITE_ICE_SERVERS  JSON list of STUN/TURN servers, e.g.
 *                     [{"urls":"stun:game.example.com:3478"},
 *                      {"urls":"turn:game.example.com:3478","username":"hunter","credential":"..."}]
 */
export interface NetConfig {
  host: string;
  port: number;
  path: string;
  secure: boolean;
  iceServers: RTCIceServer[];
}

function iceServers(raw: string | undefined): RTCIceServer[] {
  if (!raw) return [{ urls: 'stun:stun.l.google.com:19302' }];
  try {
    const list = JSON.parse(raw) as unknown;
    if (Array.isArray(list)) return list as RTCIceServer[];
  } catch {
    console.warn('VITE_ICE_SERVERS is not valid JSON; using the default STUN server');
  }
  return [{ urls: 'stun:stun.l.google.com:19302' }];
}

export function netConfig(): NetConfig {
  const env = import.meta.env;
  return {
    host: (env.VITE_PEER_HOST as string | undefined) || '0.peerjs.com',
    port: Number((env.VITE_PEER_PORT as string | undefined) || 443),
    path: (env.VITE_PEER_PATH as string | undefined) || '/',
    secure: ((env.VITE_PEER_SECURE as string | undefined) ?? 'true') !== 'false',
    iceServers: iceServers(env.VITE_ICE_SERVERS as string | undefined),
  };
}

/** Lobby codes: 6 characters without look-alikes (no 0/O, 1/I/L). */
const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

export function makeLobbyCode(random: () => number = Math.random): string {
  let code = '';
  for (let i = 0; i < 6; i++) code += CODE_CHARS[Math.floor(random() * CODE_CHARS.length)];
  return code;
}

export function isLobbyCode(text: string): boolean {
  return /^[A-Z0-9]{6}$/.test(text) && [...text].every((c) => CODE_CHARS.includes(c));
}

export const CODE_ALPHABET = CODE_CHARS;
/** Prefix for signalling ids, so lobby codes don't clash with other apps on a shared server. */
export const PEER_PREFIX = 'hunter-px-hunter-';
