import type { ContextStoreDefinition } from '@retailcrm/embed-ui-v1-contexts/remote'
import type { Schema } from '@retailcrm/embed-ui-v1-contexts/types/customer/card-phone'

import { defineContext } from '@/remote'

import { id, schema as phoneSchema } from '@/common/customer/card-phone'

export const schema: Schema = phoneSchema

export const useContext: ContextStoreDefinition<'customer/card:phone', Schema> = defineContext(id, schema)
