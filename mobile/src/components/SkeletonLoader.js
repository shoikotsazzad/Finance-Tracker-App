import React from 'react';
import { View, StyleSheet } from 'react-native';
import { MotiView } from 'moti';
import { colors, radius, spacing } from '../theme';

function Bone({ width = '100%', height = 16, style }) {
  return (
    <MotiView
      from={{ opacity: 0.3 }}
      animate={{ opacity: 0.8 }}
      transition={{ type: 'timing', duration: 700, loop: true }}
      style={[{ width, height, backgroundColor: colors.card, borderRadius: radius.sm }, style]}
    />
  );
}

export function SkeletonBalanceCard() {
  return (
    <View style={styles.card}>
      <Bone width={80} height={12} />
      <Bone width={60} height={12} style={{ marginTop: spacing.sm }} />
      <Bone width={200} height={48} style={{ marginTop: spacing.sm }} />
      <View style={styles.row}>
        <Bone width="45%" height={40} />
        <Bone width="45%" height={40} />
      </View>
    </View>
  );
}

export function SkeletonTransactionItem() {
  return (
    <View style={styles.txRow}>
      <Bone width={44} height={44} style={{ borderRadius: radius.sm }} />
      <View style={{ flex: 1, gap: spacing.xs }}>
        <Bone width="50%" height={14} />
        <Bone width="30%" height={10} />
      </View>
      <Bone width={70} height={14} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.md,
    marginTop: spacing.lg,
    borderRadius: radius.lg,
    padding: spacing.lg,
    backgroundColor: colors.surface,
    gap: spacing.sm,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.sm },
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.md,
  },
});
