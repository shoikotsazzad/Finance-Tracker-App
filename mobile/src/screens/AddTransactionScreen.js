import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, Alert, ActivityIndicator, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';
import { CATEGORIES } from '../categories';
import { createTransaction, updateTransaction, deleteTransaction } from '../api/transactions';
import { colors, gradients, typography, spacing, radius } from '../theme';

export default function AddTransactionScreen({ navigation, route }) {
  const existing = route.params?.transaction;
  const isEdit = !!existing;

  const [type, setType] = useState(existing?.type ?? 'expense');
  const [amount, setAmount] = useState(existing ? String(existing.amount) : '');
  const [category, setCategory] = useState(existing?.category ?? 'Food');
  const [note, setNote] = useState(existing?.note ?? '');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    const parsed = parseFloat(amount);
    if (!amount || isNaN(parsed) || parsed <= 0) {
      return Alert.alert('Invalid amount', 'Please enter a valid amount greater than 0');
    }
    setLoading(true);
    try {
      if (isEdit) {
        await updateTransaction(existing._id, { type, amount: parsed, category, note });
      } else {
        await createTransaction({ type, amount: parsed, category, note, date: new Date() });
      }
      navigation.goBack();
    } catch (err) {
      Alert.alert('Error', err?.response?.data?.message || 'Failed to save transaction');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert('Delete', 'Are you sure you want to delete this transaction?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive', onPress: async () => {
          setLoading(true);
          try {
            await deleteTransaction(existing._id);
            navigation.goBack();
          } catch {
            Alert.alert('Error', 'Failed to delete');
          } finally {
            setLoading(false);
          }
        },
      },
    ]);
  };

  const typeColor = type === 'income' ? colors.income : colors.expense;
  const typeGradient = type === 'income' ? ['#0B3B1A', '#083022'] : ['#3B0B0B', '#2A0808'];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>{isEdit ? 'Edit Transaction' : 'New Transaction'}</Text>
        {isEdit
          ? <TouchableOpacity onPress={handleDelete} style={styles.deleteBtn}>
              <Ionicons name="trash-outline" size={20} color={colors.expense} />
            </TouchableOpacity>
          : <View style={{ width: 40 }} />}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Type Toggle */}
        <MotiView from={{ opacity: 0, translateY: 10 }} animate={{ opacity: 1, translateY: 0 }} transition={{ type: 'timing', duration: 300 }}>
          <View style={styles.toggleRow}>
            {['expense', 'income'].map((t) => (
              <TouchableOpacity
                key={t}
                style={[styles.toggleBtn, type === t && { backgroundColor: t === 'income' ? colors.income + '22' : colors.expense + '22', borderColor: t === 'income' ? colors.income : colors.expense }]}
                onPress={() => setType(t)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={t === 'income' ? 'arrow-down-circle' : 'arrow-up-circle'}
                  size={18}
                  color={type === t ? (t === 'income' ? colors.income : colors.expense) : colors.textSub}
                />
                <Text style={[styles.toggleText, type === t && { color: t === 'income' ? colors.income : colors.expense, fontWeight: '700' }]}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </MotiView>

        {/* Amount */}
        <MotiView from={{ opacity: 0, translateY: 10 }} animate={{ opacity: 1, translateY: 0 }} transition={{ type: 'timing', duration: 300, delay: 60 }}>
          <LinearGradient colors={typeGradient} style={styles.amountCard} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
            <Text style={styles.currencySymbol}>$</Text>
            <TextInput
              style={[styles.amountInput, { color: typeColor }]}
              value={amount}
              onChangeText={setAmount}
              placeholder="0.00"
              placeholderTextColor={typeColor + '55'}
              keyboardType="decimal-pad"
              autoFocus={!isEdit}
            />
          </LinearGradient>
        </MotiView>

        {/* Category Grid */}
        <MotiView from={{ opacity: 0, translateY: 10 }} animate={{ opacity: 1, translateY: 0 }} transition={{ type: 'timing', duration: 300, delay: 120 }}>
          <Text style={styles.sectionLabel}>Category</Text>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map((cat) => {
              const active = category === cat.label;
              return (
                <TouchableOpacity
                  key={cat.label}
                  style={[styles.catBtn, active && { borderColor: cat.color, backgroundColor: cat.color + '18' }]}
                  onPress={() => setCategory(cat.label)}
                  activeOpacity={0.7}
                >
                  <Ionicons name={cat.icon} size={22} color={active ? cat.color : colors.textSub} />
                  <Text style={[styles.catLabel, active && { color: cat.color }]}>{cat.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </MotiView>

        {/* Note */}
        <MotiView from={{ opacity: 0, translateY: 10 }} animate={{ opacity: 1, translateY: 0 }} transition={{ type: 'timing', duration: 300, delay: 180 }}>
          <Text style={styles.sectionLabel}>Note (optional)</Text>
          <TextInput
            style={styles.noteInput}
            value={note}
            onChangeText={setNote}
            placeholder="Add a note..."
            placeholderTextColor={colors.textMuted}
            multiline
            numberOfLines={3}
          />
        </MotiView>

        {/* Save Button */}
        <TouchableOpacity onPress={handleSave} activeOpacity={0.85} disabled={loading} style={{ marginTop: spacing.lg }}>
          <LinearGradient colors={gradients.accent} style={styles.saveBtn} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
            {loading
              ? <ActivityIndicator color="#fff" />
              : <>
                  <Ionicons name={isEdit ? 'checkmark-circle' : 'add-circle'} size={20} color="#fff" />
                  <Text style={styles.saveBtnText}>{isEdit ? 'Save Changes' : 'Add Transaction'}</Text>
                </>}
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  deleteBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  title: { ...typography.h3, color: colors.text },
  scroll: { padding: spacing.md, gap: spacing.lg, paddingBottom: spacing.xxl },
  toggleRow: { flexDirection: 'row', gap: spacing.md },
  toggleBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: spacing.sm, height: 48, borderRadius: radius.md,
    borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.surface,
  },
  toggleText: { ...typography.body, color: colors.textSub },
  amountCard: {
    borderRadius: radius.lg, padding: spacing.lg,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: colors.border,
  },
  currencySymbol: { ...typography.h1, color: colors.textSub, marginRight: spacing.sm },
  amountInput: { fontSize: 52, fontWeight: '800', letterSpacing: -1, minWidth: 80 },
  sectionLabel: { ...typography.small, color: colors.textSub, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: spacing.sm },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  catBtn: {
    width: '22%', aspectRatio: 1, alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.surface, borderRadius: radius.md,
    borderWidth: 1.5, borderColor: colors.border, gap: 4,
  },
  catLabel: { ...typography.tiny, color: colors.textSub, textAlign: 'center' },
  noteInput: {
    backgroundColor: colors.surface, borderRadius: radius.md,
    borderWidth: 1, borderColor: colors.border,
    padding: spacing.md, ...typography.body, color: colors.text,
    minHeight: 80, textAlignVertical: 'top',
  },
  saveBtn: { height: 56, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: spacing.sm },
  saveBtnText: { ...typography.body, color: '#fff', fontWeight: '700' },
});
