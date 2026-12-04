export const uiPort = 8080

// keep-web auth is a single bearer token; the Web Admin login form pairs it
// with a fixed, readonly "admin" username (for password managers).
export const ADMIN_USERNAME = 'admin'

// Default relays we hand keep-web. keep-web sources relays ONLY from env
// (KEEP_BUNKER_RELAY / KEEP_FROST_RELAY) — never the vault's RelayConfig or the
// imported share — and its bunker refuses to start with zero relays, so the
// package must supply at least one. This mirrors keep-web's own default; re-sync
// if upstream changes it. Both relays carry the rapid ephemeral (kind 24242)
// events FROST coordination depends on, which many general-purpose relays drop,
// stalling signing rounds — so add only relays known to carry them. Two let the
// co-signer keep running when one is refused (e.g. a certificate pin mismatch),
// but a node signs only with peers that share a relay with it, so the group's
// other share-holders need the same relay. A saved store keeps its lists; these
// seed new installs and back the empty-list fallback in main.ts.
export const defaultRelays = ['wss://bucket.coracle.social', 'wss://nos.lol']

// Upstream caps from keep-core `relay.rs` (MAX_RELAYS, MAX_RELAY_URL_LENGTH).
export const maxRelays = 10
export const maxRelayUrlLength = 256
