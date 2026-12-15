import type { ContextStoreDefinition } from '@retailcrm/embed-ui-v1-contexts/remote'
import type { MethodList, Schema } from '@retailcrm/embed-ui-v1-contexts/types/order/card'

import { defineActions } from '@/remote'
import { defineContext } from '@/remote'

import { actions, id, schema as cardSchema } from '@/common/order/card'

export const schema: Schema = cardSchema

type RemoteMethodList = {
  [Name in keyof MethodList]: (...args: Parameters<MethodList[Name]>) => Promise<Awaited<ReturnType<MethodList[Name]>>>;
}

export const useActions: () => RemoteMethodList = defineActions(id, actions)
export const useContext: ContextStoreDefinition<'order/card', Schema> = defineContext(id, schema)
