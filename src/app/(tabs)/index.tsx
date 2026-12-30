import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { BottomNav } from "@/components/BottomNav";
import { CategoryCard } from "@/components/CategoryCard";
import { Header } from "@/components/Header";
import { OutlineButton } from "@/components/OutlineButton";
import { PlatformTile } from "@/components/PlatformTile";
import { useRecents } from "@/context/RecentsContext";
import { CATEGORIES, getPlatformById, PlatformItem } from "@/data/platforms";
import { colors } from "@/theme/colors";
import { fonts, maxWidth, radius, spacing, touchTarget } from "@/theme/spacing";
import { openExternalUrl } from "@/utils/openPlatform";

export default function HomeScreen() {
  const router = useRouter();
  const { recents, addRecent } = useRecents();

  const openPlatform = (platform: PlatformItem) => {
    addRecent(platform.id);
    if (platform.hasDetailScreen && platform.detailRoute) {
      router.push(platform.detailRoute);
    } else {
      openExternalUrl(router, platform.url, platform.name);
    }
  };

  const recentPlatforms = recents.map((id) => getPlatformById(id));

  return (
    <View style={styles.root}>
      <Header variant="brand" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
      >
        <View style={styles.inner}>
          <View style={styles.hero}>
            <Text style={styles.heroTitle}>Ba nhu cầu. Một ứng dụng.</Text>
            <Text style={styles.heroSubtitle}>
              Đọc tin, xem video và nghe nhạc trực tiếp qua website — nhanh, gọn, không cần cài nhiều app.
            </Text>
          </View>

          <View style={styles.cards}>
            {CATEGORIES.map((category) => {
              const platform = getPlatformById(category.featuredPlatformId);
              return (
                <CategoryCard
                  key={category.id}
                  category={category}
                  platform={platform}
                  onPress={() => openPlatform(platform)}
                />
              );
            })}
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Mở gần đây</Text>
              <Text style={styles.sectionMeta}>Lưu trên máy</Text>
            </View>

            {recentPlatforms.length === 0 ? (
              <View style={styles.emptyBox}>
                <Ionicons name="time-outline" size={22} color={colors.muted} />
                <Text style={styles.emptyText}>
                  Chưa có mục nào. Chọn một thẻ ở trên để bắt đầu — tối đa 3 nền tảng gần nhất sẽ hiện tại đây.
                </Text>
              </View>
            ) : (
              <View style={styles.recentList}>
                {recentPlatforms.map((platform) => (
                  <Pressable
                    key={platform.id}
                    onPress={() => openPlatform(platform)}
                    accessibilityRole="button"
                    accessibilityLabel={`Mở lại ${platform.name}`}
                    style={({ pressed }) => [
                      styles.recentItem,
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
                    <View style={styles.recentTextWrap}>
                      <Text style={styles.recentName} numberOfLines={1}>
                        {platform.name}
                      </Text>
                      <Text style={styles.recentCategory} numberOfLines={1}>
                        {platform.categoryLabel}
                      </Text>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color={colors.muted}
                    />
                  </Pressable>
                ))}
              </View>
            )}
          </View>

          <OutlineButton
            label="Xem tất cả nền tảng"
            icon="grid-outline"
            onPress={() => router.navigate("/platforms")}
          />
        </View>
      </ScrollView>

      <BottomNav active="home" />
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
    gap: spacing.xl,
  },
  hero: {
    gap: spacing.xs + 2,
  },
  heroTitle: {
    fontFamily: fonts.displayExtraBold,
    fontSize: 28,
    lineHeight: 34,
    color: colors.text,
  },
  heroSubtitle: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.muted,
  },
  cards: {
    gap: spacing.md,
  },
  section: {
    gap: spacing.md,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.text,
  },
  sectionMeta: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.muted,
  },
  emptyBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  emptyText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
  },
  recentList: {
    gap: spacing.sm,
  },
  recentItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    minHeight: touchTarget.min + 16,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
  },
  recentTextWrap: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  recentName: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 16,
    color: colors.text,
  },
  recentCategory: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.muted,
  },
  pressed: {
    opacity: 0.78,
  },
});
