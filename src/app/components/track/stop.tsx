import type { LineId } from "../../types";

/** The station marker that sits on the track beside a role, project or degree. */
export default function Stop({ lines }: { lines: LineId[] }) {
  if (!lines.length) return null;
  return <span className={`track-stop stop-dot stop-dot--${lines.join("")}`} aria-hidden="true" />;
}
