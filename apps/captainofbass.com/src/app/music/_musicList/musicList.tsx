'use client'

import Image from 'next/image'

import { songs } from '@/app/_footer/footer'
import { useMusicPlayerContext } from '@/app/_footer/music-player/context'
import { GlassContainer } from '@/components/glassContainer'

export enum MusicType {
  Originals = 'Originals',
  Remixes = 'Remixes'
}

export type MusicListProps = {
  type: MusicType
}
export default function MusicList({ type }: MusicListProps) {
  const { currentTrack, setCurrentTrackIndex, play } = useMusicPlayerContext(
    (s) => s
  )
  const onSelect = (id: string): void => {
    const index = songs.findIndex((song) => song.ID === id)
    setCurrentTrackIndex(index)
    play()
  }
  const songDisplay =
    type === MusicType.Originals
      ? songs.filter((song) => song.artist.includes('Captain'))
      : songs.filter((song) => !song.artist.includes('Captain'))
  return (
    <GlassContainer className="max-w-4xl">
      <h2 className="mb-3 text-2xl font-semibold tracking-tight">{type}</h2>
      <ul className="divide-y divide-black/15 text-left text-sm">
        {songDisplay.map((song) => (
          <li key={song.ID}>
            <button
              type="button"
              onClick={() => onSelect(song.ID)}
              aria-current={currentTrack?.ID === song.ID ? 'true' : undefined}
              className="hover:bg-foreground/5 aria-[current=true]:bg-foreground/10 flex w-full items-center gap-3 rounded px-2 py-2 text-left transition-colors"
            >
              <Image
                src={song.coverArt}
                alt=""
                width={50}
                height={50}
                className="size-12 shrink-0 rounded"
              />
              <span className="min-w-0 flex-1 md:flex md:items-center md:gap-6">
                <span className="block truncate font-medium md:order-2 md:flex-1 md:font-normal">
                  {song.title}
                </span>
                <span className="block truncate text-xs md:order-1 md:w-72 md:shrink-0 md:text-sm">
                  {song.artist}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </GlassContainer>
  )
}
