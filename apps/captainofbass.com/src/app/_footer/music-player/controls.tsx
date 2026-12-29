import { faPause } from '@fortawesome/free-solid-svg-icons/faPause'
import { faPlay } from '@fortawesome/free-solid-svg-icons/faPlay'
import { faStepBackward } from '@fortawesome/free-solid-svg-icons/faStepBackward'
import { faStepForward } from '@fortawesome/free-solid-svg-icons/faStepForward'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Button } from '@mikeallisonjs/ui/components/button'
import { cn } from '@mikeallisonjs/ui/lib/utils'

import type { Track } from './types'

type ControlsProps = {
  currentTrackIndex: number
  isPlaying: boolean
  isDrawerOpen: boolean
  onPause: () => void
  onPlay: () => void
  playlist: Track[]
  className?: string
  disabled?: boolean
  onChangeCurrentTrackIndex: (index: number) => void
}
export default function Controls({
  className,
  disabled = false,
  currentTrackIndex,
  isPlaying,
  isDrawerOpen,
  onPause,
  onPlay,
  playlist,
  onChangeCurrentTrackIndex
}: ControlsProps) {
  const onSkipNext = () => {
    const newTrackIndex =
      currentTrackIndex < playlist.length - 1 ? currentTrackIndex + 1 : 0
    onChangeCurrentTrackIndex(newTrackIndex)
  }
  const onSkipPrev = () => {
    const newTrackIndex =
      currentTrackIndex > 0 ? currentTrackIndex - 1 : playlist.length - 1
    onChangeCurrentTrackIndex(newTrackIndex)
  }

  return (
    <div
      className={cn(
        'flex flex-row flex-nowrap items-center justify-center',
        className
      )}
    >
      <Button
        variant="ghost"
        size="icon"
        aria-label="Previous track"
        className={`size-11 ${isDrawerOpen ? '' : 'hidden md:flex'}`}
        onClick={onSkipPrev}
        disabled={disabled}
      >
        <FontAwesomeIcon icon={faStepBackward} size="xl" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        aria-label={isPlaying ? 'Pause' : 'Play'}
        className="size-11"
        onClick={isPlaying ? onPause : onPlay}
        disabled={disabled}
      >
        <FontAwesomeIcon icon={isPlaying ? faPause : faPlay} size="xl" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Next track"
        onClick={onSkipNext}
        disabled={disabled}
        className={`size-11 ${isDrawerOpen ? '' : 'hidden md:flex'}`}
      >
        <FontAwesomeIcon icon={faStepForward} size="xl" />
      </Button>
    </div>
  )
}
