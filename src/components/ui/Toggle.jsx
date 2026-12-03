/**
 * Interruptor accesible (role="switch").
 * @param {{ checked: boolean, onChange: (checked: boolean) => void, label: string, disabled?: boolean, title?: string }} props
 */
export default function Toggle({ checked, onChange, label, disabled = false, title }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      title={title}
      onClick={() => onChange(!checked)}
      className="inline-flex items-center gap-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
    >
      <span
        className={`relative h-6 w-11 rounded-full transition-colors ${checked ? 'bg-culto' : 'bg-line'}`}
        aria-hidden
      >
        <span
          className={`absolute top-1 left-1 size-4 rounded-full bg-white transition-transform ${checked ? 'translate-x-5' : ''}`}
        />
      </span>
      <span className={checked ? 'text-bone' : 'text-bone/60'}>{label}</span>
    </button>
  )
}
