import type { ContextStoreDefinition } from '@retailcrm/embed-ui-v1-contexts/remote'
import type { Locale, Schema } from '@retailcrm/embed-ui-v1-contexts/types/settings'

import { defineContext } from '@/remote'

import {
  id,
  locales as supportedLocales,
  schema as settingsSchema,
} from '@/common/settings'

export const locales: Locale[] = supportedLocales
export const schema: Schema = settingsSchema

export const useContext: ContextStoreDefinition<'settings', Schema> = defineContext(id, schema)
