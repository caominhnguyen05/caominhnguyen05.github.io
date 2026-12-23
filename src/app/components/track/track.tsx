"use client";

import "./track.css";
import { useEffect, useRef, type ReactNode } from "react";

/** Three tracks down the page. The train stays mid-screen and switches track at each stop. */
export default function Track({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const train = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const stop = entries.find((entry) => entry.isIntersecting)?.target as HTMLElement | undefined;
        const line = stop?.dataset.lines?.split(" ")[0];
        if (line && train.current) train.current.dataset.on = line;
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    root.current?.querySelectorAll("article[data-lines]").forEach((stop) => observer.observe(stop));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="track" ref={root}>
      <div className="container track-inner">
        <div className="track-rail" aria-hidden="true">
          <span className="lane lane--A" data-lines="A" />
          <span className="lane lane--B" data-lines="B" />
          <span className="lane lane--D" data-lines="D" />
          <span className="track-train" data-on="B" ref={train} />
        </div>
        {children}
      </div>
    </div>
  );
}
