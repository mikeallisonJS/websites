import { faInfinity } from '@fortawesome/free-solid-svg-icons/faInfinity'
import { faList } from '@fortawesome/free-solid-svg-icons/faList'
import { faRepeat } from '@fortawesome/free-solid-svg-icons/faRepeat'
import { faShuffle } from '@fortawesome/free-solid-svg-icons/faShuffle'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Toggle } from '@mikeallisonjs/ui/components/toggle'
import { cn } from '@mikeallisonjs/ui/lib/utils'

import { RepeatMode } from './types'

import type { ReactNode } from 'react'

type RootBoxProps = {
  children: ReactNode
  className?: string
}

const RootBox = ({ children, className }: RootBoxProps) => (
  <div className={cn('flex flex-col-reverse items-center', className)}>
    {children}
  </div>
)

type ButtonContainerProps = {
  children: ReactNode
}

const ButtonContainer = ({ children }: ButtonContainerProps) => (
  <div className="flex w-full flex-row justify-center gap-1">{children}</div>
)

const TOGGLE =
  'size-11 md:size-9 hover:bg-foreground/10 hover:text-foreground data-pressed:bg-foreground data-pressed:text-background'

type PlaylistControlProps = {
  className?: string
  compact?: boolean
  isPlaylistOpen: boolean
  repeatMode: RepeatMode
  shuffled: boolean
  onRepeatModeChange: (mode: RepeatMode) => void
  onShuffledChange: (bool: boolean) => void
  onOpenDrawer: () => void
  onCloseDrawer: () => void
}
export default function PlaylistControl({
  className,
  compact = false,
  isPlaylistOpen,
  repeatMode,
  shuffled,
  onOpenDrawer,
  onCloseDrawer,
  onRepeatModeChange,
  onShuffledChange
}: PlaylistControlProps) {
  const onShuffle = (bool: boolean) => onShuffledChange(bool)
  const onRepeat = (mode: RepeatMode) => onRepeatModeChange(mode)

  return (
    <RootBox className={className}>
      <ButtonContainer>
        <Toggle
          value="repeat"
          aria-label={
            repeatMode === RepeatMode.REPEAT_ONE
              ? 'Repeat: one track'
              : repeatMode === RepeatMode.REPEAT_ALL
                ? 'Repeat: all tracks'
                : 'Repeat: off'
          }
          pressed={repeatMode !== RepeatMode.NORMAL}
          className={cn(TOGGLE, compact && 'hidden md:inline-flex')}
          onClick={() => {
            switch (repeatMode) {
              case RepeatMode.NORMAL:
                return onRepeat(RepeatMode.REPEAT_ALL)
              case RepeatMode.REPEAT_ALL:
                return onRepeat(RepeatMode.REPEAT_ONE)
              case RepeatMode.REPEAT_ONE:
                return onRepeat(RepeatMode.NORMAL)
              default:
                return repeatMode
            }
          }}
        >
          <FontAwesomeIcon
            icon={repeatMode === RepeatMode.REPEAT_ONE ? faInfinity : faRepeat}
          />
        </Toggle>

        <Toggle
          className={cn(TOGGLE, compact && 'hidden md:inline-flex')}
          aria-label="Shuffle"
          value="shuffle"
          pressed={shuffled}
          onClick={() => {
            onShuffle(!shuffled)
          }}
        >
          <FontAwesomeIcon icon={faShuffle} />
        </Toggle>

        <Toggle
          className={TOGGLE}
          aria-label={isPlaylistOpen ? 'Hide playlist' : 'Show playlist'}
          value="show playlist"
          pressed={isPlaylistOpen}
          onClick={isPlaylistOpen ? onCloseDrawer : onOpenDrawer}
        >
          <FontAwesomeIcon icon={faList} />
        </Toggle>
      </ButtonContainer>
    </RootBox>
  )
}
