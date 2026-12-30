import { StyleSheet, Text, View } from "react-native";
import { PlatformStep } from "@/data/platforms";
import { colors } from "@/theme/colors";
import { fonts, radius, spacing } from "@/theme/spacing";

interface StepsCardProps {
  title: string;
  steps: PlatformStep[];
}

export function StepsCard({ title, steps }: StepsCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.list}>
        {steps.map((step) => (
          <View key={step.id} style={styles.stepItem}>
            <View style={styles.numberCircle}>
              <Text style={styles.numberText}>{step.id}</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>{step.title}</Text>
              {step.description !== "" && (
                <Text style={styles.stepDescription}>{step.description}</Text>
              )}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: spacing.xl,
    gap: spacing.lg,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 20,
    lineHeight: 26,
    color: colors.maroon,
  },
  list: {
    gap: spacing.md,
  },
  stepItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md,
  },
  numberCircle: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    backgroundColor: colors.maroon,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 2,
    flexShrink: 0,
  },
  numberText: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: colors.white,
    includeFontPadding: false,
  },
  stepContent: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  stepTitle: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.maroon,
  },
  stepDescription: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: colors.cardMuted,
  },
});
