import { faPlay } from '@fortawesome/free-solid-svg-icons/faPlay'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { ScrollArea } from '@mikeallisonjs/ui/components/scroll-area'

import CoverArt from './cover-art'

import type { Track } from './types'

type PlaylistProps = {
  playlist: Track[]
  currentTrack: Track | null
  onPlaylistSelect: (index: number) => void
  className?: string
}
export default function Playlist({
  playlist,
  currentTrack,
  onPlaylistSelect
}: PlaylistProps) {
  return (
    <ScrollArea className="h-[50vh] w-full">
      <ul className="divide-y divide-black/15">
        {playlist.map((track: Track, index) => {
          const current = currentTrack?.ID === track.ID
          return (
            <li key={track.ID}>
              <button
                type="button"
                onClick={() => onPlaylistSelect(index)}
                aria-current={current ? 'true' : undefined}
                className="hover:bg-foreground/5 aria-[current=true]:bg-foreground/10 flex w-full items-center gap-2 rounded px-2 py-1.5 text-left transition-colors"
              >
                <span className="flex size-9 shrink-0 items-center justify-center">
                  {current && <FontAwesomeIcon icon={faPlay} size="lg" />}
                </span>
                <CoverArt
                  src={track.coverArt}
                  className="h-[36px] w-[36px] shrink-0"
                />
                <span className="mx-1 min-w-0 flex-1">
                  <span className="block truncate text-sm">{track.title}</span>
                  <span className="block truncate text-xs">{track.artist}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </ScrollArea>
  )
}
