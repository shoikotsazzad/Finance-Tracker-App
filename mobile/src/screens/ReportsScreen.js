import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { PieChart, BarChart } from 'react-native-chart-kit';
import { MotiView } from 'moti';
import { getSummary, getTransactions } from '../api/transactions';
import EmptyState from '../components/EmptyState';
import { SkeletonBalanceCard } from '../components/SkeletonLoader';
import { getCategoryMeta } from '../categories';
import { colors, typography, spacing, radius } from '../theme';

const { width } = Dimensions.get('window');
const CHART_W = width - spacing.md * 2;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function ReportsScreen() {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year] = useState(now.getFullYear());
  const [summary, setSummary] = useState(null);
  const [monthlyData, setMonthlyData] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      // Current month summary
      const sumRes = await getSummary(month, year);
      setSummary(sumRes.data);

      // Last 6 months for bar chart
      const promises = [];
      for (let i = 5; i >= 0; i--) {
        let m = month - i;
        let y = year;
        if (m <= 0) { m += 12; y -= 1; }
        promises.push(getSummary(m, y));
      }
      const results = await Promise.all(promises);
      setMonthlyData(results.map((r) => r.data));
    } catch (e) {
      console.warn(e?.message);
    } finally {
      setLoading(false);
    }
  }, [month, year]);

  useEffect(() => { load(); }, [load]);

  const pieData = summary?.categoryBreakdown?.length
    ? summary.categoryBreakdown.map((c) => {
        const meta = getCategoryMeta(c.category);
        return {
          name: c.category,
          amount: c.amount,
          color: meta.color,
          legendFontColor: colors.textSub,
          legendFontSize: 12,
        };
      })
    : null;

  const barLabels = monthlyData?.map((d) => MONTHS[d.month - 1]) ?? [];
  const incomeData = monthlyData?.map((d) => d.totalIncome) ?? [];
  const expenseData = monthlyData?.map((d) => d.totalExpense) ?? [];

  const changeMonth = (dir) => {
    let m = month + dir;
    if (m < 1) m = 12;
    if (m > 12) m = 1;
    setMonth(m);
  };

  const chartConfig = {
    backgroundGradientFrom: colors.surface,
    backgroundGradientTo: colors.surface,
    color: (opacity = 1) => `rgba(139, 92, 246, ${opacity})`,
    labelColor: () => colors.textSub,
    propsForDots: { r: '4', strokeWidth: '2', stroke: colors.accent },
    barPercentage: 0.6,
    decimalPlaces: 0,
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Header */}
        <Text style={styles.heading}>Reports</Text>

        {/* Month Selector */}
        <View style={styles.monthRow}>
          <TouchableOpacity onPress={() => changeMonth(-1)} style={styles.arrowBtn}>
            <Ionicons name="chevron-back" size={20} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.monthLabel}>{MONTHS[month - 1]} {year}</Text>
          <TouchableOpacity onPress={() => changeMonth(1)} style={styles.arrowBtn} disabled={month === now.getMonth() + 1 && year === now.getFullYear()}>
            <Ionicons name="chevron-forward" size={20} color={month === now.getMonth() + 1 ? colors.textMuted : colors.text} />
          </TouchableOpacity>
        </View>

        {loading ? (
          <>
            <SkeletonBalanceCard />
            <SkeletonBalanceCard />
          </>
        ) : (
          <>
            {/* Summary chips */}
            <MotiView from={{ opacity: 0, translateY: 10 }} animate={{ opacity: 1, translateY: 0 }} transition={{ type: 'timing', duration: 350 }}>
              <View style={styles.chipsRow}>
                <Chip label="Income" value={summary?.totalIncome ?? 0} color={colors.income} icon="arrow-down-circle" />
                <Chip label="Expenses" value={summary?.totalExpense ?? 0} color={colors.expense} icon="arrow-up-circle" />
                <Chip label="Balance" value={summary?.balance ?? 0} color={colors.accent} icon="wallet" />
              </View>
            </MotiView>

            {/* Pie Chart */}
            {pieData ? (
              <MotiView from={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', delay: 100, stiffness: 200, damping: 20 }}>
                <View style={styles.chartCard}>
                  <Text style={styles.chartTitle}>Spending by Category</Text>
                  <PieChart
                    data={pieData}
                    width={CHART_W - spacing.lg * 2}
                    height={200}
                    chartConfig={chartConfig}
                    accessor="amount"
                    backgroundColor="transparent"
                    paddingLeft="10"
                    hasLegend
                  />
                </View>
              </MotiView>
            ) : (
              <View style={styles.chartCard}>
                <Text style={styles.chartTitle}>Spending by Category</Text>
                <EmptyState icon="pie-chart-outline" title="No expenses this month" />
              </View>
            )}

            {/* Bar Chart - 6 month trend */}
            {monthlyData && (incomeData.some((v) => v > 0) || expenseData.some((v) => v > 0)) ? (
              <MotiView from={{ opacity: 0, translateY: 10 }} animate={{ opacity: 1, translateY: 0 }} transition={{ type: 'timing', delay: 200, duration: 400 }}>
                <View style={styles.chartCard}>
                  <Text style={styles.chartTitle}>Income vs Expenses (6 months)</Text>
                  <View style={styles.legendRow}>
                    <LegendDot color={colors.income} label="Income" />
                    <LegendDot color={colors.expense} label="Expenses" />
                  </View>
                  <BarChart
                    data={{
                      labels: barLabels,
                      datasets: [{ data: incomeData, color: () => colors.income + 'BB' }, { data: expenseData, color: () => colors.expense + 'BB' }],
                    }}
                    width={CHART_W - spacing.lg * 2}
                    height={200}
                    chartConfig={{
                      ...chartConfig,
                      color: (opacity = 1) => `rgba(139, 92, 246, ${opacity})`,
                    }}
                    style={{ borderRadius: radius.md }}
                    withInnerLines={false}
                    showBarTops={false}
                    fromZero
                  />
                </View>
              </MotiView>
            ) : (
              <View style={styles.chartCard}>
                <Text style={styles.chartTitle}>Income vs Expenses (6 months)</Text>
                <EmptyState icon="bar-chart-outline" title="No data yet" subtitle="Start adding transactions to see trends" />
              </View>
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function Chip({ label, value, color, icon }) {
  const isNeg = value < 0;
  const display = `${isNeg ? '-' : ''}$${Math.abs(value).toLocaleString('en-US', { minimumFractionDigits: 0 })}`;
  return (
    <View style={[styles.chip, { borderColor: color + '44', backgroundColor: color + '11' }]}>
      <Ionicons name={icon} size={14} color={color} />
      <Text style={[styles.chipValue, { color }]}>{display}</Text>
      <Text style={styles.chipLabel}>{label}</Text>
    </View>
  );
}

function LegendDot({ color, label }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.md, paddingBottom: spacing.xxl },
  heading: { ...typography.h1, color: colors.text, marginBottom: spacing.md },
  monthRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.lg, marginBottom: spacing.lg },
  arrowBtn: { padding: spacing.sm },
  monthLabel: { ...typography.h3, color: colors.text, minWidth: 100, textAlign: 'center' },
  chipsRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  chip: { flex: 1, borderRadius: radius.md, borderWidth: 1, padding: spacing.sm, alignItems: 'center', gap: 2 },
  chipValue: { ...typography.small, fontWeight: '700' },
  chipLabel: { ...typography.tiny, color: colors.textMuted },
  chartCard: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border },
  chartTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.md },
  legendRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.sm },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  dot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { ...typography.small, color: colors.textSub },
});
