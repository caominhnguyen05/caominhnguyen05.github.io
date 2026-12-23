import "./track.css";
import type { LineId } from "../../types";

export default function LineBadge({ line }: { line: LineId }) {
  return <span className={`line-badge line-badge--${line}`} aria-hidden="true">{line}</span>;
}
