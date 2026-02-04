export const colors = {
  // Amazon primary colors
  orange: "#FF9900",
  darkNavy: "#232F3E",
  
  // Text colors
  black: "#1F2937",
  white: "#FFFFFF",
  muted: "#6B7280",
  
  // Background colors
  background: "#F8F9FA",
  lightGray: "#F3F4F6",
  
  // Borders
  border: "#E5E7EB",
  borderLight: "#F0F0F0",
  
  // Status colors
  success: "#059669",
  successLight: "#ECFDF5",
  warning: "#D97706",
  warningLight: "#FFFBEB",
  danger: "#DC2626",
  dangerLight: "#FEE2E2",
  
  // Semantic
  info: "#0369A1",
  infoLight: "#F0F9FF"
};

export const spacing = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48
};

export const shadow = {
  sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  md: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
  lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
  xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
};

export const text = {
  h1: { fontSize: 32, fontWeight: 800, lineHeight: 1.2, color: colors.black },
  h2: { fontSize: 26, fontWeight: 700, lineHeight: 1.3, color: colors.black },
  h3: { fontSize: 20, fontWeight: 700, lineHeight: 1.4, color: colors.black },
  h4: { fontSize: 16, fontWeight: 700, lineHeight: 1.5, color: colors.black },
  body: { fontSize: 14, fontWeight: 400, lineHeight: 1.6, color: colors.black },
  bodySmall: { fontSize: 12, fontWeight: 400, lineHeight: 1.5, color: colors.muted },
  label: { fontSize: 13, fontWeight: 600, lineHeight: 1.5, color: colors.black }
} as const;

export const transitions = {
  fast: "150ms ease-in-out",
  normal: "250ms ease-in-out",
  slow: "350ms ease-in-out"
};

export const borderRadius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999
};
