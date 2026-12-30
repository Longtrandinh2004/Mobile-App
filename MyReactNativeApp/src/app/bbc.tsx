import { PlatformDetailScreen } from "@/components/PlatformDetailScreen";
import { getPlatformById } from "@/data/platforms";

export default function BbcScreen() {
  return <PlatformDetailScreen platform={getPlatformById("bbc")} />;
}
