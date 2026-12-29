import { Slider } from '@mikeallisonjs/ui/components/slider'
import { cn } from '@mikeallisonjs/ui/lib/utils'
import { useEffect, useState } from 'react'

function secondsToString(seconds: number) {
  if (isNaN(seconds) || !isFinite(seconds) || seconds < 0) {
    return '0:00'
  }

  const minutes = Math.floor(seconds / 60).toString()
  const mseconds = Math.floor(seconds % 60).toString()

  return `${minutes}:${mseconds.length < 2 ? '0' : ''}${mseconds}`
}

export const VISIBLE_RAIL = '[&>div]:before:bg-foreground/20'

type ProgressBarProps = {
  duration: number
  currentTime: number
  onSeek: (time: number) => void
  className?: string
}
export default function ProgressBar({
  className,
  duration,
  currentTime,
  onSeek
}: ProgressBarProps) {
  const [value, setValue] = useState(currentTime)
  const [isSeeking, setIsSeeking] = useState(false)

  const durationKnown = !isNaN(duration) && isFinite(duration) && duration > 0
  const validDuration = durationKnown ? duration : 100
  const validCurrentTime =
    !isNaN(currentTime) && isFinite(currentTime) && currentTime >= 0
      ? currentTime
      : 0

  useEffect(() => {
    if (!isSeeking) {
      setValue(validCurrentTime)
    }
  }, [validCurrentTime, isSeeking])

  const handleValueChange = (newValue: number[]) => {
    const newPosition = newValue[0] ?? 0
    setIsSeeking(true)
    setValue(newPosition)
  }

  const handleValueCommit = (newValue: number[]) => {
    const newPosition = newValue[0] ?? 0
    setIsSeeking(false)
    onSeek(newPosition)
  }

  return (
    <div className={cn('flex flex-row flex-nowrap items-center', className)}>
      <div className="w-10 shrink-0 text-center text-xs tabular-nums">
        {secondsToString(validCurrentTime)}
      </div>
      <Slider
        className={cn('mx-1', VISIBLE_RAIL)}
        aria-label="Seek"
        value={[value]}
        onValueChange={handleValueChange}
        onValueCommit={handleValueCommit}
        max={validDuration}
        min={0}
        step={1}
      />
      <div className="w-10 shrink-0 text-center text-xs tabular-nums">
        {durationKnown
          ? secondsToString(Math.max(0, validDuration - validCurrentTime))
          : '–:––'}
      </div>
    </div>
  )
}
