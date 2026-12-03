import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="space-y-4 py-16 text-center">
      <p className="font-display text-7xl text-culto-light">404</p>
      <h1 className="font-display text-2xl uppercase">Este lore no existe</h1>
      <Link to="/" className="inline-block text-bone/70 underline hover:text-bone">
        Volver a los drops
      </Link>
    </section>
  )
}
