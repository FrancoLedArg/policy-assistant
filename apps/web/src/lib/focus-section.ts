/** Ref callback: brings the cited heading into view and moves the focus to it. */
export function focusSection(heading: HTMLElement | null) {
  heading?.scrollIntoView({ block: "center" });
  heading?.focus({ preventScroll: true });
}
