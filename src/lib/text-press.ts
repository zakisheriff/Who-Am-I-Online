import type { PointerEvent } from "react";

/**
 * Put on a wrapper around a GlassInput as `onPointerDownCapture`.
 *
 * The kit gives its text fields the same press effect as its buttons. While a
 * finger is down it blocks text selection, and on release it clears the
 * selection and springs the field back. On iOS that closes the Paste menu as
 * soon as it opens. Stopping the event here leaves the field to the browser;
 * the clear and submit buttons keep their effect.
 */
export function keepTextSelectable(e: PointerEvent) {
  if (e.target instanceof HTMLInputElement) e.stopPropagation();
}
