import { ChartNoAxesCombined, Megaphone, Rocket, Ship, Truck, type LucideIcon } from 'lucide-react'
import type { AreaId } from '../data/servicios'

/** Un ícono por área, el mismo en toda la web. */
export const iconos: Record<AreaId, LucideIcon> = {
  finanzas: ChartNoAxesCombined,
  marketing: Megaphone,
  'comercio-exterior': Ship,
  emprendimiento: Rocket,
  logistica: Truck,
}
