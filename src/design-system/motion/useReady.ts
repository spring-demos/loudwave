import { useEffect, useState } from "react";

/** False on the first render so enter motion does not play on mount. */
export function useReady(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    // Flip after mount so the first paint does not play an enter transition.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReady(true);
  }, []);
  return ready;
}
