import { useEffect, useRef } from 'react'

// Native dialog: traps focus, closes on Escape and returns focus afterwards
export default function Dialog({ open, onClose, className, label, children }) {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])
  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      data-lenis-prevent
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose() }}
    >
      {open && children}
    </dialog>
  )
}
