import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'

const CONFIRM_MS = 1500

/**
 * Botón pequeño que copia un texto al portapapeles y confirma con un check.
 * @param {{ text: string, label: string, className?: string }} props  label: qué se copia, para lectores de pantalla
 */
export default function CopyButton({ text, label, className = '' }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timer = setTimeout(() => setCopied(false), CONFIRM_MS)
    return () => clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'Copiado' : `Copiar ${label}`}
      title={copied ? 'Copiado' : 'Copiar'}
      className={`grid size-7 shrink-0 place-items-center rounded-md text-bone/50 transition-colors hover:bg-line hover:text-bone ${className}`}
    >
      {copied ? <Check className="size-4 text-culto-light" aria-hidden /> : <Copy className="size-4" aria-hidden />}
    </button>
  )
}
