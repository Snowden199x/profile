// Shared Lenis instance so other components can trigger smooth scrolling
export let lenis = null;

export function setLenis(instance) {
  lenis = instance;
}