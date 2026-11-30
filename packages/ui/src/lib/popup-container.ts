import * as React from 'react'

const noop = () => () => {}

function usePopupContainer() {
  return React.useSyncExternalStore(
    noop,
    () => document.body,
    () => null
  )
}

export { usePopupContainer }
