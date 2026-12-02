import assert from 'node:assert/strict'
import { test } from 'node:test'
import { nextTick } from 'vue'
import { mountComponent } from '../../vue/tests/renderer.mjs'
import { SCategoryFilters } from '../dist/index.js'

const groups = [{ id: 'collection', label: 'Collection', options: [{ value: 'camp', label: 'Camp' }] }]

function find(node, predicate) {
  if (predicate(node)) return node
  for (const child of node.children) {
    const match = find(child, predicate)
    if (match) return match
  }
}

test('desktop selections update the controlled value only when the form is applied', async () => {
  const view = mountComponent(SCategoryFilters, { groups, modelValue: [] })
  view.state.value = { ...view.state.value, 'onUpdate:modelValue': modelValue => {
    view.state.value = { ...view.state.value, modelValue }
  } }
  try {
    await nextTick()
    const form = find(view.element, node => node.type === 'form')
    const checkbox = find(form, node => node.type === 'input')
    checkbox.props.onChange({ target: { checked: true } })
    await nextTick()
    assert.deepEqual(view.state.value.modelValue, [])
    form.props.onSubmit({ preventDefault() {} })
    await nextTick()
    assert.deepEqual(view.state.value.modelValue, ['camp'])

    const results = find(view.element, node => node.props['aria-label'] === 'Filter results')
    let focused = false
    results.focus = () => { focused = true }
    const chip = find(view.element, node => node.props['aria-label'] === 'Remove filter: Camp')
    chip.props.onClick({})
    await nextTick()
    assert.deepEqual(view.state.value.modelValue, [])
    assert.equal(checkbox.props.checked, false)
    assert.equal(focused, true)
  } finally {
    view.unmount()
  }
})

test('the mobile drawer discards drafts on dismissal and closes on apply', async () => {
  const commits = []
  const view = mountComponent(SCategoryFilters, { groups, modelValue: ['camp'], 'onUpdate:modelValue': modelValue => {
    commits.push(modelValue)
    view.state.value = { ...view.state.value, modelValue }
  } })
  const dialog = find(view.element, node => node.type === 'dialog')
  dialog.showModal = () => { dialog.open = true }
  dialog.close = () => { dialog.open = false }
  try {
    const trigger = find(view.element, node => node.props['aria-haspopup'] === 'dialog')
    trigger.props.onClick({})
    await nextTick()
    assert.equal(dialog.open, true)
    const checkbox = find(dialog, node => node.type === 'input')
    assert.equal(checkbox.props.checked, true)
    checkbox.props.onChange({ target: { checked: false } })
    await nextTick()
    assert.equal(checkbox.props.checked, false)

    dialog.props.onCancel({ preventDefault() {} })
    await nextTick()
    dialog.props.onAnimationend({ target: dialog, animationName: 'sirius-drawer-out' })
    dialog.props.onClose(new Event('close'))
    trigger.props.onClick({})
    await nextTick()
    assert.deepEqual(commits, [])
    const reopened = find(dialog, node => node.type === 'input')
    assert.equal(reopened.props.checked, true)

    reopened.props.onChange({ target: { checked: false } })
    await nextTick()
    find(dialog, node => node.type === 'form').props.onSubmit({ preventDefault() {} })
    await nextTick()
    assert.deepEqual(commits, [[]])
    assert.equal(dialog.props['data-state'], 'closed')
  } finally {
    view.unmount()
  }
})
