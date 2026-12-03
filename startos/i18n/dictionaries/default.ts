export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts
  'Starting Keep co-signer': 0,
  'Web Admin': 1,
  'The Keep admin UI is ready': 2,
  'The Keep admin UI is not responding': 3,

  // interfaces.ts
  'Import your FROST share, view the bunker connection, and watch signing activity': 4,

  // actions/configure.ts
  Configure: 5,
  'Configure the relays and group for the FROST co-signer': 6,
  'Bunker Relays': 7,
  'Relays used for the NIP-46 bunker (where Nostr clients reach this signer). At least one is required.': 8,
  'FROST Relays': 9,
  'Relays used to coordinate FROST signing rounds with your other devices. These must match the relays your other share-holders use. At least one is required.': 10,
  'Group (npub)': 11,
  'Optional: the FROST group to co-sign for. Leave blank to auto-detect from the imported share.': 12,
  'Configuration saved': 13,
  'The service is restarting with the new settings.': 14,
  'Must be a wss:// relay URL with no spaces, e.g. wss://relay.example.com': 22,

  // actions/setWebAdminPassword.ts
  'Set Web Admin Password': 15,
  'Generate a new random password to sign in to the Keep Web Admin. Run this again at any time to rotate it; the current password is replaced.': 16,
  'Web Admin Password': 17,
  'Use this password to sign in to the Keep Web Admin.': 18,
  Username: 19,
  Password: 20,
  'Replaces the current Web Admin password. The old password stops working, and Keep restarts if it is running.': 23,

  // init/watchCredentials.ts
  'Set your Keep Web Admin password, then sign in.': 21,

  // actions/keySpendPolicy.ts
  'Allowed Addresses': 24,
  "The Bitcoin addresses a spend may pay. Every output must pay one of these or the group's own change.": 25,
  'Must be a Bitcoin address': 26,
  'Most Per Spend': 27,
  'The most one spend may send out of the group, payments plus fee.': 28,
  'Most Fee Per Spend': 29,
  'The most one spend may pay in fees. Size it as a real network fee, since within one spend it is the only bound on what is burned.': 30,
  'Most Per 24 Hours': 31,
  'The most the spends this co-signer approves may send out over any rolling 24 hours. It is held in memory and starts empty whenever Keep restarts.': 32,
  'Wallet Descriptor': 33,
  "The group wallet's receive descriptor, exactly as the External line of the Keep CLI's wallet show prints it. Keep refuses it for any other group, which ties this policy to the group it was written for, and change to the wallet's own change addresses is not counted against the limits.": 34,
  'Must be a public tr(xpub.../0/*) descriptor, the External line of wallet show': 35,
  'Unattended Bitcoin Spends': 37,
  "Whether this co-signer approves key-path spends of the group's Bitcoin without asking, within the limits you set. Off refuses every such spend.": 38,
  Off: 39,
  'On, within limits': 40,
  'Bitcoin Spending Policy': 41,
  'Let this co-signer approve Bitcoin spends of the group without asking, to listed addresses and within limits': 42,
  "Anyone holding enough of the group's other shares can spend up to these limits without you. The 24-hour total starts again whenever Keep restarts. With co-signing turned off in the Web Admin, every spend is still refused.": 43,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
