import { useEffect } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Header } from "@/components/Header";
import { OutlineButton } from "@/components/OutlineButton";
import { PlatformTile } from "@/components/PlatformTile";
import { PrimaryButton } from "@/components/PrimaryButton";
import { QuickLinks } from "@/components/QuickLinks";
import { StepsCard } from "@/components/StepsCard";
import { useRecents } from "@/context/RecentsContext";
import { PlatformItem } from "@/data/platforms";
import { colors } from "@/theme/colors";
import { fonts, maxWidth, radius, spacing } from "@/theme/spacing";
import { openExternalUrl } from "@/utils/openPlatform";

interface PlatformDetailScreenProps {
  platform: PlatformItem;
}

export function PlatformDetailScreen({ platform }: PlatformDetailScreenProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { addRecent } = useRecents();

  useEffect(() => {
    addRecent(platform.id);
  }, [addRecent, platform.id]);

  const handleOpenMain = () => {
    addRecent(platform.id);
    openExternalUrl(router, platform.url, platform.name);
  };

  return (
    <View style={styles.root}>
      <Header variant="back" title={platform.name} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(spacing.xxxl, insets.bottom + spacing.xl) },
        ]}
      >
        <View style={styles.inner}>
          <View style={styles.hero}>
            <PlatformTile
              platformId={platform.id}
              name={platform.name}
              brandColor={platform.brandColor}
              shortLabel={platform.shortLabel}
              size={76}
            />
            <View style={styles.categoryPill}>
              <Text style={styles.categoryPillText}>{platform.categoryLabel}</Text>
            </View>
            <Text style={styles.title}>{platform.name}</Text>
            <Text style={styles.description}>{platform.description}</Text>
          </View>

          {platform.steps && platform.steps.length > 0 && (
            <StepsCard
              title={platform.stepsTitle ?? "Hướng dẫn nhanh"}
              steps={platform.steps}
            />
          )}

          {platform.quickLinks && platform.quickLinks.length > 0 && (
            <QuickLinks
              links={platform.quickLinks}
              onPressLink={(link) => {
                addRecent(platform.id);
                openExternalUrl(router, link.url, `${platform.name} • ${link.title}`);
              }}
            />
          )}

          <View style={styles.actions}>
            <PrimaryButton
              label={platform.ctaLabel ?? `Mở ${platform.name}`}
              icon="open-outline"
              onPress={handleOpenMain}
            />
            <OutlineButton
              label="Về trang chủ"
              icon="home-outline"
              onPress={() => router.navigate("/")}
            />
          </View>
        </View>
      </ScrollView>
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
    paddingTop: spacing.xxl,
  },
  inner: {
    width: "100%",
    maxWidth: maxWidth.content,
    alignSelf: "center",
    gap: spacing.xxl,
  },
  hero: {
    alignItems: "center",
    gap: spacing.md,
  },
  categoryPill: {
    backgroundColor: "rgba(251, 185, 108, 0.14)",
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: "rgba(251, 185, 108, 0.35)",
  },
  categoryPillText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    letterSpacing: 0.4,
    color: colors.btn,
  },
  title: {
    fontFamily: fonts.displayExtraBold,
    fontSize: 28,
    lineHeight: 34,
    color: colors.text,
    textAlign: "center",
  },
  description: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
    textAlign: "center",
    paddingHorizontal: spacing.sm,
  },
  actions: {
    gap: spacing.md,
    marginTop: spacing.xs,
  },
});
