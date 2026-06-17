import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, FlatList, StyleSheet, RefreshControl, TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';
import BalanceCard from '../components/BalanceCard';
import TransactionItem from '../components/TransactionItem';
import FAB from '../components/FAB';
import EmptyState from '../components/EmptyState';
import { SkeletonBalanceCard, SkeletonTransactionItem } from '../components/SkeletonLoader';
import { getTransactions, getSummary } from '../api/transactions';
import { useAuthStore } from '../context/AuthContext';
import { colors, typography, spacing, radius } from '../theme';

export default function HomeScreen({ navigation }) {
  const user = useAuthStore((s) => s.user);
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year] = useState(now.getFullYear());
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const [txRes, sumRes] = await Promise.all([
        getTransactions({ month, year }),
        getSummary(month, year),
      ]);
      setTransactions(txRes.data);
      setSummary(sumRes.data);
    } catch (e) {
      console.warn('Load error', e?.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [month, year]);

  useEffect(() => { load(); }, [load]);

  const onRefresh = () => { setRefreshing(true); load(true); };

  const recent = transactions.slice(0, 20);

  const renderHeader = () => (
    <>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.greeting}>Hello, {user?.name?.split(' ')[0]} 👋</Text>
          <Text style={styles.sub}>Here's your financial summary</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={styles.avatar}>
          <Ionicons name="person" size={20} color={colors.accent} />
        </TouchableOpacity>
      </View>

      {loading
        ? <SkeletonBalanceCard />
        : <BalanceCard
            balance={summary?.balance ?? 0}
            income={summary?.totalIncome ?? 0}
            expense={summary?.totalExpense ?? 0}
            month={month}
            year={year}
          />}

      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 200, type: 'timing', duration: 400 }}
      >
        <Text style={styles.sectionTitle}>Recent Transactions</Text>
      </MotiView>
    </>
  );

  const renderEmpty = () => {
    if (loading) {
      return (
        <View>
          {[0, 1, 2, 3].map((i) => <SkeletonTransactionItem key={i} />)}
        </View>
      );
    }
    return (
      <EmptyState
        icon="receipt-outline"
        title="No transactions yet"
        subtitle="Tap the + button to add your first transaction"
      />
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={loading ? [] : recent}
        keyExtractor={(item) => item._id}
        renderItem={({ item, index }) => (
          <TransactionItem
            item={item}
            index={index}
            onPress={(t) => navigation.navigate('AddTransaction', { transaction: t })}
          />
        )}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        ListFooterComponent={<View style={{ height: 100 }} />}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.accent}
          />
        }
        contentContainerStyle={styles.list}
        style={styles.container}
      />
      <FAB onPress={() => navigation.navigate('AddTransaction', {})} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { flex: 1, backgroundColor: colors.bg },
  list: { paddingBottom: spacing.xl },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  greeting: { ...typography.h2, color: colors.text },
  sub: { ...typography.small, color: colors.textSub, marginTop: 2 },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
});
