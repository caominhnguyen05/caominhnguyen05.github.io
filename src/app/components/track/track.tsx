import "./track.css";
import type { ReactNode } from "react";

/** One line down the page, with a stop beside every role, project and degree. */
export default function Track({ children }: { children: ReactNode }) {
  return (
    <div className="track">
      <div className="container track-inner">{children}</div>
    </div>
  );
}
