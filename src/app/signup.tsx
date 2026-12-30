import { useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { FormField, FormFieldRef } from "@/components/FormField";
import { Header } from "@/components/Header";
import { OutlineButton } from "@/components/OutlineButton";
import { PrimaryButton } from "@/components/PrimaryButton";
import { colors } from "@/theme/colors";
import { fonts, maxWidth, radius, spacing, touchTarget } from "@/theme/spacing";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface SignupErrors {
  displayName?: string;
  email?: string;
  password?: string;
}

export default function SignupScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const nameRef = useRef<FormFieldRef>(null);
  const emailRef = useRef<FormFieldRef>(null);
  const passwordRef = useRef<FormFieldRef>(null);

  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<SignupErrors>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = () => {
    const trimmedName = displayName.trim();
    const trimmedEmail = email.trim();
    const nextErrors: SignupErrors = {};

    if (!trimmedName) {
      nextErrors.displayName = "Vui lòng nhập tên hiển thị.";
    } else if (trimmedName.length < 2) {
      nextErrors.displayName = "Tên hiển thị cần tối thiểu 2 ký tự.";
    }

    if (!trimmedEmail) {
      nextErrors.email = "Vui lòng nhập Gmail của bạn.";
    } else if (!EMAIL_RE.test(trimmedEmail)) {
      nextErrors.email = "Địa chỉ Gmail chưa đúng định dạng.";
    }

    if (!password) {
      nextErrors.password = "Vui lòng nhập mật khẩu.";
    } else if (password.length < 8) {
      nextErrors.password = "Mật khẩu cần tối thiểu 8 ký tự.";
    }

    setErrors(nextErrors);

    if (nextErrors.displayName) {
      setSubmittedNotice(false);
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      setSubmittedNotice(false);
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.password) {
      setSubmittedNotice(false);
      passwordRef.current?.focus();
      return;
    }

    // Giai đoạn 1 chưa nối backend: hiển thị xác nhận tạm
    setSubmittedNotice(true);
  };

  return (
    <View style={styles.root}>
      <Header variant="back" title="Tạo tài khoản" showAccountButton={false} />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.content,
            { paddingBottom: Math.max(spacing.xxxl, insets.bottom + spacing.xl) },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.inner}>
            <View style={styles.headingBlock}>
              <Text style={styles.title}>Tạo tài khoản mới</Text>
              <Text style={styles.subtitle}>
                Chỉ cần tên hiển thị, Gmail và mật khẩu. Bạn vẫn có thể dùng 3IN1 ngay cả khi chưa đăng nhập.
              </Text>
            </View>

            {submittedNotice && (
              <View style={styles.noticeCard}>
                <Ionicons name="checkmark-circle-outline" size={22} color={colors.maroon} />
                <Text style={styles.noticeText}>
                  Biểu mẫu hợp lệ. Chức năng tạo tài khoản thật sẽ được kết nối API ở Giai đoạn 3.
                </Text>
              </View>
            )}

            <View style={styles.form}>
              <FormField
                ref={nameRef}
                label="Tên hiển thị"
                placeholder="Ví dụ: Minh Anh"
                value={displayName}
                onChangeText={(value) => {
                  setDisplayName(value);
                  if (errors.displayName) {
                    setErrors((e) => ({ ...e, displayName: undefined }));
                  }
                  if (submittedNotice) setSubmittedNotice(false);
                }}
                error={errors.displayName}
                autoCapitalize="words"
                autoComplete="name"
                returnKeyType="next"
                onSubmitEditing={() => emailRef.current?.focus()}
              />

              <FormField
                ref={emailRef}
                label="Gmail"
                placeholder="ban@gmail.com"
                value={email}
                onChangeText={(value) => {
                  setEmail(value);
                  if (errors.email) setErrors((e) => ({ ...e, email: undefined }));
                  if (submittedNotice) setSubmittedNotice(false);
                }}
                error={errors.email}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                returnKeyType="next"
                onSubmitEditing={() => passwordRef.current?.focus()}
              />

              <FormField
                ref={passwordRef}
                label="Mật khẩu"
                placeholder="Tối thiểu 8 ký tự"
                helperText="Nên kết hợp chữ và số để bảo vệ tài khoản tốt hơn."
                value={password}
                onChangeText={(value) => {
                  setPassword(value);
                  if (errors.password) setErrors((e) => ({ ...e, password: undefined }));
                  if (submittedNotice) setSubmittedNotice(false);
                }}
                error={errors.password}
                isPassword
                autoCapitalize="none"
                autoComplete="new-password"
                returnKeyType="done"
                onSubmitEditing={handleSubmit}
              />
            </View>

            <View style={styles.actions}>
              <PrimaryButton label="Tạo tài khoản" onPress={handleSubmit} />
              <OutlineButton
                label="Về trang chủ"
                icon="home-outline"
                onPress={() => router.navigate("/")}
              />
            </View>

            <View style={styles.switchRow}>
              <Text style={styles.switchText}>Đã có tài khoản?</Text>
              <Pressable
                onPress={() => router.replace("/login")}
                accessibilityRole="button"
                accessibilityLabel="Chuyển tới màn Đăng nhập"
                style={({ pressed }) => [styles.switchLinkWrap, pressed && styles.pressed]}
              >
                <Text style={styles.switchLink}>Đăng nhập</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  flex: {
    flex: 1,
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
    gap: spacing.xl,
  },
  headingBlock: {
    gap: spacing.xs + 2,
  },
  title: {
    fontFamily: fonts.displayExtraBold,
    fontSize: 28,
    lineHeight: 34,
    color: colors.text,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.muted,
  },
  noticeCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  noticeText: {
    flex: 1,
    fontFamily: fonts.bodySemiBold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.maroon,
  },
  form: {
    gap: spacing.lg,
  },
  actions: {
    gap: spacing.md,
    marginTop: spacing.xs,
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: spacing.xs,
  },
  switchText: {
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.muted,
  },
  switchLinkWrap: {
    minHeight: touchTarget.min - 4,
    justifyContent: "center",
    paddingHorizontal: spacing.xs,
  },
  switchLink: {
    fontFamily: fonts.bodyBold,
    fontSize: 15,
    color: colors.btn,
    textDecorationLine: "underline",
  },
  pressed: {
    opacity: 0.72,
  },
});
