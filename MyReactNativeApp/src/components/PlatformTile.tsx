import { StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { PlatformId } from "@/data/platforms";
import { colors } from "@/theme/colors";
import { fonts, radius } from "@/theme/spacing";

const spotifyLogo = require("@/assets/images/Spotify-logo.webp");

export type PlatformTileSize = 48 | 64 | 76;

interface PlatformTileProps {
  platformId: PlatformId;
  name: string;
  brandColor: string;
  shortLabel: string;
  size?: PlatformTileSize;
}

export function PlatformTile({
  platformId,
  name,
  brandColor,
  shortLabel,
  size = 64,
}: PlatformTileProps) {
  const tileRadius = size === 48 ? radius.md : radius.lg;
  const padding = size === 48 ? 6 : 8;

  const renderMark = () => {
    if (platformId === "spotify") {
      return (
        <Image
          source={spotifyLogo}
          contentFit="contain"
          style={{ width: size - padding * 2, height: size - padding * 2 }}
          accessibilityLabel={`Logo ${name}`}
        />
      );
    }

    if (platformId === "youtube") {
      const iconSize = size === 48 ? 28 : size === 64 ? 38 : 44;
      return <Ionicons name="logo-youtube" size={iconSize} color={colors.youtube} />;
    }

    if (platformId === "bbc") {
      const boxSize = size === 48 ? 11 : size === 64 ? 15 : 18;
      const fontSize = size === 48 ? 8 : size === 64 ? 10 : 12;
      return (
        <View style={styles.bbcRow}>
          {["B", "B", "C"].map((letter, idx) => (
            <View
              key={idx}
              style={[
                styles.bbcBox,
                { width: boxSize, height: boxSize, borderRadius: 2 },
              ]}
            >
              <Text style={[styles.bbcText, { fontSize }]}>{letter}</Text>
            </View>
          ))}
        </View>
      );
    }

    const fontSize =
      shortLabel.length >= 3
        ? size === 48
          ? 12
          : size === 64
          ? 16
          : 18
        : size === 48
        ? 15
        : size === 64
        ? 20
        : 24;

    return (
      <Text
        style={[
          styles.fallbackText,
          { color: brandColor, fontSize },
        ]}
        numberOfLines={1}
      >
        {shortLabel}
      </Text>
    );
  };

  return (
    <View
      style={[
        styles.tile,
        {
          width: size,
          height: size,
          borderRadius: tileRadius,
          padding,
        },
      ]}
      accessibilityLabel={name}
    >
      {renderMark()}
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.16,
    shadowRadius: 6,
    elevation: 2,
  },
  bbcRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  bbcBox: {
    backgroundColor: colors.bbc,
    alignItems: "center",
    justifyContent: "center",
  },
  bbcText: {
    fontFamily: fonts.displayExtraBold,
    color: colors.white,
    includeFontPadding: false,
  },
  fallbackText: {
    fontFamily: fonts.displayExtraBold,
    letterSpacing: 0.5,
  },
});
