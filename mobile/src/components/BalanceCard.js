import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';
import { colors, gradients, typography, spacing, radius } from '../theme';

const fmt = (n) =>
  Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function BalanceCard({ balance = 0, income = 0, expense = 0, month, year }) {
  const monthLabel = new Date(year, month - 1).toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <MotiView
      from={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
    >
      <LinearGradient colors={gradients.balance} style={styles.card} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
        <Text style={styles.label}>{monthLabel}</Text>
        <Text style={styles.balanceLabel}>Total Balance</Text>
        <Text style={[styles.balance, balance < 0 && { color: colors.expense }]}>
          {balance < 0 ? '-' : ''}${fmt(balance)}
        </Text>

        <View style={styles.row}>
          <Stat icon="arrow-down-circle" label="Income" value={income} color={colors.income} />
          <View style={styles.divider} />
          <Stat icon="arrow-up-circle" label="Expenses" value={expense} color={colors.expense} />
        </View>
      </LinearGradient>
    </MotiView>
  );
}

function Stat({ icon, label, value, color }) {
  return (
    <View style={styles.stat}>
      <View style={[styles.iconBg, { backgroundColor: color + '22' }]}>
        <Ionicons name={icon} size={18} color={color} />
      </View>
      <View>
        <Text style={styles.statLabel}>{label}</Text>
        <Text style={[styles.statValue, { color }]}>${value.toLocaleString('en-US', { minimumFractionDigits: 2 })}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.md,
    marginTop: spacing.lg,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.accent + '33',
  },
  label: { ...typography.tiny, color: colors.accent, textTransform: 'uppercase', letterSpacing: 1 },
  balanceLabel: { ...typography.small, color: colors.textSub, marginTop: spacing.xs },
  balance: { ...typography.hero, color: colors.text, marginTop: spacing.xs, marginBottom: spacing.lg },
  row: { flexDirection: 'row', alignItems: 'center' },
  divider: { width: 1, height: 36, backgroundColor: colors.border, marginHorizontal: spacing.lg },
  stat: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  iconBg: { width: 36, height: 36, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center' },
  statLabel: { ...typography.tiny, color: colors.textSub, textTransform: 'uppercase', letterSpacing: 0.5 },
  statValue: { ...typography.body, fontWeight: '700', marginTop: 2 },
});
