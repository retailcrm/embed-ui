import type { UiTextbox } from '@retailcrm/embed-ui-v1-components/remote'

import { expectTypeOf, test } from 'vitest'

test('publishes remote UiTextbox with its asynchronous focus method', () => {
  expectTypeOf<InstanceType<typeof UiTextbox>['focus']>().toEqualTypeOf<() => Promise<void>>()
})
