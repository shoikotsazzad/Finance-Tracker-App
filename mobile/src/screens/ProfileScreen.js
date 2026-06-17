import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';
import { useAuthStore } from '../context/AuthContext';
import { colors, gradients, typography, spacing, radius } from '../theme';

export default function ProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: logout },
    ]);
  };

  const initials = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) ?? '?';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.heading}>Profile</Text>

      <MotiView from={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 20 }}>
        <LinearGradient colors={gradients.balance} style={styles.profileCard} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
          <LinearGradient colors={gradients.accent} style={styles.avatar} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
            <Text style={styles.avatarText}>{initials}</Text>
          </LinearGradient>
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </LinearGradient>
      </MotiView>

      <MotiView from={{ opacity: 0, translateY: 10 }} animate={{ opacity: 1, translateY: 0 }} transition={{ type: 'timing', duration: 350, delay: 150 }}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <InfoRow icon="person-outline" label="Full name" value={user?.name} />
          <InfoRow icon="mail-outline" label="Email" value={user?.email} />
        </View>
      </MotiView>

      <MotiView from={{ opacity: 0, translateY: 10 }} animate={{ opacity: 1, translateY: 0 }} transition={{ type: 'timing', duration: 350, delay: 250 }}>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn} activeOpacity={0.8}>
          <Ionicons name="log-out-outline" size={20} color={colors.expense} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </MotiView>
    </SafeAreaView>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <View style={styles.infoRow}>
      <Ionicons name={icon} size={18} color={colors.textSub} style={styles.infoIcon} />
      <View>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: spacing.md },
  heading: { ...typography.h1, color: colors.text, marginTop: spacing.md, marginBottom: spacing.lg },
  profileCard: {
    borderRadius: radius.lg, padding: spacing.xl, alignItems: 'center',
    borderWidth: 1, borderColor: colors.accent + '33', marginBottom: spacing.lg,
  },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    alignItems: 'center', justifyContent: 'center', marginBottom: spacing.md,
  },
  avatarText: { ...typography.h1, color: '#fff' },
  name: { ...typography.h2, color: colors.text },
  email: { ...typography.body, color: colors.textSub, marginTop: spacing.xs },
  section: {
    backgroundColor: colors.surface, borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.border, padding: spacing.md,
    marginBottom: spacing.md, gap: spacing.sm,
  },
  sectionTitle: { ...typography.small, color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: spacing.xs },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm },
  infoIcon: { width: 24 },
  infoLabel: { ...typography.tiny, color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.5 },
  infoValue: { ...typography.body, color: colors.text, marginTop: 2 },
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: spacing.sm, height: 52, borderRadius: radius.md,
    backgroundColor: colors.expense + '15', borderWidth: 1, borderColor: colors.expense + '44',
  },
  logoutText: { ...typography.body, color: colors.expense, fontWeight: '700' },
});
