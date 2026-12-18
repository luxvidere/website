import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { facts, highlights, photos, viewingMailto, type Photo } from './listing'

function PhotoImage({
  photo,
  className,
  sizes,
}: {
  photo: Photo
  className?: string
  sizes: string
}) {
  return (
    <picture>
      <source type="image/webp" srcSet={photo.webp} />
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        className={className}
        decoding="async"
      />
    </picture>
  )
}

function Lightbox({
  index,
  onClose,
  onPrev,
  onNext,
}: {
  index: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  const photo = photos[index]
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onPrev()
      if (event.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onPrev, onNext])

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#12100e]"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 md:px-8">
        <p className="text-[0.72rem] tracking-[0.16em] text-[#cbb892] uppercase">
          {index + 1} / {photos.length}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="text-[0.72rem] tracking-[0.18em] text-[#fbf9f5] uppercase"
        >
          Close
        </button>
      </div>
      <figure
        className="m-0 flex min-h-0 flex-1 flex-col items-center justify-center px-4 md:px-16"
        onClick={(event) => event.stopPropagation()}
      >
        <picture>
          <source type="image/webp" srcSet={photo.webp} />
          <img
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            className="max-h-[72vh] w-auto max-w-full object-contain"
            style={{ maxWidth: `min(100%, ${photo.width}px)` }}
          />
        </picture>
        <figcaption id={titleId} className="mt-4 text-center text-sm tracking-wide text-[#f3eee6]">
          {photo.caption}
        </figcaption>
      </figure>
      <div className="flex items-center justify-between px-5 py-5 md:px-8">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            onPrev()
          }}
          className="text-[0.72rem] tracking-[0.18em] text-[#fbf9f5] uppercase"
          aria-label="Previous photograph"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            onNext()
          }}
          className="text-[0.72rem] tracking-[0.18em] text-[#fbf9f5] uppercase"
          aria-label="Next photograph"
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default function App() {
  const [lightbox, setLightbox] = useState<number | null>(null)

  const openAt = (index: number) => setLightbox(index)
  const close = useCallback(() => setLightbox(null), [])
  const prev = useCallback(() => {
    setLightbox((current) =>
      current === null ? current : (current + photos.length - 1) % photos.length,
    )
  }, [])
  const next = useCallback(() => {
    setLightbox((current) => (current === null ? current : (current + 1) % photos.length))
  }, [])

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <a
        href="#listing"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-ivory focus:px-3 focus:py-2"
      >
        Skip to listing
      </a>

      <header className="mx-auto flex max-w-[1180px] items-baseline justify-between px-5 pt-7 pb-5 md:px-8">
        <p className="font-display text-[1.35rem] tracking-[0.04em]">Lux Videre</p>
        <p className="eyebrow">Luxembourg · Cloche d&apos;Or</p>
      </header>
      <div className="mx-auto max-w-[1180px] px-5 md:px-8">
        <hr className="hairline" />
      </div>

      <main id="listing">
        <section className="mx-auto grid max-w-[1180px] gap-2 px-5 pt-6 md:grid-cols-[1.72fr_1fr] md:px-8 md:pt-8">
          <button
            type="button"
            className="photo-button aspect-[1572/810] md:aspect-auto md:h-[460px]"
            onClick={() => openAt(0)}
            aria-label="Enlarge city skyline photograph"
          >
            <PhotoImage photo={photos[0]} sizes="(min-width: 768px) 62vw, 100vw" />
          </button>
          <button
            type="button"
            className="photo-button aspect-[792/810] md:aspect-auto md:h-[460px]"
            onClick={() => openAt(1)}
            aria-label="Enlarge loggia photograph"
          >
            <PhotoImage
              photo={photos[1]}
              sizes="(min-width: 768px) 34vw, 100vw"
              className="object-[center_40%]"
            />
          </button>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 pt-10 pb-4 md:px-8 md:pt-12">
          <p className="eyebrow">FOR SALE · LUXEMBOURG-GASPERICH · CLOCHE D&apos;OR</p>
          <div className="mt-4 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h1 className="font-display text-[2.7rem] leading-[0.95] font-semibold tracking-[-0.02em] md:text-[4.4rem]">
                Zenith, 11th floor
              </h1>
              <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-ink/90 md:text-[1.15rem]">
                171 m² three-bedroom apartment with a 50 m² wrap-around loggia facing the city
                skyline.
              </p>
            </div>
            <div className="md:text-right">
              <p className="eyebrow">Asking price</p>
              <p className="mt-2 font-display text-[2.4rem] leading-none font-semibold md:text-[3rem]">
                €2,750,000
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 pt-8 pb-6 md:px-8" aria-label="Gallery">
          <div className="grid gap-6 md:grid-cols-3 md:gap-5">
            {photos.slice(2).map((photo, offset) => (
              <figure key={photo.id} className="m-0">
                <button
                  type="button"
                  className="photo-button aspect-[687/360]"
                  onClick={() => openAt(offset + 2)}
                  aria-label={`Enlarge photograph: ${photo.caption}`}
                >
                  <PhotoImage photo={photo} sizes="(min-width: 768px) 30vw, 100vw" />
                </button>
                <figcaption className="mt-2.5 text-[0.82rem] tracking-wide text-mute">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-8 max-w-[1180px] px-5 md:px-8" aria-labelledby="video-heading">
          <hr className="hairline" />
          <div className="grid items-center gap-10 py-12 md:grid-cols-[1fr_minmax(260px,340px)] md:gap-16 md:py-16">
            <div>
              <p className="eyebrow">Video tour</p>
              <h2
                id="video-heading"
                className="mt-3 font-display text-[2.2rem] leading-tight font-semibold md:text-[2.8rem]"
              >
                A walk through the apartment
              </h2>
              <p className="mt-5 max-w-lg text-[1.02rem] leading-relaxed text-ink/85">
                From the wrap-around loggia to the open living room and kitchen, the film follows
                the apartment and the skyline beyond the glass.
              </p>
              <dl className="mt-8 grid max-w-md grid-cols-2 gap-x-6 gap-y-5">
                <div>
                  <dt className="eyebrow">Living area</dt>
                  <dd className="mt-1 font-display text-2xl">170.89 m²</dd>
                </div>
                <div>
                  <dt className="eyebrow">Loggia</dt>
                  <dd className="mt-1 font-display text-2xl">49.9 m²</dd>
                </div>
                <div>
                  <dt className="eyebrow">Bedrooms</dt>
                  <dd className="mt-1 font-display text-2xl">3</dd>
                </div>
                <div>
                  <dt className="eyebrow">Floor</dt>
                  <dd className="mt-1 font-display text-2xl">11th</dd>
                </div>
              </dl>
              <a
                href="#viewings"
                className="mt-9 inline-flex border border-ink px-5 py-3 text-[0.75rem] tracking-[0.16em] uppercase transition-colors hover:bg-ink hover:text-ivory"
              >
                Arrange a viewing
              </a>
            </div>
            <div className="mx-auto w-full max-w-[320px] md:max-w-none">
              <div className="border border-line bg-panel p-2 shadow-[0_18px_50px_rgba(24,24,24,0.06)]">
                <video
                  className="aspect-[9/16] w-full bg-ink object-cover"
                  controls
                  playsInline
                  preload="metadata"
                  poster="/video-poster.jpg"
                >
                  <source src="/C5GffVmMm-p-no-price.mp4" type="video/mp4" />
                </video>
              </div>
              <p className="mt-3 text-center text-[0.78rem] tracking-wide text-mute">
                Portrait film · 22 seconds
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 md:px-8">
          <hr className="hairline" />
          <div className="grid gap-12 py-12 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:py-16">
            <div>
              <h2 className="eyebrow">Highlights</h2>
              <ul className="mt-6 space-y-5">
                {highlights.map((item) => (
                  <li key={item.title} className="text-[1.02rem] leading-relaxed">
                    <strong className="font-semibold">{item.title}</strong> {item.text}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="eyebrow">Key facts</h2>
              <dl className="mt-6">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-3 text-[0.95rem] md:grid-cols-[8.2rem_1fr]"
                  >
                    <dt className="text-mute">{fact.label}</dt>
                    <dd className="m-0 text-right font-medium leading-snug">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section
          id="viewings"
          className="mx-auto max-w-[1180px] px-5 pb-8 md:px-8"
          aria-labelledby="viewings-heading"
        >
          <hr className="border-0 border-t border-bronze/50" />
          <div className="flex flex-col gap-8 py-10 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 id="viewings-heading" className="eyebrow">
                VIEWINGS BY APPOINTMENT
              </h2>
              <p className="mt-4 font-display text-[2rem] leading-tight font-semibold">
                Julien Jenoudet
              </p>
              <p className="mt-3 text-[1.02rem] leading-relaxed">
                <a className="underline-offset-4 hover:underline" href="tel:+352671013414">
                  +352 671 013 414
                </a>
                <span className="mx-2 text-bronze">·</span>
                <a className="underline-offset-4 hover:underline" href={viewingMailto}>
                  juljen@luxvidere.com
                </a>
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={viewingMailto}
                className="inline-flex items-center justify-center bg-ink px-5 py-3 text-[0.75rem] tracking-[0.16em] text-ivory uppercase"
              >
                Request a viewing
              </a>
              <a
                href="/zenith-one-pager.pdf"
                className="inline-flex items-center justify-center border border-ink px-5 py-3 text-[0.82rem] tracking-[0.04em]"
                download="Zenith-11th-floor-one-pager.pdf"
              >
                Download One-Pager (PDF)
              </a>
            </div>
          </div>
          <p className="pb-10 text-[0.78rem] leading-relaxed text-mute">
            Areas per notarial deed and plans. Charges: current monthly advance for all lots.
            Non-contractual document.
          </p>
        </section>
      </main>

      {lightbox !== null ? (
        <Lightbox index={lightbox} onClose={close} onPrev={prev} onNext={next} />
      ) : null}
    </div>
  )
}
