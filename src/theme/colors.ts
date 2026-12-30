export const colors = {
  /** Thanh tiêu đề, thanh điều hướng, ô nhập */
  bar: "#1A140F",
  /** Nền màn hình */
  bg: "#332E41",
  /** Thẻ kem */
  card: "#FFDBB8",
  /** Nút chính, điểm nhấn */
  btn: "#FBB96C",
  /** Chữ trên thẻ kem */
  maroon: "#7A0C0C",
  /** Chữ trên nút cam */
  ink: "#1A1008",
  /** Chữ chính */
  text: "#F6EFE6",
  /** Chữ phụ */
  muted: "#C4BBD3",
  /** Thông báo lỗi */
  error: "#FF9C8F",
  /** Logo Spotify */
  spotify: "#1ED760",

  // Derived surface / border shades
  surface: "#262133",
  border: "rgba(196, 187, 211, 0.25)",
  borderStrong: "rgba(196, 187, 211, 0.45)",
  cardMuted: "#5E1616",
  white: "#FFFFFF",
  youtube: "#FF0000",
  bbc: "#111111",
} as const;

export type ColorKey = keyof typeof colors;
