'use client'

import {
  Drawer,
  DrawerContent,
  DrawerTitle
} from '@mikeallisonjs/ui/components/drawer'
import { cn } from '@mikeallisonjs/ui/lib/utils'
import { useEffect, useRef } from 'react'

import BrowserCompatibilityAlert from './browser-compatibility-alert'
import { useMusicPlayerContext } from './context'
import Controls from './controls'
import CoverArt from './cover-art'
import Playlist from './playlist'
import PlaylistControl from './playlist-control'
import ProgressBar from './progress-bar'
import TrackDetails from './track-details'
import VolumeControl from './volumeControl'

type PlayerProps = {
  disableDrawer?: boolean
  defaultArt?: string
  className?: string
}

export default function Player({
  disableDrawer = false,
  defaultArt,
  className
}: PlayerProps) {
  const {
    closeDrawer,
    currentTime,
    currentTrack,
    currentTrackIndex,
    duration,
    isDrawerOpen,
    isPlaying,
    openDrawer,
    play,
    pause,
    playlist,
    repeatMode,
    seek,
    shuffled,
    setAudioRef,
    setRepeatMode,
    setShuffled,
    setCurrentTrackIndex,
    setVolume,
    volume,
    showBrowserAlert,
    hideBrowserAlert
  } = useMusicPlayerContext((s) => s)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    setAudioRef(audioRef.current)
  }, [setAudioRef])

  const onPlaylistSelect = (index: number) => {
    setCurrentTrackIndex(index)
    play()
    closeDrawer()
  }

  return (
    <div
      className={cn(
        'text-popover-foreground fixed inset-x-0 bottom-0 z-10 box-border flex h-[62px] overflow-hidden px-3 shadow-md md:px-4',
        className
      )}
    >
      <audio
        ref={audioRef}
        src={
          playlist && playlist.length > 0 && playlist[0] && playlist[0].source
            ? playlist[0].source
            : ''
        }
      />
      <BrowserCompatibilityAlert
        isOpen={showBrowserAlert}
        onClose={hideBrowserAlert}
      />
      <div className="flex w-full min-w-0 flex-row flex-nowrap items-center gap-2 md:gap-3">
        <CoverArt
          src={currentTrack?.coverArt ?? defaultArt}
          className="h-[48px] w-[48px] shrink-0"
        />
        <TrackDetails
          title={currentTrack?.title ?? ''}
          artist={currentTrack?.artist ?? ''}
          className="min-w-0 flex-1 text-left md:w-48 md:flex-none lg:w-64"
        />
        <Controls
          className="shrink-0"
          disabled={currentTrack == null}
          currentTrackIndex={currentTrackIndex}
          onPlay={play}
          onPause={pause}
          onChangeCurrentTrackIndex={setCurrentTrackIndex}
          isPlaying={isPlaying}
          isDrawerOpen={isDrawerOpen}
          playlist={playlist}
        />
        <ProgressBar
          currentTime={currentTime}
          onSeek={seek}
          duration={duration}
          className="hidden min-w-0 flex-1 md:flex"
        />
        <VolumeControl
          volume={volume}
          onVolumeChange={setVolume}
          className="hidden w-44 shrink-0 lg:flex"
        />
        <PlaylistControl
          className="shrink-0"
          compact
          isPlaylistOpen={isDrawerOpen}
          onOpenDrawer={openDrawer}
          onCloseDrawer={closeDrawer}
          repeatMode={repeatMode}
          shuffled={shuffled}
          onRepeatModeChange={setRepeatMode}
          onShuffledChange={setShuffled}
        />
      </div>

      <Drawer
        open={isDrawerOpen && !disableDrawer}
        onClose={closeDrawer}
        modal={false}
      >
        <DrawerContent className="bg-background/95 border-black/15 backdrop-blur-xl md:bg-background/85 data-[side=bottom]:mt-0 data-[side=bottom]:max-h-[calc(100dvh-5rem)] md:mb-[62px]">
          <DrawerTitle className="mx-auto w-full max-w-3xl px-4 pt-2 text-lg font-semibold">
            Playlist
          </DrawerTitle>
          <div className="flex min-h-0 overflow-y-auto px-4 pt-2 pb-4 md:hidden">
            <div className="flex h-full w-full flex-col flex-nowrap items-stretch justify-end gap-2">
              <div className="flex min-w-0 flex-col flex-nowrap items-center justify-center">
                <CoverArt
                  src={currentTrack?.coverArt ?? defaultArt}
                  className="size-[min(300px,34dvh)] shadow-md"
                />
                <TrackDetails
                  title={playlist?.[currentTrackIndex]?.title ?? ''}
                  artist={playlist?.[currentTrackIndex]?.artist ?? ''}
                  className="mt-2 w-full text-center"
                />
              </div>
              <ProgressBar
                currentTime={currentTime}
                onSeek={seek}
                duration={duration}
              />
              <Controls
                disabled={currentTrack == null}
                currentTrackIndex={currentTrackIndex}
                onPlay={play}
                onPause={pause}
                onChangeCurrentTrackIndex={setCurrentTrackIndex}
                isPlaying={isPlaying}
                isDrawerOpen={isDrawerOpen}
                playlist={playlist}
              />
              <VolumeControl volume={volume} onVolumeChange={setVolume} />
              <PlaylistControl
                isPlaylistOpen={isDrawerOpen}
                onOpenDrawer={openDrawer}
                onCloseDrawer={closeDrawer}
                repeatMode={repeatMode}
                shuffled={shuffled}
                onRepeatModeChange={setRepeatMode}
                onShuffledChange={setShuffled}
              />
            </div>
          </div>
          <div className="mx-auto hidden w-full max-w-3xl px-2 pt-2 md:flex">
            <Playlist
              currentTrack={currentTrack}
              playlist={playlist}
              onPlaylistSelect={onPlaylistSelect}
            />
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
