"use client";

import "./nav-bar.css";
import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";
import { profile } from "../../data/profile";

const sections = ["About", "Experience", "Projects", "Skills", "Education", "Contact"];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      const current = [...sections].reverse().find((name) => {
        const section = document.getElementById(name.toLowerCase());
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.4;
      });
      setActive(atBottom ? "Contact" : (current ?? ""));
    };
    const schedule = () => { frame ||= requestAnimationFrame(update); };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuButton.current?.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        menuButton.current.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const links = sections.map((name) => (
    <a
      key={name}
      href={`#${name.toLowerCase()}`}
      aria-current={active === name ? "location" : undefined}
      onClick={() => setOpen(false)}
    >
      {name}
    </a>
  ));

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <nav
        className="navbar container"
        aria-label="Main navigation"
        ref={nav}
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
      >
        <a href="#intro" className="wordmark" onClick={() => setOpen(false)}>Cao Minh Nguyen</a>
        <div className="nav-route">{links}</div>
        <div className="nav-actions">
          <a className="nav-icon" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><FaGithub /></a>
          <a className="nav-icon" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><FaLinkedinIn /></a>
          <a className="nav-cv" href={profile.cv} target="_blank" rel="noopener noreferrer">CV</a>
          <button
            ref={menuButton}
            type="button"
            className="nav-icon menu-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
        <div id="mobile-navigation" className="mobile-nav" hidden={!open}>{links}</div>
      </nav>
    </header>
  );
}
