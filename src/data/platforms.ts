import { Ionicons } from "@expo/vector-icons";

export type PlatformCategory = "news" | "video" | "music";

export type PlatformId =
  | "bbc"
  | "vnexpress"
  | "reuters"
  | "youtube"
  | "vimeo"
  | "ted"
  | "spotify"
  | "soundcloud"
  | "zingmp3";

export interface PlatformStep {
  id: string;
  title: string;
  description: string;
}

export interface PlatformQuickLink {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  url: string;
}

export interface PlatformItem {
  id: PlatformId;
  name: string;
  category: PlatformCategory;
  categoryLabel: string;
  description: string;
  url: string;
  /** Có màn hình chi tiết riêng (/youtube, /bbc, /spotify) hay mở thẳng website */
  hasDetailScreen: boolean;
  detailRoute?: "/youtube" | "/bbc" | "/spotify";
  /** Màu nhấn thương hiệu trên tile logo */
  brandColor: string;
  /** Chữ viết tắt hiển thị trong ô logo trắng nếu chưa có ảnh riêng */
  shortLabel: string;
  /** Nhãn phụ cho nút CTA trên màn chi tiết */
  ctaLabel?: string;
  stepsTitle?: string;
  steps?: PlatformStep[];
  quickLinks?: PlatformQuickLink[];
}

export interface CategoryMeta {
  id: PlatformCategory;
  title: string;
  subtitle: string;
  description: string;
  featuredPlatformId: PlatformId;
  icon: keyof typeof Ionicons.glyphMap;
  badge: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "news",
    title: "Đọc tin",
    subtitle: "BBC News & báo chí uy tín",
    description: "Cập nhật tin thế giới, kinh tế, công nghệ nhanh gọn trên trình duyệt.",
    featuredPlatformId: "bbc",
    icon: "newspaper-outline",
    badge: "TIN TỨC",
  },
  {
    id: "video",
    title: "Xem video",
    subtitle: "YouTube & nội dung học tập",
    description: "Xem video, bài giảng, tin hình và nội dung giải trí không cần cài app.",
    featuredPlatformId: "youtube",
    icon: "play-circle-outline",
    badge: "VIDEO",
  },
  {
    id: "music",
    title: "Nghe nhạc",
    subtitle: "Spotify & podcast chọn lọc",
    description: "Nghe nhạc, playlist cá nhân và podcast trực tiếp ngay trên web.",
    featuredPlatformId: "spotify",
    icon: "musical-notes-outline",
    badge: "ÂM NHẠC",
  },
];

export const CATEGORY_FILTERS: { id: "all" | PlatformCategory; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "news", label: "Đọc tin" },
  { id: "video", label: "Xem video" },
  { id: "music", label: "Nghe nhạc" },
];

export const PLATFORMS: PlatformItem[] = [
  {
    id: "bbc",
    name: "BBC News",
    category: "news",
    categoryLabel: "Đọc tin",
    description: "Theo dõi tin tức quốc tế, công nghệ và kinh tế trực tiếp trên trình duyệt.",
    url: "https://www.bbc.com/news",
    hasDetailScreen: true,
    detailRoute: "/bbc",
    brandColor: "#111111",
    shortLabel: "BBC",
    ctaLabel: "Mở BBC News",
    stepsTitle: "Cách đọc tin nhanh",
    steps: [
      {
        id: "1",
        title: "Chạm \"Mở BBC News\"",
        description: "Trang web chính thức sẽ mở ngay trong app hoặc tab mới.",
      },
      {
        id: "2",
        title: "Chọn chuyên mục bạn quan tâm",
        description: "World, Business, Technology, Science và nhiều mục khác.",
      },
      {
        id: "3",
        title: "Lưu hoặc chia sẻ bài viết hay",
        description: "Không bắt buộc đăng nhập để đọc tin hằng ngày.",
      },
    ],
    quickLinks: [
      {
        id: "bbc-world",
        title: "Tin thế giới (World)",
        icon: "globe-outline",
        url: "https://www.bbc.com/news/world",
      },
      {
        id: "bbc-tech",
        title: "Công nghệ & Đổi mới",
        icon: "hardware-chip-outline",
        url: "https://www.bbc.com/news/technology",
      },
      {
        id: "bbc-business",
        title: "Kinh doanh & Thị trường",
        icon: "trending-up-outline",
        url: "https://www.bbc.com/news/business",
      },
    ],
  },
  {
    id: "youtube",
    name: "YouTube",
    category: "video",
    categoryLabel: "Xem video",
    description: "Xem video, kênh yêu thích và bài giảng trực tiếp trên trình duyệt, không cần cài thêm app.",
    url: "https://m.youtube.com/",
    hasDetailScreen: true,
    detailRoute: "/youtube",
    brandColor: "#FF0000",
    shortLabel: "YT",
    ctaLabel: "Mở YouTube",
    stepsTitle: "Cách xem video",
    steps: [
      {
        id: "1",
        title: "Chạm \"Mở YouTube\"",
        description: "Giao diện web sẽ mở ngay trong app hoặc tab trình duyệt mới.",
      },
      {
        id: "2",
        title: "Tìm kiếm kênh hoặc chủ đề",
        description: "Dùng thanh tìm kiếm để xem tin tức, hướng dẫn hoặc giải trí.",
      },
      {
        id: "3",
        title: "Đăng nhập nếu muốn lưu lịch sử",
        description: "Tài khoản Google giúp đồng bộ danh sách phát và kênh đã đăng ký.",
      },
    ],
    quickLinks: [
      {
        id: "yt-trending",
        title: "Khám phá & Thịnh hành",
        icon: "flame-outline",
        url: "https://m.youtube.com/feed/explore",
      },
      {
        id: "yt-music",
        title: "Âm nhạc trên YouTube",
        icon: "musical-note-outline",
        url: "https://m.youtube.com/channel/UC-9-kyTW8ZkZNDHQJ6FgpwQ",
      },
      {
        id: "yt-search",
        title: "Tìm video ngay",
        icon: "search-outline",
        url: "https://m.youtube.com/results?search_query=cong+nghe",
      },
    ],
  },
  {
    id: "spotify",
    name: "Spotify",
    category: "music",
    categoryLabel: "Nghe nhạc",
    description: "Nghe nhạc và podcast trực tiếp trên trình duyệt, không cần cài đặt ứng dụng.",
    url: "https://open.spotify.com/intl-vi/",
    hasDetailScreen: true,
    detailRoute: "/spotify",
    brandColor: "#1ED760",
    shortLabel: "SP",
    ctaLabel: "Mở Spotify",
    stepsTitle: "Cách nghe nhạc",
    steps: [
      {
        id: "1",
        title: "Chạm \"Mở Spotify\"",
        description: "Trình phát web sẽ mở ngay trong app hoặc tab mới.",
      },
      {
        id: "2",
        title: "Tạo playlist cá nhân",
        description: "Tài khoản miễn phí hoặc Premium đều sử dụng được.",
      },
      {
        id: "3",
        title: "Chọn bài hát, playlist hoặc podcast và nhấn phát",
        description: "",
      },
    ],
    quickLinks: [
      {
        id: "sp-search",
        title: "Tìm bài hát hoặc podcast",
        icon: "search-outline",
        url: "https://open.spotify.com/search",
      },
      {
        id: "sp-library",
        title: "Playlist của bạn",
        icon: "list-outline",
        url: "https://open.spotify.com/collection/playlists",
      },
      {
        id: "sp-podcast",
        title: "Podcast nổi bật",
        icon: "mic-outline",
        url: "https://open.spotify.com/genre/podcasts-web",
      },
    ],
  },
  {
    id: "vnexpress",
    name: "VnExpress",
    category: "news",
    categoryLabel: "Đọc tin",
    description: "Báo tiếng Việt cập nhật thời sự, công nghệ, đời sống 24/7.",
    url: "https://vnexpress.net/",
    hasDetailScreen: false,
    brandColor: "#9F224E",
    shortLabel: "VNE",
  },
  {
    id: "reuters",
    name: "Reuters",
    category: "news",
    categoryLabel: "Đọc tin",
    description: "Hãng thông tấn quốc tế chuyên sâu về tài chính và thế giới.",
    url: "https://www.reuters.com/",
    hasDetailScreen: false,
    brandColor: "#FF8000",
    shortLabel: "RT",
  },
  {
    id: "ted",
    name: "TED Talks",
    category: "video",
    categoryLabel: "Xem video",
    description: "Các bài diễn thuyết ngắn truyền cảm hứng có phụ đề đa ngôn ngữ.",
    url: "https://www.ted.com/talks",
    hasDetailScreen: false,
    brandColor: "#E62B1E",
    shortLabel: "TED",
  },
  {
    id: "vimeo",
    name: "Vimeo",
    category: "video",
    categoryLabel: "Xem video",
    description: "Video chất lượng cao từ nhà làm phim và cộng đồng sáng tạo.",
    url: "https://vimeo.com/watch",
    hasDetailScreen: false,
    brandColor: "#1AB7EA",
    shortLabel: "VM",
  },
  {
    id: "soundcloud",
    name: "SoundCloud",
    category: "music",
    categoryLabel: "Nghe nhạc",
    description: "Khám phá nghệ sĩ độc lập, bản phối mới và podcast cộng đồng.",
    url: "https://soundcloud.com/",
    hasDetailScreen: false,
    brandColor: "#FF5500",
    shortLabel: "SC",
  },
  {
    id: "zingmp3",
    name: "Zing MP3",
    category: "music",
    categoryLabel: "Nghe nhạc",
    description: "Nhạc Việt và bảng xếp hạng trực tuyến phổ biến.",
    url: "https://zingmp3.vn/",
    hasDetailScreen: false,
    brandColor: "#7200A1",
    shortLabel: "ZMP",
  },
];

export function getPlatformById(id: PlatformId): PlatformItem {
  const found = PLATFORMS.find((p) => p.id === id);
  if (!found) {
    throw new Error(`Không tìm thấy nền tảng: ${id}`);
  }
  return found;
}
