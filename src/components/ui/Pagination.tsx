import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { MouseEvent } from 'react'
import { Link, type To } from 'react-router'
import { buttonStyles } from '@/components/ui/button-styles'
import { getPageItems } from '@/components/ui/pagination-items'

interface PaginationProps {
  currentPage: number
  totalPages: number
  getPageHref: (page: number) => To
  onNavigate?: () => void
}

function isPlainLeftClick(event: MouseEvent<HTMLElement>) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
}

export function Pagination({ currentPage, totalPages, getPageHref, onNavigate }: PaginationProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (isPlainLeftClick(event)) onNavigate?.()
  }

  return (
    <nav aria-label="Pagination" className="mt-10">
      <ul className="flex items-center justify-center gap-1">
        <li>
          {currentPage > 1 ? (
            <Link
              to={getPageHref(currentPage - 1)}
              aria-label="Previous page"
              onClick={handleClick}
              className={buttonStyles({ variant: 'outline', size: 'icon' })}
            >
              <ChevronLeft size={18} />
            </Link>
          ) : (
            <span aria-hidden="true" className="inline-block size-10" />
          )}
        </li>

        <li className="px-3 text-sm text-foreground/70 sm:hidden">
          Page {currentPage} of {totalPages}
        </li>

        {getPageItems(currentPage, totalPages).map((item, index) =>
          item === 'ellipsis' ? (
            <li
              key={`gap-${index}`}
              aria-hidden="true"
              className="hidden px-1 text-foreground/50 sm:block"
            >
              …
            </li>
          ) : (
            <li key={item} className="hidden sm:block">
              <Link
                to={getPageHref(item)}
                aria-label={`Page ${item}`}
                aria-current={item === currentPage ? 'page' : undefined}
                onClick={handleClick}
                className={buttonStyles({
                  variant: item === currentPage ? 'primary' : 'ghost',
                  size: 'icon',
                })}
              >
                {item}
              </Link>
            </li>
          ),
        )}

        <li>
          {currentPage < totalPages ? (
            <Link
              to={getPageHref(currentPage + 1)}
              aria-label="Next page"
              onClick={handleClick}
              className={buttonStyles({ variant: 'outline', size: 'icon' })}
            >
              <ChevronRight size={18} />
            </Link>
          ) : (
            <span aria-hidden="true" className="inline-block size-10" />
          )}
        </li>
      </ul>
    </nav>
  )
}
