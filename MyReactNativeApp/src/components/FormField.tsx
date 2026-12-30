import React, { ComponentRef, forwardRef, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/theme/colors";
import { fonts, radius, spacing, touchTarget } from "@/theme/spacing";

export type FormFieldRef = ComponentRef<typeof TextInput>;

interface FormFieldProps extends Omit<TextInputProps, "style" | "secureTextEntry"> {
  label: string;
  error?: string;
  /** Hiển thị nút ẩn/hiện mật khẩu */
  isPassword?: boolean;
  /** Gợi ý nhỏ phía dưới ô nhập (chỉ hiện khi không có lỗi) */
  helperText?: string;
}

export const FormField = forwardRef<FormFieldRef, FormFieldProps>(function FormField(
  { label, error, isPassword = false, helperText, ...inputProps },
  ref
) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(isPassword);

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.inputWrap,
          focused && styles.inputWrapFocused,
          Boolean(error) && styles.inputWrapError,
        ]}
      >
        <TextInput
          ref={ref}
          {...inputProps}
          secureTextEntry={isPassword ? hidden : false}
          placeholderTextColor="rgba(196, 187, 211, 0.55)"
          selectionColor={colors.btn}
          accessibilityLabel={label}
          onFocus={(e) => {
            setFocused(true);
            inputProps.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            inputProps.onBlur?.(e);
          }}
          style={styles.input}
        />
        {isPassword && (
          <Pressable
            onPress={() => setHidden((prev) => !prev)}
            accessibilityRole="button"
            accessibilityLabel={hidden ? "Hiện mật khẩu" : "Ẩn mật khẩu"}
            hitSlop={6}
            style={({ pressed }) => [
              styles.eyeButton,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons
              name={hidden ? "eye-outline" : "eye-off-outline"}
              size={22}
              color={colors.muted}
            />
          </Pressable>
        )}
      </View>
      {error ? (
        <View style={styles.errorRow} accessibilityLiveRegion="polite">
          <Ionicons name="alert-circle-outline" size={16} color={colors.error} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : helperText ? (
        <Text style={styles.helperText}>{helperText}</Text>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  field: {
    width: "100%",
    gap: spacing.xs + 2,
  },
  label: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    color: colors.text,
  },
  inputWrap: {
    width: "100%",
    minHeight: touchTarget.min + 4,
    backgroundColor: colors.bar,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: spacing.lg,
    paddingRight: spacing.xs,
  },
  inputWrapFocused: {
    borderColor: colors.btn,
  },
  inputWrapError: {
    borderColor: colors.error,
  },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: touchTarget.min,
    fontFamily: fonts.body,
    fontSize: 16,
    color: colors.text,
    paddingVertical: spacing.md,
  },
  eyeButton: {
    width: touchTarget.min,
    height: touchTarget.min,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.7,
  },
  errorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    marginTop: 2,
  },
  errorText: {
    flex: 1,
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    lineHeight: 18,
    color: colors.error,
  },
  helperText: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 18,
    color: colors.muted,
    opacity: 0.85,
  },
});
