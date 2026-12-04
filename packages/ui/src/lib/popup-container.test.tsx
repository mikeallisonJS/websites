// @vitest-environment jsdom

import { render, screen } from '@testing-library/react'
import { describe, expect, test } from 'vitest'

import { usePopupContainer } from '@mikeallisonjs/ui/lib/popup-container'
import '@mikeallisonjs/ui/lib/test-dom'

function Probe() {
  const container = usePopupContainer()
  return (
    <button type="button">
      {container === document.body ? 'body' : 'elsewhere'}
    </button>
  )
}

describe('usePopupContainer', () => {
  test('hands popups document.body even inside a <form>, so they cannot submit it', () => {
    render(
      <form aria-label="Plugin">
        <Probe />
      </form>
    )
    expect(screen.getByRole('button').textContent).toBe('body')
    expect(document.body.contains(screen.getByRole('form'))).toBe(true)
    expect(screen.getByRole('form').contains(document.body)).toBe(false)
  })
})
