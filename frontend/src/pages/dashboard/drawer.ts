export const DEFAULT_DRAWER_WIDTH = 280
export const MIN_DRAWER_WIDTH = 220
export const MAX_DRAWER_WIDTH = 420

// Resizing never closes the drawer; visibility belongs to the sidebar toggle.
export function resizeDrawerWidth(startWidth: number, delta: number, viewportWidth: number) {
  const maximum = Math.max(0, Math.min(MAX_DRAWER_WIDTH, viewportWidth - 48))
  const minimum = Math.min(MIN_DRAWER_WIDTH, maximum)
  return Math.max(minimum, Math.min(startWidth + delta, maximum))
}
