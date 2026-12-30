import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { BottomNav } from "@/components/BottomNav";
import { Header } from "@/components/Header";
import { PlatformTile } from "@/components/PlatformTile";
import { useRecents } from "@/context/RecentsContext";
import {
  CATEGORY_FILTERS,
  PlatformCategory,
  PlatformItem,
  PLATFORMS,
} from "@/data/platforms";
import { colors } from "@/theme/colors";
import { fonts, maxWidth, radius, spacing, touchTarget } from "@/theme/spacing";
import { openExternalUrl } from "@/utils/openPlatform";

export default function PlatformsScreen() {
  const router = useRouter();
  const { addRecent } = useRecents();
  const [selected, setSelected] = useState<"all" | PlatformCategory>("all");

  const filtered =
    selected === "all"
      ? PLATFORMS
      : PLATFORMS.filter((item) => item.category === selected);

  const handleOpenPlatform = (platform: PlatformItem) => {
    addRecent(platform.id);
    if (platform.hasDetailScreen && platform.detailRoute) {
      router.push(platform.detailRoute);
    } else {
      openExternalUrl(router, platform.url, platform.name);
    }
  };

  return (
    <View style={styles.root}>
      <Header variant="back" title="Nền tảng" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
      >
        <View style={styles.inner}>
          <Text style={styles.intro}>
            Chọn nhóm nội dung để lọc nhanh. Các nền tảng nổi bật có trang hướng dẫn chi tiết; các trang còn lại sẽ mở thẳng website.
          </Text>

          <View style={styles.filterRow} accessibilityRole="tablist">
            {CATEGORY_FILTERS.map((filter) => {
              const isActive = filter.id === selected;
              return (
                <Pressable
                  key={filter.id}
                  onPress={() => setSelected(filter.id)}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: isActive }}
                  accessibilityLabel={`Lọc ${filter.label}`}
                  style={({ pressed }) => [
                    styles.filterChip,
                    isActive ? styles.filterChipActive : styles.filterChipIdle,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      isActive ? styles.filterTextActive : styles.filterTextIdle,
                    ]}
                  >
                    {filter.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.list}>
            {filtered.map((platform) => (
              <Pressable
                key={platform.id}
                onPress={() => handleOpenPlatform(platform)}
                accessibilityRole="button"
                accessibilityLabel={`${platform.name} - ${platform.categoryLabel}`}
                style={({ pressed }) => [
                  styles.card,
                  pressed && styles.pressed,
                ]}
              >
                <PlatformTile
                  platformId={platform.id}
                  name={platform.name}
                  brandColor={platform.brandColor}
                  shortLabel={platform.shortLabel}
                  size={48}
                />
                <View style={styles.cardBody}>
                  <View style={styles.cardTitleRow}>
                    <Text style={styles.cardTitle} numberOfLines={1}>
                      {platform.name}
                    </Text>
                    <View
                      style={[
                        styles.modeBadge,
                        platform.hasDetailScreen
                          ? styles.modeBadgeDetail
                          : styles.modeBadgeWeb,
                      ]}
                    >
                      <Text
                        style={[
                          styles.modeBadgeText,
                          platform.hasDetailScreen
                            ? styles.modeBadgeTextDetail
                            : styles.modeBadgeTextWeb,
                        ]}
                      >
                        {platform.hasDetailScreen ? "Chi tiết" : "Mở web"}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.cardCategory}>{platform.categoryLabel}</Text>
                  <Text style={styles.cardDescription}>{platform.description}</Text>
                </View>
                <Ionicons
                  name={platform.hasDetailScreen ? "chevron-forward" : "open-outline"}
                  size={20}
                  color={colors.muted}
                />
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>

      <BottomNav active="platforms" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scroll: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  inner: {
    width: "100%",
    maxWidth: maxWidth.content,
    alignSelf: "center",
    gap: spacing.lg,
  },
  intro: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.muted,
  },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  filterChip: {
    minHeight: touchTarget.min - 4,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    justifyContent: "center",
    alignItems: "center",
  },
  filterChipActive: {
    backgroundColor: colors.btn,
    borderColor: colors.btn,
  },
  filterChipIdle: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  filterText: {
    fontSize: 14,
  },
  filterTextActive: {
    fontFamily: fonts.bodyBold,
    color: colors.ink,
  },
  filterTextIdle: {
    fontFamily: fonts.bodyMedium,
    color: colors.text,
  },
  list: {
    gap: spacing.md,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    minHeight: touchTarget.min + 24,
  },
  cardBody: {
    flex: 1,
    minWidth: 0,
    gap: 3,
  },
  cardTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  cardTitle: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 17,
    color: colors.text,
    flexShrink: 1,
  },
  modeBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.pill,
  },
  modeBadgeDetail: {
    backgroundColor: "rgba(255, 219, 184, 0.16)",
  },
  modeBadgeWeb: {
    backgroundColor: "rgba(196, 187, 211, 0.14)",
  },
  modeBadgeText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 11,
  },
  modeBadgeTextDetail: {
    color: colors.card,
  },
  modeBadgeTextWeb: {
    color: colors.muted,
  },
  cardCategory: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.btn,
  },
  cardDescription: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 19,
    color: colors.muted,
    marginTop: 2,
  },
  pressed: {
    opacity: 0.78,
  },
});
