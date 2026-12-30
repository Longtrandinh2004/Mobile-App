import { PlatformDetailScreen } from "@/components/PlatformDetailScreen";
import { getPlatformById } from "@/data/platforms";

export default function SpotifyScreen() {
  return <PlatformDetailScreen platform={getPlatformById("spotify")} />;
}
