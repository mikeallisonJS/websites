'use client'

import MusicList, { MusicType } from './_musicList/musicList'

export default function MusicClient() {
  return (
    <>
      <h1 className="sr-only">Music</h1>
      <MusicList type={MusicType.Originals} />
      <MusicList type={MusicType.Remixes} />
    </>
  )
}
