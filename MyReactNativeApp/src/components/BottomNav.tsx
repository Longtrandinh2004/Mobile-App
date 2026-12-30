import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "@/theme/colors";
import { fonts, maxWidth, spacing, touchTarget } from "@/theme/spacing";

export type BottomNavTab = "home" | "platforms";

interface BottomNavProps {
  active: BottomNavTab;
}

const ITEMS: {
  id: BottomNavTab;
  label: string;
  href: "/" | "/platforms";
  icon: keyof typeof Ionicons.glyphMap;
  activeIcon: keyof typeof Ionicons.glyphMap;
}[] = [
  {
    id: "home",
    label: "Trang chủ",
    href: "/",
    icon: "home-outline",
    activeIcon: "home",
  },
  {
    id: "platforms",
    label: "Nền tảng",
    href: "/platforms",
    icon: "grid-outline",
    activeIcon: "grid",
  },
];

export function BottomNav({ active }: BottomNavProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.wrapper,
        { paddingBottom: Math.max(spacing.sm, insets.bottom) },
      ]}
    >
      <View style={styles.inner}>
        {ITEMS.map((item) => {
          const isActive = item.id === active;
          return (
            <Pressable
              key={item.id}
              onPress={() => {
                if (!isActive) {
                  router.navigate(item.href);
                }
              }}
              accessibilityRole="tab"
              accessibilityLabel={item.label}
              accessibilityState={{ selected: isActive }}
              style={({ pressed }) => [
                styles.item,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons
                name={isActive ? item.activeIcon : item.icon}
                size={24}
                color={isActive ? colors.btn : colors.muted}
              />
              <Text
                style={[
                  styles.label,
                  isActive ? styles.labelActive : styles.labelInactive,
                ]}
              >
                {item.label}
              </Text>
              {isActive && <View style={styles.indicator} />}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.bar,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.xs,
  },
  inner: {
    width: "100%",
    maxWidth: maxWidth.content,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  item: {
    flex: 1,
    minHeight: touchTarget.min + 6,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    paddingVertical: spacing.xs,
    position: "relative",
  },
  label: {
    fontSize: 12,
  },
  labelActive: {
    fontFamily: fonts.bodyBold,
    color: colors.btn,
  },
  labelInactive: {
    fontFamily: fonts.bodyMedium,
    color: colors.muted,
  },
  indicator: {
    position: "absolute",
    top: -spacing.xs,
    width: 36,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.btn,
  },
  pressed: {
    opacity: 0.72,
  },
});
