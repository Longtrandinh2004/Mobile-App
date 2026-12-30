import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { PlatformTile } from "@/components/PlatformTile";
import { CategoryMeta, PlatformItem } from "@/data/platforms";
import { colors } from "@/theme/colors";
import { fonts, radius, spacing, touchTarget } from "@/theme/spacing";

interface CategoryCardProps {
  category: CategoryMeta;
  platform: PlatformItem;
  onPress: () => void;
}

export function CategoryCard({
  category,
  platform,
  onPress,
}: CategoryCardProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${category.title}: ${platform.name}`}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.topRow}>
        <View style={styles.badge}>
          <Ionicons name={category.icon} size={14} color={colors.card} />
          <Text style={styles.badgeText}>{category.badge}</Text>
        </View>
        <View style={styles.arrowCircle}>
          <Ionicons name="arrow-forward" size={18} color={colors.maroon} />
        </View>
      </View>

      <View style={styles.bodyRow}>
        <PlatformTile
          platformId={platform.id}
          name={platform.name}
          brandColor={platform.brandColor}
          shortLabel={platform.shortLabel}
          size={64}
        />
        <View style={styles.textWrap}>
          <Text style={styles.title}>{category.title}</Text>
          <Text style={styles.subtitle}>{category.subtitle}</Text>
          <Text style={styles.description}>{category.description}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: spacing.xl,
    gap: spacing.md,
    minHeight: touchTarget.min * 2,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.985 }],
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    backgroundColor: colors.maroon,
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
    borderRadius: radius.pill,
  },
  badgeText: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    letterSpacing: 0.8,
    color: colors.card,
  },
  arrowCircle: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: "rgba(122, 12, 12, 0.35)",
    alignItems: "center",
    justifyContent: "center",
  },
  bodyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.lg,
  },
  textWrap: {
    flex: 1,
    minWidth: 0,
    gap: 3,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 22,
    lineHeight: 26,
    color: colors.maroon,
  },
  subtitle: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    color: colors.cardMuted,
  },
  description: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 19,
    color: colors.maroon,
    opacity: 0.88,
    marginTop: 2,
  },
});
