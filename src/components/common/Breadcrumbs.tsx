import { Fragment } from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export type Crumb = { label: string; link?: string }

/** Light breadcrumb trail for pages on the paper background. The last crumb is the current page. */
const Breadcrumbs = ({ items }: { items: Crumb[] }) => {
  const crumbs: Crumb[] = [{ label: 'home', link: '/' }, ...items]

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1
          return (
            <Fragment key={`${c.label}-${i}`}>
              <li className={last ? 'min-w-0' : undefined}>
                {last || !c.link ? (
                  <span
                    aria-current={last ? 'page' : undefined}
                    className={`capitalize block truncate ${last ? 'text-ink max-w-[14rem] sm:max-w-none' : 'text-muted'}`}
                  >
                    {c.label}
                  </span>
                ) : (
                  <Link
                    href={c.link}
                    className="capitalize text-muted hover:text-ink underline-offset-4 hover:underline"
                  >
                    {c.label}
                  </Link>
                )}
              </li>
              {!last && (
                <li aria-hidden className="text-muted/60">
                  <ChevronRight size={14} />
                </li>
              )}
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumbs
