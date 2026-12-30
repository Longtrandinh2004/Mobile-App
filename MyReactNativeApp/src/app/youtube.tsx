import { PlatformDetailScreen } from "@/components/PlatformDetailScreen";
import { getPlatformById } from "@/data/platforms";

export default function YouTubeScreen() {
  return <PlatformDetailScreen platform={getPlatformById("youtube")} />;
}
