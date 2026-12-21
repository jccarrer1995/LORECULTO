import {
  Beer,
  Briefcase,
  Cake,
  CloudRain,
  Coffee,
  Dog,
  Flame,
  Gamepad2,
  Gift,
  Heart,
  HeartCrack,
  House,
  Laugh,
  Moon,
  MountainSnow,
  Music,
  PartyPopper,
  Skull,
  Smile,
  Sparkles,
  Trophy,
  Utensils,
  Wifi,
  Wine,
} from 'lucide-react'

/** Componente de Lucide para cada clave de TOPIC_ICONS (utils/constants.js). */
const ICONS = {
  smile: Smile,
  laugh: Laugh,
  'cloud-rain': CloudRain,
  'heart-crack': HeartCrack,
  beer: Beer,
  wine: Wine,
  cake: Cake,
  'party-popper': PartyPopper,
  gift: Gift,
  heart: Heart,
  briefcase: Briefcase,
  coffee: Coffee,
  'gamepad-2': Gamepad2,
  music: Music,
  flame: Flame,
  skull: Skull,
  moon: Moon,
  trophy: Trophy,
  dog: Dog,
  house: House,
  'mountain-snow': MountainSnow,
  utensils: Utensils,
  wifi: Wifi,
  sparkles: Sparkles,
}

/**
 * Ícono de línea de una temática. No dibuja nada si la clave no existe.
 * @param {{ name: string, className?: string }} props
 */
export default function TopicIcon({ name, className = 'size-4' }) {
  const Icon = ICONS[name]
  if (!Icon) return null
  return <Icon className={className} strokeWidth={2} aria-hidden />
}
