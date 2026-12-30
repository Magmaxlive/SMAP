'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import Link from 'next/link'
import { Search, X } from 'lucide-react'
import { formatMoney } from '@/lib/shopify/normalize'
import { searchProducts } from '@/lib/shopify/search'
import type { SearchResult } from '@/lib/shopify/types'

const DEBOUNCE_MS = 300

const SearchModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')

  // Focus on open, Escape to close, lock page scroll
  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
    }
  }, [open, onClose])

  // Debounced predictive search; ignores responses for queries the user has typed past
  useEffect(() => {
    const q = query.trim()
    if (!q) return
    let stale = false
    const timer = setTimeout(async () => {
      setStatus('loading')
      try {
        const r = await searchProducts(q)
        if (!stale) {
          setResults(r)
          setStatus('idle')
        }
      } catch {
        if (!stale) setStatus('error')
      }
    }, DEBOUNCE_MS)
    return () => {
      stale = true
      clearTimeout(timer)
    }
  }, [query])

  if (!open) return null

  const q = query.trim()
  const shown = q ? results : []

  // Portal to <body>: the navbar's backdrop-blur would otherwise trap this fixed overlay inside it
  return createPortal(
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Search products">
      <div className="absolute inset-0 bg-ink/40" onClick={onClose} />

      <div className="relative bg-paper px-8 py-6 border-b border-line">
        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          <div className="flex items-center gap-3 border-b border-ink pb-3">
            <Search size={20} className="text-muted shrink-0" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stools, chairs, tables…"
              aria-label="Search products"
              className="flex-1 bg-transparent outline-none text-lg font-medium placeholder:text-muted"
            />
            <button type="button" onClick={onClose} aria-label="Close search" className="p-1 cursor-pointer">
              <X size={20} />
            </button>
          </div>

          {q && status === 'error' && <p className="text-sm text-muted">Search isn&apos;t working right now.</p>}
          {q && status === 'idle' && shown.length === 0 && (
            <p className="text-sm text-muted">Nothing matches &ldquo;{q}&rdquo;.</p>
          )}

          {shown.length > 0 && (
            <ul className="flex flex-col max-h-[60vh] overflow-y-auto">
              {shown.map((r) => (
                <li key={r.id}>
                  <Link
                    href={`/shop/${r.handle}`}
                    onClick={onClose}
                    className="grid grid-cols-[3.5rem_1fr_auto] items-center gap-4 py-3 border-b border-line hover:bg-paper-2"
                  >
                    <span className="relative aspect-square bg-paper-2">
                      {r.image && <Image src={r.image.url} alt="" fill sizes="56px" className="object-cover" />}
                    </span>
                    <span className="font-semibold">{r.title}</span>
                    {r.price && <span className="text-sm text-muted">{formatMoney(r.price)}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default SearchModal
