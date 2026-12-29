'use client'

import Image from 'next/image'
import { useState } from 'react'

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle
} from '@mikeallisonjs/ui/components/dialog'
import { cn } from '@mikeallisonjs/ui/lib/utils'

const DESKTOP_COLUMNS = [0, 1, 2]

type PastEventsProps = {
  images: string[]
  phoneColumns?: 1 | 2
}
export default function PastEvents({
  images,
  phoneColumns = 1
}: PastEventsProps) {
  const [selectedImage, setSelectedImage] = useState<string | undefined>(
    undefined
  )

  const closeLightbox = () => {
    setSelectedImage(undefined)
  }

  return (
    <>
      <div
        className={cn(
          'mx-auto grid w-full max-w-6xl items-start gap-3 md:grid-cols-3 md:gap-4',
          phoneColumns === 2 ? 'grid-cols-2' : 'grid-cols-1'
        )}
      >
        {DESKTOP_COLUMNS.map((column) => (
          <div
            className="contents md:flex md:flex-col md:gap-4"
            key={`column-${column}`}
          >
            {images.map(
              (image, index) =>
                index % DESKTOP_COLUMNS.length === column && (
                  <button
                    key={image}
                    type="button"
                    aria-label={`View event flyer ${index + 1} of ${images.length}`}
                    style={{ order: index }}
                    className={cn(
                      'block w-full overflow-hidden rounded-lg transition duration-200 ease-out hover:brightness-110 active:scale-[0.98] motion-reduce:transition-none',
                      phoneColumns === 2 && 'aspect-square md:aspect-auto'
                    )}
                    onClick={() => setSelectedImage(image)}
                  >
                    <Image
                      width={300}
                      height={300}
                      sizes={`(min-width: 1280px) 373px, (min-width: 768px) 30vw, ${phoneColumns === 2 ? '45vw' : '90vw'}`}
                      className={cn(
                        'w-full',
                        phoneColumns === 2
                          ? 'h-full object-cover md:h-auto'
                          : 'h-auto'
                      )}
                      src={`/images/flyers/${image}`}
                      alt=""
                      priority={index < DESKTOP_COLUMNS.length}
                    />
                  </button>
                )
            )}
          </div>
        ))}
      </div>
      <Dialog open={selectedImage != null} onOpenChange={closeLightbox}>
        <DialogContent
          showCloseButton={false}
          onClick={closeLightbox}
          className="h-dvh w-screen max-w-none rounded-none border-0 bg-black/90 p-0 text-white shadow-none sm:max-w-none"
        >
          <DialogTitle className="sr-only">Event flyer</DialogTitle>
          {selectedImage && (
            <div className="absolute inset-3 sm:inset-8">
              <Image
                src={`/images/flyers/${selectedImage}`}
                alt="Event flyer, full size"
                sizes="100vw"
                className="object-contain"
                fill
              />
            </div>
          )}
          <DialogClose
            aria-label="Close"
            className="absolute top-3 right-3 grid size-11 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </DialogClose>
        </DialogContent>
      </Dialog>
    </>
  )
}
