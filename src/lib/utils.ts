import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Fusionne des classes Tailwind en réglant les conflits.
 *
 * Exigé par tous les composants shadcn et animata : leurs fichiers importent
 * `cn` depuis `@/lib/utils`. Sans lui, aucun d'eux ne compile.
 */
export function cn(...entrees: ClassValue[]) {
  return twMerge(clsx(entrees))
}
