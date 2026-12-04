import { z, FileHelper } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import { defaultRelays } from '../utils'

// 21 million BTC in sats: no real bound is larger, and it stays within a JS
// safe integer.
export const maxSupplySats = 2_100_000_000_000_000

// A key-only taproot descriptor on an extended public key's receive branch,
// as keep wallet show prints it.
export const descriptorPattern =
  "^\\s*tr\\((\\[[0-9a-fA-F]{8}(/[0-9]+[hH']?)*\\])?[xt]pub[1-9A-HJ-NP-Za-km-z]+/0/\\*\\)(#[a-z0-9]{8})?\\s*$"

const sats = z.number().int().positive().max(maxSupplySats)

export const keySpendSchema = z.object({
  to: z.array(z.string().trim().min(1)).min(1),
  maxSats: sats,
  maxFeeSats: sats,
  maxDailySats: sats,
  changeDescriptor: z.string().regex(new RegExp(descriptorPattern)).trim(),
})

// Package-internal state. Written only by our init + actions, so .const()
// gives automatic restart-on-change.
const storeConfigSchema = z.looseObject({
  // Generated once at install; encrypts the Keep vault at rest.
  vaultPassword: z.string().catch(''),
  // Bearer token for the Web Admin login. Unset until the user runs the
  // Set/Reset Web Admin Password action (recipe-admin-credentials).
  webAuthToken: z.string().optional().catch(undefined),
  // Relays where Nostr clients reach the NIP-46 bunker. At least one is
  // required — keep-web's bunker will not start with an empty list.
  bunkerRelays: z.array(z.string()).catch(defaultRelays),
  // Relays used to coordinate FROST signing rounds with peer devices.
  frostRelays: z.array(z.string()).catch(defaultRelays),
  // The group npub to co-sign for. Empty = auto-detect the single imported
  // share's group.
  frostGroup: z.string().catch(''),
  // Unattended key-path spends of the group's Bitcoin. Null = refuse them all,
  // which is keep-web's own default. Set only as a whole by the action, since
  // keep-web refuses to start on a partial policy.
  keySpend: keySpendSchema.nullable().catch(null),
})

export type StoreConfig = z.infer<typeof storeConfigSchema>

export const storeJson = FileHelper.json(
  { base: sdk.volumes.main, subpath: 'start9/store.json' },
  storeConfigSchema,
)
