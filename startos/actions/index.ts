import { sdk } from '../sdk'
import { configure } from './configure'
import { keySpendPolicy } from './keySpendPolicy'
import { setWebAdminPassword } from './setWebAdminPassword'

export const actions = sdk.Actions.of()
  .addAction(configure)
  .addAction(keySpendPolicy)
  .addAction(setWebAdminPassword)
