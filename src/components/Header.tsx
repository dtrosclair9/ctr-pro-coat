'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { site, services } from '@/config/site'

export default function Header({ callFirstPaths }: { callFirstPaths: string[] }) {
  const [open, setOpen] = useState(false)
  const [svcOpen, setSvcOpen] = useState(false)
  const pathname = usePathname()
  const callFirst = callFirstPaths.includes(pathname)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setOpen(false)
    setSvcOpen(false)
  }, [pathname])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false)
        setSvcOpen(false)
      }
    }
    function onClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setSvcOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [])

  const navLink = 'px-3 py-2 text-base font-semibold text-white hover:text-silver'

  return (
    <header className="on-dark sticky top-0 z-50 bg-ink border-b border-ink-surface2">
      <div className="wrap flex items-center justify-between gap-4 py-2">
        <Link href="/" className="shrink-0" aria-label="CTR Pro Coat home">
          <Image
            src="/images/brand/ctr-coating-tint.png"
            alt="CTR Pro Coat ceramic coating and window tinting logo"
            width={1400}
            height={325}
            priority
            className="h-14 w-auto sm:h-16 lg:h-[76px]"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <Link href="/" className={navLink}>Home</Link>
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              className={`${navLink} inline-flex items-center gap-1`}
              aria-expanded={svcOpen}
              aria-controls="services-menu"
              onClick={() => setSvcOpen((v) => !v)}
            >
              Services
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" className={svcOpen ? 'rotate-180' : ''}><path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="2" fill="none" /></svg>
            </button>
            {svcOpen && (
              <div id="services-menu" className="absolute left-0 top-full mt-2 w-80 border border-ink-surface2 bg-ink py-2 shadow-xl">
                <Link href="/services" className="block px-4 py-2 text-sm font-bold uppercase tracking-wider text-silver hover:bg-ink-surface">All services</Link>
                {services.map((s) => (
                  <Link key={s.key} href={s.href} className="block px-4 py-2.5 text-white hover:bg-ink-surface">
                    {s.nav}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link href="/about" className={navLink}>About</Link>
          <Link href="/contact" className={navLink}>Contact</Link>
          <a href={site.phoneHref} className="btn-red nav__link--cta ml-3">{site.phone}</a>
        </nav>

        <button
          type="button"
          className="inline-flex h-12 w-12 items-center justify-center text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full max-h-[calc(100vh-72px)] overflow-y-auto border-t border-ink-surface2 bg-ink lg:hidden">
          <nav aria-label="Mobile" className="wrap flex flex-col py-4">
            <Link href="/" className="py-3 text-lg font-semibold text-white">Home</Link>
            <p className="label pt-3 text-silver">Services</p>
            <Link href="/services" className="py-2.5 pl-3 text-white">All services</Link>
            {services.map((s) => (
              <Link key={s.key} href={s.href} className="py-2.5 pl-3 text-white">{s.nav}</Link>
            ))}
            <Link href="/about" className="mt-2 py-3 text-lg font-semibold text-white">About</Link>
            <Link href="/contact" className="py-3 text-lg font-semibold text-white">Contact</Link>
            <a href={site.phoneHref} className="btn-red mt-3 w-full">Call {site.phone}</a>
            {callFirst ? (
              <Link href="/contact" className="btn-ghost-dark mt-3 w-full">Request a quote</Link>
            ) : (
              <a href={site.booking} className="btn-ghost-dark mt-3 w-full" target="_blank" rel="noopener">Book Online</a>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
