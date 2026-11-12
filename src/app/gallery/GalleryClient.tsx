'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

type Item = { key: string; src: string; alt: string }

export default function GalleryClient({ items }: { items: Item[] }) {
  const [idx, setIdx] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const close = useCallback(() => setIdx(null), [])
  const step = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length])

  useEffect(() => {
    const dlg = dialogRef.current
    if (!dlg) return
    if (idx !== null && !dlg.open) dlg.showModal()
    if (idx === null && dlg.open) dlg.close()
  }, [idx])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (idx === null) return
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [idx, step])

  return (
    <section className="on-dark section bg-ink text-white" aria-label="Photo gallery">
      <ul className="wrap grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {items.map((p, i) => (
          <li key={p.key} className="max-w-[300px]">
            <button type="button" onClick={() => setIdx(i)} className="block w-full text-left" aria-label={`Open photo: ${p.alt}`}>
              <Image src={p.src} alt={p.alt} width={414} height={414} sizes="(min-width: 1024px) 300px, (min-width: 768px) 33vw, 50vw" className="photo" />
            </button>
            <p className="mt-2 text-sm text-silver">{p.alt}</p>
          </li>
        ))}
      </ul>
      <dialog ref={dialogRef} onClose={close} className="on-dark w-[min(92vw,460px)] bg-ink p-4 text-white backdrop:bg-black/80" aria-label="Photo viewer">
        {idx !== null && (
          <div>
            <Image src={items[idx].src} alt={items[idx].alt} width={414} height={414} className="mx-auto block w-full max-w-[414px]" sizes="414px" />
            <p className="mt-3 text-sm text-silver">{items[idx].alt}</p>
            <div className="mt-4 flex items-center justify-between gap-2">
              <button type="button" onClick={() => step(-1)} className="btn-ghost-dark">Previous</button>
              <button type="button" onClick={close} className="btn-white">Close</button>
              <button type="button" onClick={() => step(1)} className="btn-ghost-dark">Next</button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
