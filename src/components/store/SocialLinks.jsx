import { SOCIAL_LINKS } from '../../utils/constants.js'

/** Logos de marca (lucide no incluye logos de redes). Trazos en 24×24 con el color del texto. */
const ICONS = {
  instagram: (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.25" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.6" cy="6.4" r="1.3" fill="currentColor" />
    </>
  ),
  tiktok: (
    <path
      fill="currentColor"
      d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"
    />
  ),
}

/**
 * Enlaces a Instagram y TikTok de LoreCulto, como botones redondos con el logo.
 * @param {{ className?: string }} props
 */
export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex gap-3 ${className}`}>
      {SOCIAL_LINKS.map(({ id, label, href }) => (
        <li key={id}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={`LoreCulto en ${label}`}
            title={`@loreculto en ${label}`}
            className="grid size-10 place-items-center rounded-full border border-line text-bone/70 transition-colors hover:border-culto hover:text-bone"
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
              {ICONS[id]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
