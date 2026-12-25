/** Optional sparkle motion may be disabled locally or by the device. */
export function decorativeEffectsEnabled(settings, prefersReducedMotion = false) {
  return settings?.effects !== false && !settings?.reducedMotion && !prefersReducedMotion
}
