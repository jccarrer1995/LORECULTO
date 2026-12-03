const CONTROL_CLASS =
  'w-full rounded-lg border border-line bg-ink px-3 py-2 text-sm text-bone placeholder:text-bone/30 focus:border-culto focus:outline-none disabled:opacity-60'

/**
 * Campo de formulario con etiqueta, ayuda y mensaje de error.
 * @param {{ id: string, label: string, error?: string, hint?: string, children: import('react').ReactNode }} props
 */
export default function Field({ id, label, error, hint, children }) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-bone/50">{hint}</p>}
      {error && (
        <p role="alert" className="text-xs font-semibold text-crown">
          {error}
        </p>
      )}
    </div>
  )
}

/** @param {import('react').InputHTMLAttributes<HTMLInputElement>} props */
export function TextInput(props) {
  return <input className={CONTROL_CLASS} {...props} />
}

/** @param {import('react').TextareaHTMLAttributes<HTMLTextAreaElement>} props */
export function TextArea(props) {
  return <textarea rows={3} className={CONTROL_CLASS} {...props} />
}

/**
 * @param {{ options: Array<{ value: string, label: string }>, placeholder?: string } & import('react').SelectHTMLAttributes<HTMLSelectElement>} props
 */
export function SelectInput({ options, placeholder = 'Elige una opción', ...props }) {
  return (
    <select className={CONTROL_CLASS} {...props}>
      <option value="">{placeholder}</option>
      {options.map(({ value, label }) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  )
}
