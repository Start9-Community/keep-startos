import { sdk } from '../sdk'
import { i18n } from '../i18n'
import {
  descriptorPattern,
  keySpendSchema,
  maxSupplySats,
  storeJson,
} from '../fileModels/store.json'

const { InputSpec, Value, List, Variants } = sdk

const sats = (name: string, description: string) =>
  Value.number({
    name,
    description,
    required: true,
    default: null,
    integer: true,
    min: 1,
    max: maxSupplySats,
    units: 'sats',
  })

const onSpec = InputSpec.of({
  to: Value.list(
    List.text(
      {
        name: i18n('Allowed Addresses'),
        description: i18n(
          "The Bitcoin addresses a spend may pay. Every output must pay one of these or the group's own change.",
        ),
        default: [],
        minLength: 1,
        maxLength: 50,
      },
      {
        patterns: [
          {
            regex: '^[A-Za-z0-9]{26,90}$',
            description: i18n('Must be a Bitcoin address'),
          },
        ],
        placeholder: 'bc1p...',
        maxLength: 90,
      },
    ),
  ),
  maxSats: sats(
    i18n('Most Per Spend'),
    i18n('The most one spend may send out of the group, payments plus fee.'),
  ),
  maxFeeSats: sats(
    i18n('Most Fee Per Spend'),
    i18n(
      'The most one spend may pay in fees. Size it as a real network fee, since within one spend it is the only bound on what is burned.',
    ),
  ),
  maxDailySats: sats(
    i18n('Most Per 24 Hours'),
    i18n(
      'The most the spends this co-signer approves may send out over any rolling 24 hours. It is held in memory and starts empty whenever Keep restarts.',
    ),
  ),
  changeDescriptor: Value.text({
    name: i18n('Wallet Descriptor'),
    description: i18n(
      "Copy the descriptor value after External (receive) in the Keep CLI's wallet show output. It must belong to the group Keep is serving. Recognized change does not count toward the limits.",
    ),
    required: true,
    default: null,
    patterns: [
      {
        regex: descriptorPattern,
        description: i18n('Must be a public tr(xpub.../0/*) descriptor'),
      },
    ],
    placeholder: "tr([fingerprint/86'/0'/0']xpub.../0/*)",
  }),
})

const inputSpec = InputSpec.of({
  policy: Value.union({
    name: i18n('Unattended Bitcoin Spends'),
    description: i18n(
      "Whether this co-signer approves key-path spends of the group's Bitcoin without asking, within the limits you set. Off refuses every such spend.",
    ),
    default: 'off',
    variants: Variants.of({
      off: { name: i18n('Off'), spec: InputSpec.of({}) },
      on: { name: i18n('On, within limits'), spec: onSpec },
    }),
  }),
})

export const keySpendPolicy = sdk.Action.withInput(
  'key-spend-policy',
  async ({ effects }) => ({
    name: i18n('Bitcoin Spending Policy'),
    description: i18n(
      'Let this co-signer approve Bitcoin spends of the group without asking, to listed addresses and within limits',
    ),
    warning: i18n(
      "Anyone holding enough of the group's other shares can spend up to these limits without you. The 24-hour total starts again whenever Keep restarts. With co-signing turned off in the Web Admin, every spend is still refused.",
    ),
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),
  inputSpec,
  async ({ effects }) => {
    const k = (await storeJson.read().once())?.keySpend
    if (!k) return { policy: { selection: 'off' as const, value: {} } }
    return {
      policy: {
        selection: 'on' as const,
        value: k,
      },
    }
  },
  async ({ effects, input }) => {
    const p = input.policy
    // Invalid action input must not silently turn a policy Off.
    const keySpend = p.selection === 'on' ? keySpendSchema.parse(p.value) : null
    await storeJson.merge(effects, { keySpend })
    return {
      version: '1',
      title: i18n('Configuration saved'),
      message: null,
      result: null,
    }
  },
)
