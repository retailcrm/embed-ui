import type { VNode } from 'vue'
import type { VueWrapper } from '@vue/test-utils'

import { afterEach, beforeEach, expect } from 'vitest'
import { h } from 'vue'
import { mount } from '@vue/test-utils'
import { page } from 'vitest/browser'
import { test } from 'vitest'

import UiDatePicker from '@/host/components/date-picker/UiDatePicker.vue'

let root: HTMLDivElement
let wrapper: VueWrapper | undefined

beforeEach(async () => {
  await page.viewport(1280, 720)
  root = document.createElement('div')
  document.body.append(root)
})

afterEach(() => {
  wrapper?.unmount()
  root.remove()
})

const mountInGrid = (picker: () => VNode) => {
  wrapper = mount({
    render: () => h('div', { style: 'display: grid; width: 600px; margin: 40px 0 0 160px' }, [picker()]),
  }, { attachTo: root })
}

test('fills a wide grid cell and centers the calendar under the field', async () => {
  mountInGrid(() => h(UiDatePicker))

  const fieldBounds = page.getByRole('combobox').element().getBoundingClientRect()
  expect(fieldBounds.width).toBe(600)

  const input = page.getByRole('textbox')
  const inputBounds = input.element().getBoundingClientRect()
  expect(fieldBounds.right - inputBounds.right).toBeLessThan(32)
  await input.click()

  const calendar = page.getByRole('dialog')
  await expect.element(calendar).toBeVisible()
  const calendarBounds = calendar.element().getBoundingClientRect()

  const fieldCenter = fieldBounds.left + fieldBounds.width / 2
  const calendarCenter = calendarBounds.left + calendarBounds.width / 2
  expect(Math.abs(calendarCenter - fieldCenter)).toBeLessThan(2)
  expect(Math.abs(calendarBounds.top - fieldBounds.bottom - 8)).toBeLessThan(2)
})

test.each([
  { width: 240, expected: 240 },
  { width: '50%', expected: 300 },
  { width: 'fluid', expected: 600 },
] as const)('uses the textbox width $width for the field and the calendar anchor', async ({ width, expected }) => {
  mountInGrid(() => h(UiDatePicker, { textboxOptions: { width, multiline: true } }))

  const fieldBounds = page.getByRole('combobox').element().getBoundingClientRect()
  const textarea = page.getByRole('textbox')
  const textareaBounds = textarea.element().getBoundingClientRect()
  expect(fieldBounds.width).toBe(expected)
  expect(fieldBounds.right - textareaBounds.right).toBeLessThan(32)

  await textarea.click()
  const calendar = page.getByRole('dialog')
  await expect.element(calendar).toBeVisible()
  const calendarBounds = calendar.element().getBoundingClientRect()
  expect(Math.abs(calendarBounds.left + calendarBounds.width / 2 - fieldBounds.left - expected / 2)).toBeLessThan(2)
})

test('fits the field to its content when requested', () => {
  mountInGrid(() => h(UiDatePicker, { textboxOptions: { width: 'fit' } }))

  const fieldBounds = page.getByRole('combobox').element().getBoundingClientRect()
  const inputBounds = page.getByRole('textbox').element().getBoundingClientRect()
  expect(fieldBounds.width).toBeLessThan(600)
  expect(fieldBounds.right - inputBounds.right).toBeLessThan(32)
})

test('fills a width set directly on the field', () => {
  mountInGrid(() => h(UiDatePicker, { style: 'width: 60%' }))

  const fieldBounds = page.getByRole('combobox').element().getBoundingClientRect()
  const inputBounds = page.getByRole('textbox').element().getBoundingClientRect()
  expect(fieldBounds.width).toBe(360)
  expect(fieldBounds.right - inputBounds.right).toBeLessThan(32)
})

test('centers the calendar under a custom trigger in a wide grid cell', async () => {
  mountInGrid(() => h(UiDatePicker, null, {
    trigger: () => h('button', { style: 'display: block; width: 140px; height: 40px' }, 'Choose date'),
  }))

  const button = page.getByRole('button', { name: 'Choose date' })
  await button.click()

  const calendar = page.getByRole('dialog')
  await expect.element(calendar).toBeVisible()
  const buttonBounds = button.element().getBoundingClientRect()
  const calendarBounds = calendar.element().getBoundingClientRect()

  expect(buttonBounds.width).toBe(140)
  const buttonCenter = buttonBounds.left + buttonBounds.width / 2
  const calendarCenter = calendarBounds.left + calendarBounds.width / 2
  expect(Math.abs(calendarCenter - buttonCenter)).toBeLessThan(2)
  expect(Math.abs(calendarBounds.top - buttonBounds.bottom - 8)).toBeLessThan(2)
})

test('stretches a custom trigger to the field width and anchors the calendar to it', async () => {
  mountInGrid(() => h(UiDatePicker, { style: 'width: 60%' }, {
    trigger: () => h('button', { style: 'width: 140px' }, 'Choose date'),
  }))

  const fieldBounds = page.getByRole('combobox').element().getBoundingClientRect()
  const button = page.getByRole('button', { name: 'Choose date' })
  await button.click()

  const calendar = page.getByRole('dialog')
  await expect.element(calendar).toBeVisible()
  const buttonBounds = button.element().getBoundingClientRect()
  const calendarBounds = calendar.element().getBoundingClientRect()

  expect(buttonBounds.width).toBe(360)
  expect(buttonBounds.left).toBe(fieldBounds.left)
  const buttonCenter = buttonBounds.left + buttonBounds.width / 2
  const calendarCenter = calendarBounds.left + calendarBounds.width / 2
  expect(Math.abs(calendarCenter - buttonCenter)).toBeLessThan(2)
})

test('shares the field width between custom trigger elements and centers their calendar', async () => {
  mountInGrid(() => h(UiDatePicker, { style: 'width: 60%' }, {
    trigger: () => [
      h('button', { style: 'width: 110px' }, 'Start date'),
      h('button', { style: 'width: 220px' }, 'End date'),
    ],
  }))

  const field = page.getByRole('combobox')
  const fieldBounds = field.element().getBoundingClientRect()
  const start = page.getByRole('button', { name: 'Start date' })
  const end = page.getByRole('button', { name: 'End date' })
  const startBounds = start.element().getBoundingClientRect()
  const endBounds = end.element().getBoundingClientRect()

  expect(fieldBounds.width).toBe(360)
  expect(startBounds.width).toBe(180)
  expect(endBounds.width).toBe(180)
  expect(startBounds.left).toBe(fieldBounds.left)
  expect(endBounds.right).toBe(fieldBounds.right)

  const calendar = page.getByRole('dialog')
  const groupCenter = (startBounds.left + endBounds.right) / 2
  const calendarCenter = () => {
    const bounds = calendar.element().getBoundingClientRect()
    return bounds.left + bounds.width / 2
  }

  await start.click()
  await expect.element(calendar).toBeVisible()
  expect(Math.abs(calendarCenter() - groupCenter)).toBeLessThan(2)

  await start.click()
  await expect.element(field).toHaveAttribute('aria-expanded', 'false')

  await end.click()
  await expect.element(calendar).toBeVisible()
  expect(Math.abs(calendarCenter() - groupCenter)).toBeLessThan(2)
})

test('flips the calendar above the field and follows it on scroll', async () => {
  const scrollport = document.createElement('div')
  scrollport.style.cssText = 'height: 690px; overflow: auto; padding-left: 160px'
  root.appendChild(scrollport)
  wrapper = mount({
    render: () => h('div', { style: 'padding: 620px 0 160px' }, [h(UiDatePicker)]),
  }, { attachTo: scrollport })

  const field = page.getByRole('combobox')
  await page.getByRole('textbox').click()
  const calendar = page.getByRole('dialog')
  await expect.element(calendar).toBeVisible()
  const originalTop = calendar.element().getBoundingClientRect().top
  expect(Math.abs(field.element().getBoundingClientRect().top - calendar.element().getBoundingClientRect().bottom - 8))
    .toBeLessThan(2)

  scrollport.scrollTop = 40

  await expect.poll(() => calendar.element().getBoundingClientRect().top).toBeCloseTo(originalTop - 40, 0)
})
