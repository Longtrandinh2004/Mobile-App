import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "@/theme/colors";
import { fonts, maxWidth, radius, spacing, touchTarget } from "@/theme/spacing";

interface BrandHeaderProps {
  variant: "brand";
  /** Hiển thị icon tài khoản dẫn tới /login (mặc định: true) */
  showAccountButton?: boolean;
}

interface BackHeaderProps {
  variant: "back";
  title: string;
  /** Mặc định: true */
  showAccountButton?: boolean;
  /** Ghi đè hành động nút quay lại nếu cần */
  onBack?: () => void;
}

export type HeaderProps = BrandHeaderProps | BackHeaderProps;

export function Header(props: HeaderProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const showAccount = props.showAccountButton ?? true;

  const handleBack = () => {
    if (props.variant === "back" && props.onBack) {
      props.onBack();
      return;
    }
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate("/");
    }
  };

  const handleAccountPress = () => {
    router.push("/login");
  };

  return (
    <View style={[styles.wrapper, { paddingTop: insets.top }]}>
      <View style={styles.inner}>
        {props.variant === "brand" ? (
          <Pressable
            onPress={() => router.navigate("/")}
            accessibilityRole="button"
            accessibilityLabel="3IN1 Trang chủ"
            style={styles.brandGroup}
          >
            <View style={styles.brandBadge}>
              <Text style={styles.brandBadgeText}>3</Text>
            </View>
            <Text style={styles.brandTitle}>3IN1</Text>
          </Pressable>
        ) : (
          <View style={styles.backGroup}>
            <Pressable
              onPress={handleBack}
              accessibilityRole="button"
              accessibilityLabel="Quay lại"
              hitSlop={6}
              style={({ pressed }) => [
                styles.iconButton,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons name="chevron-back" size={24} color={colors.text} />
            </Pressable>
            <Text style={styles.pageTitle} numberOfLines={1}>
              {props.title}
            </Text>
          </View>
        )}

        {showAccount ? (
          <Pressable
            onPress={handleAccountPress}
            accessibilityRole="button"
            accessibilityLabel="Tài khoản / Đăng nhập"
            hitSlop={6}
            style={({ pressed }) => [
              styles.accountButton,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons name="person-outline" size={22} color={colors.text} />
          </Pressable>
        ) : (
          <View style={styles.accountSpacer} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.bar,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  inner: {
    width: "100%",
    maxWidth: maxWidth.content,
    alignSelf: "center",
    minHeight: 60,
    paddingHorizontal: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  brandGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    minHeight: touchTarget.min,
    paddingRight: spacing.sm,
  },
  brandBadge: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.btn,
    alignItems: "center",
    justifyContent: "center",
  },
  brandBadgeText: {
    fontFamily: fonts.displayExtraBold,
    fontSize: 18,
    color: colors.ink,
    includeFontPadding: false,
  },
  brandTitle: {
    fontFamily: fonts.displayExtraBold,
    fontSize: 22,
    letterSpacing: 1,
    color: colors.text,
  },
  backGroup: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    minWidth: 0,
  },
  iconButton: {
    width: touchTarget.min,
    height: touchTarget.min,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: -spacing.sm,
  },
  pageTitle: {
    flex: 1,
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.text,
  },
  accountButton: {
    width: touchTarget.min,
    height: touchTarget.min,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  accountSpacer: {
    width: touchTarget.min,
    height: touchTarget.min,
  },
  pressed: {
    opacity: 0.72,
  },
});
