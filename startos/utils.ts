export const uiPort = 8080

// keep-web auth is a single bearer token; the Web Admin login form pairs it
// with a fixed, readonly "admin" username (for password managers).
export const ADMIN_USERNAME = 'admin'

// Mirrors keep-web's defaults. FROST relays must carry kind-24242 events.
// keep-web ignores relay lists in the vault and imported shares.
// Non-empty StartOS relay lists take precedence on upgrade and restore.
export const defaultRelays = ['wss://bucket.coracle.social', 'wss://nos.lol']

// Upstream caps from keep-core `relay.rs` (MAX_RELAYS, MAX_RELAY_URL_LENGTH).
export const maxRelays = 10
export const maxRelayUrlLength = 256
