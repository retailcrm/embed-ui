import type { ContextStoreDefinition } from '@retailcrm/embed-ui-v1-contexts/remote'
import type { Schema } from '@retailcrm/embed-ui-v1-contexts/types/user/current'

import { defineContext } from '@/remote'

import { id, schema as userSchema } from '@/common/user/current'

export const schema: Schema = userSchema

export const useContext: ContextStoreDefinition<'user/current', Schema> = defineContext(id, schema)
