import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import clsx from 'clsx'
import Button from './Button'

/**
 * Accessible Modal dialog
 * Traps focus, closes on Escape, backdrop click
 */
export default function Modal({ open, onClose, title, children, size = 'md', className }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!open) return

    const el = dialogRef.current
    if (!el) return

    // Focus first focusable element
    const focusable = el.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    )
    focusable[0]?.focus()

    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        const first = focusable[0]
        const last  = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last?.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first?.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  const sizes = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl' }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        ref={dialogRef}
        className={clsx(
          'relative w-full bg-surface-800 border border-surface-600 rounded-2xl shadow-card animate-fade-in',
          sizes[size],
          className,
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-surface-700">
          <h2 id="modal-title" className="text-lg font-semibold text-neutral-100">
            {title}
          </h2>
          <Button
            variant="ghost"
            iconOnly
            onClick={onClose}
            aria-label="Close dialog"
            className="text-neutral-400 hover:text-neutral-100"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </Button>
        </div>

        {/* Body */}
        <div className="p-6">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
