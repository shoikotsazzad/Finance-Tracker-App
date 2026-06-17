import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MotiView } from 'moti';
import CategoryIcon from './CategoryIcon';
import { colors, typography, spacing } from '../theme';

const fmt = (amount) =>
  amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const fmtDate = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export default function TransactionItem({ item, index, onPress }) {
  return (
    <MotiView
      from={{ opacity: 0, translateY: 10 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ delay: index * 50, type: 'timing', duration: 300 }}
    >
      <TouchableOpacity style={styles.row} onPress={() => onPress?.(item)} activeOpacity={0.7}>
        <CategoryIcon category={item.category} size={44} />
        <View style={styles.info}>
          <Text style={styles.category}>{item.category}</Text>
          {!!item.note && <Text style={styles.note} numberOfLines={1}>{item.note}</Text>}
          <Text style={styles.date}>{fmtDate(item.date)}</Text>
        </View>
        <Text style={[styles.amount, item.type === 'income' ? styles.income : styles.expense]}>
          {item.type === 'income' ? '+' : '-'}${fmt(item.amount)}
        </Text>
      </TouchableOpacity>
    </MotiView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    gap: spacing.md,
  },
  info: { flex: 1 },
  category: { ...typography.body, color: colors.text, fontWeight: '600' },
  note: { ...typography.small, color: colors.textSub, marginTop: 2 },
  date: { ...typography.tiny, color: colors.textMuted, marginTop: 2 },
  amount: { ...typography.body, fontWeight: '700' },
  income: { color: colors.income },
  expense: { color: colors.expense },
});
