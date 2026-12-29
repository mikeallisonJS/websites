type TrackDetailsProps = {
  title: string
  artist: string
  className?: string
}

export default function TrackDetails({
  title,
  artist,
  className
}: TrackDetailsProps) {
  return (
    <div className={className}>
      <div className="truncate text-sm font-medium" title={title}>
        {title}
      </div>
      <div className="truncate text-xs" title={artist}>
        {artist}
      </div>
    </div>
  )
}
