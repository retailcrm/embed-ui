import type { ContextStoreDefinition } from '@retailcrm/embed-ui-v1-contexts/remote'
import type { Schema } from '@retailcrm/embed-ui-v1-contexts/types/customer/card'

import { defineContext } from '@/remote'

import { id, schema as cardSchema } from '@/common/customer/card'

export const schema: Schema = cardSchema

export const useContext: ContextStoreDefinition<'customer/card', Schema> = defineContext(id, schema)
