/** Smoothly scrolls to a section by id (Lenis when active), and updates the URL hash. */
export function scrollToId(id) {
  const el = id === "top" ? document.body : document.getElementById(id);
  if (!el) return;
  const lenis = typeof window !== "undefined" ? window.__lenis : null;
  if (lenis) {
    lenis.start();
    lenis.scrollTo(id === "top" ? 0 : el); // offset comes from CSS scroll-margin-top
  } else if (id === "top") {
    window.scrollTo({ top: 0 });
  } else {
    el.scrollIntoView();
  }
  history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
}

/** onClick handler for in-page anchor links. */
export const onAnchorClick = (id, after) => (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
  e.preventDefault();
  after?.();
  requestAnimationFrame(() => scrollToId(id));
};
