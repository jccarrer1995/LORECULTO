import { buttonClass } from './buttonClass.js'

/**
 * Botón de la marca.
 * @param {{ variant?: 'primary' | 'secondary' | 'ghost', size?: 'lg' | 'md' | 'sm' } & import('react').ButtonHTMLAttributes<HTMLButtonElement>} props
 */
export default function Button({ variant = 'primary', size = 'md', type = 'button', className = '', ...props }) {
  return <button type={type} className={buttonClass({ variant, size, className })} {...props} />
}
