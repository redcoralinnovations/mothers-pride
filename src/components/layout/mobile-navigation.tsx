"use client";

import { useEffect, useRef, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { navigation } from "@/content/site-content";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <button
        ref={buttonRef}
        className="icon-button"
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setIsOpen((current) => !current)}
      >
        {isOpen ? <CloseIcon /> : <MenuIcon />}
      </button>
      {isOpen ? (
        <div className="mobile-menu-panel" id="mobile-menu">
          <nav
            className="container mobile-menu-links"
            aria-label="Mobile navigation"
          >
            {navigation.map((item) =>
              item.available ? (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ) : (
                <span
                  key={item.label}
                  className="mobile-link-disabled"
                  aria-disabled="true"
                >
                  {item.label}
                </span>
              ),
            )}
          </nav>
        </div>
      ) : null}
    </>
  );
}
