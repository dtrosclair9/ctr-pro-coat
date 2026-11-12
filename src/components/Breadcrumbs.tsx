import Link from 'next/link'
import Schema from './Schema'
import { breadcrumbSchema } from '@/lib/schema'

export type Crumb = { href: string; label: string }

/** Visible breadcrumb trail + BreadcrumbList JSON-LD (auto-emitted on every nested page). */
export default function Breadcrumbs({ items, dark = false }: { items: Crumb[]; dark?: boolean }) {
  return (
    <>
      <Schema data={breadcrumbSchema(items)} />
      <nav aria-label="Breadcrumb" className={`text-sm ${dark ? 'text-muted' : 'text-coal/80'}`}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {items.map((c, i) => (
            <li key={c.href} className="flex items-center gap-2">
              {i < items.length - 1 ? (
                <Link href={c.href} className="hover:underline">{c.label}</Link>
              ) : (
                <span aria-current="page" className="font-semibold">{c.label}</span>
              )}
              {i < items.length - 1 && <span aria-hidden="true">/</span>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}
