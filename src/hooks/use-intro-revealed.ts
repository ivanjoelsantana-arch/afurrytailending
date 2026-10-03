import * as React from "react";

declare global {
  interface Window {
    __aftRevealed?: boolean;
  }
}

/**
 * True once the intro loader in index.html has opened its doors.
 * Lets entrance animations start when they can actually be seen.
 * If there is no loader on the page, this is true immediately.
 */
export function useIntroRevealed() {
  const [revealed, setRevealed] = React.useState(() => window.__aftRevealed !== false);

  React.useEffect(() => {
    if (revealed) return;
    const onReveal = () => setRevealed(true);
    window.addEventListener("aft:revealed", onReveal);
    // The loader may have opened between the first render and this effect
    if (window.__aftRevealed) onReveal();
    return () => window.removeEventListener("aft:revealed", onReveal);
  }, [revealed]);

  return revealed;
}
