import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { PlatformQuickLink } from "@/data/platforms";
import { colors } from "@/theme/colors";
import { fonts, spacing, touchTarget } from "@/theme/spacing";

interface QuickLinksProps {
  title?: string;
  links: PlatformQuickLink[];
  onPressLink: (link: PlatformQuickLink) => void;
}

export function QuickLinks({
  title = "Đi nhanh tới",
  links,
  onPressLink,
}: QuickLinksProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.list}>
        {links.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => onPressLink(item)}
            accessibilityRole="button"
            accessibilityLabel={item.title}
            style={({ pressed }) => [styles.item, pressed && styles.pressed]}
          >
            <View style={styles.iconWrap}>
              <Ionicons name={item.icon} size={22} color={colors.btn} />
            </View>
            <Text style={styles.itemText}>{item.title}</Text>
            <Ionicons name="open-outline" size={18} color={colors.muted} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: spacing.sm,
  },
  title: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 18,
    color: colors.muted,
  },
  list: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: touchTarget.min + 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xs,
    gap: spacing.md,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "rgba(251, 185, 108, 0.12)",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  itemText: {
    flex: 1,
    minWidth: 0,
    fontFamily: fonts.bodyMedium,
    fontSize: 16,
    lineHeight: 22,
    color: colors.text,
  },
  pressed: {
    opacity: 0.72,
    backgroundColor: "rgba(255,255,255,0.04)",
  },
});
