import type { ContextStoreDefinition } from '@retailcrm/embed-ui-v1-contexts/remote'
import type { Schema } from '@retailcrm/embed-ui-v1-contexts/types/order/card-settings'

import { defineContext } from '@/remote'

import { id, schema as settingsSchema } from '@/common/order/card-settings'

export const schema: Schema = settingsSchema

export const useContext: ContextStoreDefinition<'order/card:settings', Schema> = defineContext(id, schema)
