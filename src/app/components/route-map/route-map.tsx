"use client";

import "./route-map.css";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { FiX } from "react-icons/fi";
import { lineOrder, lines, stations, terminus } from "../../data/route-map";
import type { LineId } from "../../types";
import LineBadge from "../track/line-badge";

const WIDTH = 1440;
const HEIGHT = 410;

const range = (line: LineId) => {
  const indexes = stations.flatMap((s, i) => (s.lines.includes(line) ? [i] : []));
  // Only Data ends at graduation; the other two run on to the terminus.
  return [indexes[0], line === "D" ? indexes[indexes.length - 1] : stations.length];
};
const ranges = Object.fromEntries(lineOrder.map((l) => [l, range(l)])) as Record<LineId, number[]>;

export default function RouteMap() {
  const [selected, setSelected] = useState<LineId | null>(null);
  const [run, setRun] = useState(0);
  const [hint, setHint] = useState<string | null>(null);
  const [mapVisible, setMapVisible] = useState(true);
  const map = useRef<HTMLDivElement>(null);

  // Once the map is out of sight, a pill at the bottom offers the way back to everything.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setMapVisible(entry.isIntersecting));
    if (map.current) observer.observe(map.current);
    return () => observer.disconnect();
  }, []);

  // The rest of the page reacts to the chosen line in CSS, through this attribute.
  useEffect(() => {
    const root = document.documentElement;
    if (selected) root.dataset.line = selected;
    else delete root.dataset.line;
    return () => { delete root.dataset.line; };
  }, [selected]);

  const choose = (line: LineId) => {
    setSelected((current) => (current === line ? null : line));
    setRun((n) => n + 1);
  };

  return (
    <div className="route-map" ref={map}>
      <div className="container route-key">
        <div className="route-lines" role="group" aria-label="Highlight a line">
          {lineOrder.map((line) => (
            <button
              key={line}
              type="button"
              className="route-line"
              aria-pressed={selected === line}
              onClick={() => choose(line)}
            >
              <LineBadge line={line} />
              {lines[line].name}
            </button>
          ))}
        </div>
        <p className="route-hint" aria-hidden="true">
          {hint ?? "Pick a line, or a stop to jump to it"}
        </p>
      </div>

      <svg
        className="route-svg"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="group"
        aria-label="Map of my career so far, from 2023 to today"
        onMouseLeave={() => setHint(null)}
      >
        {[...lineOrder].reverse().map((line) =>
          lines[line].paths.map((d, i) => (
            <path
              key={`${line}${i}`}
              d={d}
              pathLength={1}
              className={`route-track route-track--${line} ${i ? "route-track--branch" : ""}`}
              data-lines={line}
            />
          )),
        )}
        <path className="route-future" d="M1318 143 H1370" />

        {lineOrder
          .filter((line) => !selected || line === selected)
          .map((line) => (
            <g
              key={`${line}-${run}`}
              className="route-train"
              style={{ offsetPath: `path("${lines[line].paths[0]}")` } as CSSProperties}
              aria-hidden="true"
            >
              <rect x="-19" y="-8" width="38" height="16" rx="6" />
              <path d="M-12 -3 H-5 M-1 -3 H6" />
            </g>
          ))}

        {stations.map((s) => {
          const above = s.label === "above";
          const parallel = s.y === 143;
          return (
            <a
              key={`${s.name}${s.date}`}
              href={s.href}
              className="route-stop"
              data-lines={s.lines.join(" ")}
              style={{ "--at": s.x / WIDTH } as CSSProperties}
              aria-label={`${s.name}, ${s.date}. ${s.summary}`}
              onMouseEnter={() => setHint(s.summary)}
              onFocus={() => setHint(s.summary)}
              onBlur={() => setHint(null)}
            >
              <rect className="route-hit" x={s.x - 34} y={above ? s.y - 62 : s.y - 18} width="68" height="80" />
              {parallel ? (
                <rect className="route-dot route-dot--change" x={s.x - 9} y={s.y - 16} width="18" height="32" rx="9" />
              ) : (
                <circle
                  className={`route-dot ${s.lines.length > 1 ? "route-dot--change" : `route-dot--${s.lines[0]}`}`}
                  cx={s.x}
                  cy={s.y}
                  r={s.lines.length > 1 ? 11 : 8}
                />
              )}
              <text x={s.x} y={above ? s.y - (parallel ? 43 : 38) : s.y + (parallel ? 38 : 34)} textAnchor="middle">
                <tspan className="route-name">{s.name}</tspan>
                <tspan className="route-date" x={s.x} dy="17">{s.date}</tspan>
              </text>
            </a>
          );
        })}

        <a
          href={terminus.href}
          className="route-stop route-stop--next"
          style={{ "--at": 1 } as CSSProperties}
          aria-label={`Next stop: ${terminus.name} ${terminus.summary}`}
          onMouseEnter={() => setHint(terminus.summary)}
          onFocus={() => setHint(terminus.summary)}
          onBlur={() => setHint(null)}
        >
          <circle className="route-dot" cx={terminus.x} cy={terminus.y} r="15" />
          <text x={terminus.x} y={terminus.y + 40} textAnchor="middle">
            <tspan className="route-name">{terminus.name}</tspan>
            <tspan className="route-date" x={terminus.x} dy="17">{terminus.date}</tspan>
          </text>
        </a>
      </svg>

      <ol className="route-list container" aria-label="My career so far, from 2023 to today">
        {stations.map((s, i) => (
          <li key={`${s.name}${s.date}`}>
            <a href={s.href} data-lines={s.lines.join(" ")}>
              <span className="route-lanes" aria-hidden="true">
                {lineOrder.map((line) => {
                  const [from, to] = ranges[line];
                  if (i < from || i > to) return null;
                  return (
                    <span
                      key={line}
                      className={`lane lane--${line} ${i === from ? "lane--start" : ""} ${i === to ? "lane--end" : ""}`}
                    />
                  );
                })}
                <span className={`stop-dot stop-dot--${s.lines.join("")}`} />
              </span>
              <span className="route-name">{s.name}</span>
              <span className="route-date">{s.date}</span>
            </a>
          </li>
        ))}
        <li>
          <a href={terminus.href} className="route-list-next">
            <span className="route-lanes" aria-hidden="true">
              <span className="lane lane--A lane--end" />
              <span className="lane lane--B lane--end" />
              <span className="stop-dot stop-dot--AB" />
            </span>
            <span className="route-name">Next stop: your team?</span>
            <span className="route-date">{terminus.date}</span>
          </a>
        </li>
      </ol>

      {selected && !mapVisible && (
        <button type="button" className="route-reset" onClick={() => setSelected(null)}>
          <LineBadge line={selected} />
          {lines[selected].name} highlighted
          <span>Show all</span>
          <FiX aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
