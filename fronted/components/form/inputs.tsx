"use client";

import { Check, ChevronDown, Search } from "lucide-react";
import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
} from "react";
import { useId, useMemo, useRef, useState } from "react";

import { cn } from "@/lib/cn";
import type { SelectOption } from "@/lib/catalog";

export function Field({
  label,
  htmlFor,
  hint,
  error,
  required,
  children,
  className,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label
          htmlFor={htmlFor}
          className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ivory/65"
        >
          {label}
          {required ? <span className="ml-1 text-champagne">*</span> : null}
        </label>
        {hint ? (
          <span className="text-right text-[0.68rem] text-mist">{hint}</span>
        ) : null}
      </div>
      {children}
      {error ? (
        <p role="alert" className="text-[0.72rem] font-medium text-red-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const controlClass =
  "h-12 w-full rounded-xl border bg-midnight/55 px-4 text-[0.9rem] text-ivory outline-none transition-all duration-200 placeholder:text-mist/60 hover:border-ivory/20 focus:border-champagne/60 focus:bg-midnight/80 focus:ring-4 focus:ring-champagne/8";

export function TextInput({
  error,
  suffix,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  error?: string;
  suffix?: string;
}) {
  return (
    <div className="relative">
      <input
        {...props}
        aria-invalid={Boolean(error)}
        className={cn(
          controlClass,
          suffix ? "pr-14" : "",
          error ? "border-red-400/50" : "border-ivory/10",
          className,
        )}
      />
      {suffix ? (
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[0.72rem] font-semibold uppercase tracking-wider text-mist">
          {suffix}
        </span>
      ) : null}
    </div>
  );
}

export function SelectInput({
  options,
  error,
  placeholder,
  className,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & {
  options: readonly (SelectOption | string)[];
  error?: string;
  placeholder?: string;
}) {
  const normalised = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );

  return (
    <div className="relative">
      <select
        {...props}
        aria-invalid={Boolean(error)}
        className={cn(
          controlClass,
          "appearance-none pr-11",
          error ? "border-red-400/50" : "border-ivory/10",
          className,
        )}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {normalised.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" />
    </div>
  );
}

export function SegmentedControl({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  label: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="grid grid-cols-2 gap-1 rounded-xl border border-ivory/10 bg-midnight/55 p-1"
    >
      {options.map((option) => {
        const active = value === option;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option)}
            className={cn(
              "h-10 rounded-lg text-[0.82rem] font-semibold transition-all duration-200",
              active
                ? "bg-champagne text-midnight shadow-[0_6px_18px_-10px_rgba(216,185,130,0.9)]"
                : "text-ivory/55 hover:bg-ivory/[0.05] hover:text-ivory",
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

export function Combobox({
  id,
  value,
  onChange,
  options,
  placeholder,
  error,
  icon,
  ariaLabel,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly SelectOption[];
  placeholder?: string;
  error?: string;
  icon?: ReactNode;
  ariaLabel: string;
}) {
  const listboxId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(value);
  const [highlighted, setHighlighted] = useState(0);
  const [lastValue, setLastValue] = useState(value);

  // Keep the typed query in sync when the parent changes the selected value
  // (for example, when choosing a manufacturer resets the model).
  if (value !== lastValue) {
    setLastValue(value);
    setQuery(value);
    setHighlighted(0);
  }

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return options.slice(0, 60);
    return options
      .filter((option) => option.label.toLowerCase().includes(needle))
      .slice(0, 60);
  }, [options, query]);

  const commit = (next: string) => {
    onChange(next);
    setQuery(next);
    setHighlighted(0);
    setOpen(false);
  };

  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (wrapperRef.current?.contains(event.relatedTarget as Node | null)) {
      return;
    }
    setOpen(false);
    const trimmed = query.trim();
    if (trimmed !== value) {
      onChange(trimmed);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setHighlighted((current) =>
        Math.min(current + 1, Math.max(filtered.length - 1, 0)),
      );
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setHighlighted((current) => Math.max(current - 1, 0));
      return;
    }

    if (event.key === "Enter") {
      if (open && filtered[highlighted]) {
        event.preventDefault();
        commit(filtered[highlighted].value);
      } else if (open && query.trim()) {
        event.preventDefault();
        commit(query.trim());
      }
      return;
    }

    if (event.key === "Escape") {
      setOpen(false);
      inputRef.current?.blur();
    }
  };

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onBlur={handleBlur}
    >
      {icon ? (
        <span className="pointer-events-none absolute left-3.5 top-1/2 z-10 -translate-y-1/2 text-mist">
          {icon}
        </span>
      ) : null}
      <input
        ref={inputRef}
        id={id}
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-controls={listboxId}
        aria-autocomplete="list"
        aria-activedescendant={
          open && filtered[highlighted]
            ? `${listboxId}-${highlighted}`
            : undefined
        }
        aria-invalid={Boolean(error)}
        autoComplete="off"
        value={query}
        placeholder={placeholder}
        onChange={(event) => {
          setQuery(event.target.value);
          setHighlighted(0);
          setOpen(true);
        }}
        onFocus={() => {
          setHighlighted(0);
          setOpen(true);
        }}
        onKeyDown={handleKeyDown}
        className={cn(
          controlClass,
          icon ? "pl-10" : "",
          "pr-10",
          error ? "border-red-400/50" : "border-ivory/10",
        )}
      />
      <ChevronDown
        className={cn(
          "pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist transition-transform",
          open ? "rotate-180" : "",
        )}
      />

      {open ? (
        <div
          id={listboxId}
          role="listbox"
          className="absolute left-0 right-0 z-40 mt-2 max-h-64 overflow-y-auto rounded-xl border border-ivory/12 bg-[#0d171d] p-1.5 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.95)]"
        >
          {filtered.length > 0 ? (
            filtered.map((option, index) => {
              const selected = option.value === value;
              return (
                <button
                  key={`${option.value}-${index}`}
                  id={`${listboxId}-${index}`}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseEnter={() => setHighlighted(index)}
                  onClick={() => commit(option.value)}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-[0.84rem] transition-colors",
                    highlighted === index
                      ? "bg-ivory/[0.07] text-ivory"
                      : "text-ivory/70",
                  )}
                >
                  <span>{option.label}</span>
                  {selected ? (
                    <Check className="h-3.5 w-3.5 text-champagne" />
                  ) : null}
                </button>
              );
            })
          ) : (
            <div className="flex items-center gap-2 px-3 py-3 text-[0.8rem] text-mist">
              <Search className="h-3.5 w-3.5" />
              Press Enter to use “{query.trim() || placeholder}”
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
