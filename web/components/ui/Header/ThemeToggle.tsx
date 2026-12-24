"use client";

import { useEffect, useRef, useState } from "react";
import { Sun, Moon, Contrast as CircleHalf } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import type { Theme } from "@/lib/theme";

const themes = [
  {
    value: "light",
    label: "روشن",
    icon: Sun,
  },
  {
    value: "dark",
    label: "تیره",
    icon: Moon,
  },
  {
    value: "system",
    label: "خودکار",
    icon: CircleHalf,
  },
] as const;

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const ActiveIcon =
    themes.find((item) => item.value === theme)?.icon ?? Sun;
  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event: PointerEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);


  const handleThemeChange = (value: Theme) => {
    setTheme(value);
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div ref={dropdownRef} className="relative inline-flex" dir="rtl">
      {/* Trigger button */}
      <button
        ref={buttonRef}
        type="button"
        aria-label="تغییر تم"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`inline-flex size-10 cursor-pointer items-center justify-center rounded-2xl border-2 transition-all duration-200 active:scale-95 sm:size-11 ${
          isOpen
            ? "border-transparent bg-secondary-light text-foreground"
            : "border-transparent text-foreground hover:bg-secondary-light hover:text-secondary-dark"
        }`}
      >
        <ActiveIcon
          size={21}
          strokeWidth={1.8}
          fill={theme === "light" ? "currentColor" : "none"}
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-12" : "rotate-0"
          }`}
        />
      </button>

      {/* Dropdown */}
      <div
        inert={!isOpen}
        className={`absolute left-0 top-full z-50 mt-3 w-48 max-w-[calc(100vw-2rem)] origin-top-left rounded-[20px] border border-gray-100 bg-background p-2 shadow-[0_8px_35px_rgba(15,23,42,0.12)] transition-all duration-200 ease-out motion-reduce:transition-none sm:mt-4 sm:w-[218px] ${
          isOpen
            ? "visible translate-y-0 scale-100 opacity-100"
            : "pointer-events-none invisible -translate-y-2 scale-95 opacity-0"
        }`}
      >
        {themes.map(({ value, label, icon: Icon }) => {
          const isActive = theme === value;

          return (
            <button
              key={value}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleThemeChange(value)}
              className={`flex w-full cursor-pointer items-center gap-4 rounded-[13px] px-4 py-4 text-right text-sm transition-colors duration-200 sm:gap-5 sm:px-5 sm:py-6 sm:text-base ${
                isActive
                  ? "bg-secondary-light text-secondary-dark"
                  : "text-foreground hover:bg-secondary-lighter"
              }`}
            >
              <Icon
                size={21}
                strokeWidth={1.6}
                fill={value === "light" ? "currentColor" : "none"}
                className="shrink-0"
              />

              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ThemeToggle;