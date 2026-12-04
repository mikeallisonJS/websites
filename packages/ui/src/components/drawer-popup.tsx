'use client'

import * as DrawerPrimitive from '@ui-sdk/react/drawer'
import * as React from 'react'

import { escapePrevented } from '@mikeallisonjs/ui/lib/escape-prevented'
import {
  LoadedPartsContext,
  type LazyRoot,
  type LoadedParts
} from '@mikeallisonjs/ui/lib/lazy-popup'
import { usePopupContainer } from '@mikeallisonjs/ui/lib/popup-container'

const parts: LoadedParts = {
  Title: DrawerPrimitive.DrawerTitle,
  Description: DrawerPrimitive.DrawerDescription,
  Close: DrawerPrimitive.DrawerClose
}

type DrawerPopupProps = React.ComponentProps<'div'> &
  Pick<
    React.ComponentProps<typeof DrawerPrimitive.DrawerContent>,
    'initialFocus' | 'finalFocus' | 'keepMounted'
  > & {
    root: LazyRoot
    side: 'top' | 'right' | 'bottom' | 'left'
    snapPoints?: DrawerPrimitive.SnapPoint[]
    snapPoint?: DrawerPrimitive.SnapPoint
    onSnapPointChange?: (snapPoint: DrawerPrimitive.SnapPoint) => void
    dismissible: boolean
    onClose?: () => void
    backdropClassName: string
    onEscapeKeyDown?: (event: KeyboardEvent) => void
  }

function useEscapeClosesFromAnywhere({
  active,
  onClose,
  onEscapeKeyDown,
  setOpen
}: {
  active: boolean
  onClose?: () => void
  onEscapeKeyDown?: (event: KeyboardEvent) => void
  setOpen: LazyRoot['setOpen']
}) {
  React.useEffect(() => {
    if (!active) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.isComposing) return
      if (document.activeElement?.closest('[popover]')) return
      if (escapePrevented({ reason: 'escape-key', event }, onEscapeKeyDown)) {
        return
      }
      onClose?.()
      setOpen(false, { reason: 'escape-key', event })
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [active, onClose, onEscapeKeyDown, setOpen])
}

function DrawerPopup({
  root,
  side,
  dismissible,
  onClose,
  snapPoints,
  snapPoint,
  onSnapPointChange,
  backdropClassName,
  finalFocus,
  onEscapeKeyDown,
  children,
  ...props
}: DrawerPopupProps) {
  const container = usePopupContainer()
  const { open, modal, setOpen } = root

  useEscapeClosesFromAnywhere({
    active: open && modal === false && dismissible,
    onClose,
    onEscapeKeyDown,
    setOpen
  })

  return (
    <DrawerPrimitive.Drawer
      open={root.open}
      onOpenChange={(open, details) => {
        if (escapePrevented(details, onEscapeKeyDown)) return
        if (!open) onClose?.()
        root.setOpen(open, details)
      }}
      modal={root.modal}
      side={side}
      dismissible={dismissible}
      snapPoints={snapPoints}
      snapPoint={snapPoint}
      onSnapPointChange={
        onSnapPointChange && ((next) => onSnapPointChange(next))
      }
      container={container}
    >
      <LoadedPartsContext.Provider value={parts}>
        {root.modal !== false && (
          <DrawerPrimitive.DrawerBackdrop className={backdropClassName} />
        )}
        <DrawerPrimitive.DrawerContent
          finalFocus={finalFocus ?? root.finalFocus}
          {...props}
        >
          {children}
        </DrawerPrimitive.DrawerContent>
      </LoadedPartsContext.Provider>
    </DrawerPrimitive.Drawer>
  )
}

export default DrawerPopup
