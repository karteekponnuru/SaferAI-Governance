"use client";

import React from "react";
import { colors, spacing, shadow, text, transitions, borderRadius } from "@/lib/styles";

/**
 * Interactive Button Component
 * Client-side component for button interactivity
 */
export function InteractiveButton({
  label,
  onClick,
  type = "button",
  variant = "primary",
  disabled,
  size = "md",
  fullWidth = false
}: {
  label: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "secondary" | "danger" | "outline";
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}) {
  const backgrounds = {
    primary: colors.orange,
    secondary: colors.darkNavy,
    danger: colors.danger,
    outline: "transparent"
  };

  const borders = {
    primary: "none",
    secondary: "none",
    danger: "none",
    outline: `2px solid ${colors.orange}`
  };

  const textColors = {
    primary: "white",
    secondary: "white",
    danger: "white",
    outline: colors.orange
  };

  const paddings = {
    sm: "8px 12px",
    md: "10px 16px",
    lg: "12px 20px"
  };

  const fontSizes = {
    sm: 12,
    md: 14,
    lg: 15
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        background: backgrounds[variant],
        color: textColors[variant],
        border: borders[variant],
        padding: paddings[size],
        borderRadius: borderRadius.md,
        fontWeight: 600,
        fontSize: fontSizes[size],
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
        marginRight: spacing.sm,
        width: fullWidth ? "100%" : "auto",
        transition: transitions.fast,
        boxShadow: variant === "primary" ? shadow.sm : "none",
        display: "inline-block"
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)";
          (e.currentTarget as HTMLButtonElement).style.boxShadow = variant === "primary" ? shadow.md : "none";
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
          (e.currentTarget as HTMLButtonElement).style.boxShadow = variant === "primary" ? shadow.sm : "none";
        }
      }}
    >
      {label}
    </button>
  );
}

/**
 * Interactive Card Component
 * Client-side component for card hover effects
 */
export function InteractiveCard({
  title,
  children,
  style,
  icon,
  highlight = false
}: {
  title?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
  icon?: React.ReactNode;
  highlight?: boolean;
}) {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <section
      style={{
        background: colors.white,
        border: `1px solid ${highlight || isHovered ? colors.orange : colors.border}`,
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        boxShadow: highlight ? shadow.lg : isHovered ? shadow.md : shadow.sm,
        marginBottom: spacing.lg,
        transition: transitions.normal,
        ...style
      }}
      onMouseEnter={() => !highlight && setIsHovered(true)}
      onMouseLeave={() => !highlight && setIsHovered(false)}
    >
      {title ? (
        <div style={{ display: "flex", alignItems: "center", gap: spacing.sm, marginBottom: spacing.md }}>
          {icon && <div style={{ fontSize: 18 }}>{icon}</div>}
          <div style={{ ...text.h4, margin: 0 }}>
            {title}
          </div>
        </div>
      ) : null}
      {children}
    </section>
  );
}

/**
 * Interactive Input Component
 * Client-side component for input focus effects
 */
export function InteractiveInput({
  placeholder,
  value,
  onChange,
  type = "text",
  disabled = false,
  error = false
}: {
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  disabled?: boolean;
  error?: boolean;
}) {
  const [isFocused, setIsFocused] = React.useState(false);

  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      style={{
        width: "100%",
        padding: `${spacing.sm}px ${spacing.md}px`,
        fontSize: 14,
        border: `1px solid ${error ? colors.danger : isFocused ? colors.orange : colors.border}`,
        borderRadius: borderRadius.md,
        fontFamily: "inherit",
        transition: transitions.fast,
        boxSizing: "border-box",
        outline: "none",
        backgroundColor: disabled ? colors.lightGray : colors.white,
        boxShadow: isFocused && !error ? `0 0 0 3px ${colors.orange}20` : "none"
      }}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    />
  );
}

/**
 * Interactive Textarea Component
 * Client-side component for textarea focus effects
 */
export function InteractiveTextarea({
  placeholder,
  value,
  onChange,
  disabled = false,
  error = false,
  minHeight = 140
}: {
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  disabled?: boolean;
  error?: boolean;
  minHeight?: number;
}) {
  const [isFocused, setIsFocused] = React.useState(false);

  return (
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      style={{
        width: "100%",
        minHeight,
        padding: spacing.md,
        borderRadius: borderRadius.md,
        border: `1px solid ${error ? colors.danger : isFocused ? colors.orange : colors.border}`,
        fontFamily: "monospace",
        fontSize: 13,
        fontWeight: 400,
        lineHeight: 1.6,
        boxSizing: "border-box",
        outline: "none",
        transition: transitions.fast,
        resize: "vertical",
        backgroundColor: disabled ? colors.lightGray : colors.white,
        boxShadow: isFocused && !error ? `0 0 0 3px ${colors.orange}20` : "none"
      }}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    />
  );
}

/**
 * Interactive Select Component
 * Client-side component for select focus effects
 */
export function InteractiveSelect({
  options,
  value,
  onChange,
  placeholder,
  disabled = false,
  error = false
}: {
  options: { label: string; value: string }[];
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
}) {
  const [isFocused, setIsFocused] = React.useState(false);

  return (
    <select
      value={value}
      onChange={onChange}
      disabled={disabled}
      style={{
        width: "100%",
        padding: `${spacing.sm}px ${spacing.md}px`,
        fontSize: 14,
        border: `1px solid ${error ? colors.danger : isFocused ? colors.orange : colors.border}`,
        borderRadius: borderRadius.md,
        fontFamily: "inherit",
        transition: transitions.fast,
        boxSizing: "border-box",
        outline: "none",
        backgroundColor: colors.white,
        cursor: disabled ? "not-allowed" : "pointer",
        appearance: "none",
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23${colors.darkNavy.substring(1)}' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 8px center",
        paddingRight: "28px",
        boxShadow: isFocused && !error ? `0 0 0 3px ${colors.orange}20` : "none"
      }}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

/**
 * Interactive Checkbox Component
 * Client-side component for checkbox interactivity
 */
export function InteractiveCheckbox({
  label,
  checked,
  onChange,
  disabled = false
}: {
  label?: string;
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
}) {
  return (
    <label style={{ display: "flex", alignItems: "center", gap: spacing.sm, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.6 : 1 }}>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        style={{
          width: 18,
          height: 18,
          cursor: disabled ? "not-allowed" : "pointer",
          accentColor: colors.orange
        }}
      />
      {label && <span style={{ ...text.body }}>{label}</span>}
    </label>
  );
}

/**
 * Interactive Link Component
 * Client-side component for link hover effects
 */
export function InteractiveLink({
  href,
  children,
  style,
  className
}: {
  href: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}) {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <a
      href={href}
      style={{
        color: colors.orange,
        textDecoration: "none",
        fontWeight: 600,
        transition: transitions.fast,
        opacity: isHovered ? 0.8 : 1,
        ...style
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={className}
    >
      {children}
    </a>
  );
}

/**
 * Interactive Table Component
 * Client-side component for table row hover effects
 */
export function InteractiveTableRow({
  children,
  striped = true,
  index = 0
}: {
  children: React.ReactNode;
  striped?: boolean;
  index?: number;
}) {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <tr
      style={{
        borderBottom: `1px solid ${colors.border}`,
        background: isHovered ? colors.lightGray : striped && index % 2 === 1 ? colors.lightGray : colors.white,
        transition: transitions.fast
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </tr>
  );
}

/**
 * Interactive Alert Component
 * Client-side component for dismissible alerts
 */
export function InteractiveAlert({
  type = "info",
  children,
  dismissible = false,
  onDismiss
}: {
  type?: "info" | "success" | "warning" | "danger";
  children: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}) {
  const [isVisible, setIsVisible] = React.useState(true);

  const backgrounds = {
    info: colors.infoLight,
    success: colors.successLight,
    warning: colors.warningLight,
    danger: colors.dangerLight
  };

  const borders = {
    info: colors.info,
    success: colors.success,
    warning: colors.warning,
    danger: colors.danger
  };

  const colors_map = {
    info: colors.info,
    success: colors.success,
    warning: colors.warning,
    danger: colors.danger
  };

  const icons = {
    info: "ℹ️",
    success: "✓",
    warning: "⚠️",
    danger: "✕"
  };

  if (!isVisible) return null;

  const handleDismiss = () => {
    setIsVisible(false);
    onDismiss?.();
  };

  return (
    <div
      style={{
        background: backgrounds[type],
        border: `1px solid ${borders[type]}`,
        borderRadius: borderRadius.lg,
        padding: `${spacing.md}px ${spacing.lg}px`,
        marginBottom: spacing.lg,
        display: "flex",
        alignItems: "flex-start",
        gap: spacing.md,
        color: colors_map[type]
      }}
    >
      <div style={{ fontSize: 18, flexShrink: 0 }}>{icons[type]}</div>
      <div style={{ flex: 1, ...text.body }}>
        {children}
      </div>
      {dismissible && (
        <button
          onClick={handleDismiss}
          style={{
            background: "none",
            border: "none",
            color: colors_map[type],
            cursor: "pointer",
            fontSize: 18,
            padding: 0,
            flexShrink: 0,
            transition: transitions.fast,
            opacity: 0.7
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.opacity = "1";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.opacity = "0.7";
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
}
