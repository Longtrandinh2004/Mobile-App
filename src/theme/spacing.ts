export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

/** Vùng chạm tối thiểu theo tiêu chuẩn mobile (44–48 px) */
export const touchTarget = {
  min: 48,
} as const;

export const maxWidth = {
  content: 440,
} as const;

export const fonts = {
  display: "BricolageGrotesque_700Bold",
  displaySemiBold: "BricolageGrotesque_600SemiBold",
  displayExtraBold: "BricolageGrotesque_800ExtraBold",
  body: "Figtree_400Regular",
  bodyMedium: "Figtree_500Medium",
  bodySemiBold: "Figtree_600SemiBold",
  bodyBold: "Figtree_700Bold",
} as const;
